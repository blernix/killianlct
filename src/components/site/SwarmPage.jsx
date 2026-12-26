"use client";

import { useEffect, useRef } from "react";

/* Les particules du site (moteur maison, inspiré du template Murmur qu'on a
 * démonté : même physique, réglages mesurés, rendu adapté à la palette).
 *
 * Un seul canvas fixe, plein viewport, au-dessus des sections (sous la nav).
 * Les cibles sont les éléments `[data-fig]` de la page : le mot de la ligne 2
 * du héros, puis les mots-clés des sections.
 *
 * Une seule animation : la figure active (la plus visible et la plus centrale)
 * tire toutes les particules vers son centre, à l'écran — le mot suit donc le
 * scroll comme le reste de la page, avec l'inertie du ressort. Au passage à la
 * figure suivante, la cible change et une impulsion de turbulence fait bouillonner
 * le nuage le temps qu'il se reforme. La vitesse de scroll ajoute aussi de la
 * turbulence : plus on défile vite, plus le nuage s'agite. Pas de poussière,
 * pas d'interpolation entre deux mots.
 *
 * Le texte réel de la figure active reste dans le DOM (lecture, SEO) et n'est
 * masqué (classe `fig-portee`) que quand le canvas la porte. Sans WebGL2 ou en
 * mouvement réduit, aucune classe n'est posée : le texte reste net.
 */

/* Réglages : mêmes ordres de grandeur que le template de référence. */
const REGLAGES = {
  desktop: { side: 256, speed: 1.35, form: 1.3, drift: 1, size: 2, fit: 1, maxScale: 1.5 },
  mobile: { side: 120, speed: 1.25, form: 1.25, drift: 0.8, size: 2.6, fit: 1, maxScale: 1.25 },
};

const VERT_PLEIN = `#version 300 es
in vec2 aQ;
void main(){ gl_Position = vec4(aQ, 0., 1.); }`;

const FRAG_SIM = `#version 300 es
precision highp float;
uniform sampler2D uPos, uVel, uCible;
uniform vec3 uCenter;
uniform float uScale, uSpring, uDamp, uTurb, uTime, uMouseF, uDt, uBuild;
uniform vec2 uMouse;
layout(location = 0) out vec4 oPos;
layout(location = 1) out vec4 oVel;
float hash(float n){ return fract(sin(n) * 43758.5453); }
vec3 flow(vec3 p, float t){
  return vec3(
    sin(p.y * 1.6 + t * .8) + cos(p.z * 2.1 - t * .5),
    sin(p.z * 1.8 + t * .6) + cos(p.x * 2.4 + t * .45),
    sin(p.x * 2.2 - t * .7) + cos(p.y * 1.5 + t * .35));
}
void main(){
  ivec2 ij = ivec2(gl_FragCoord.xy);
  vec4 P = texelFetch(uPos, ij, 0);
  vec4 V = texelFetch(uVel, ij, 0);
  vec4 T = texelFetch(uCible, ij, 0);
  float r = hash(float(ij.x * 131 + ij.y * 977) + .5);
  vec3 tgt = uCenter + vec3(T.xy * uScale, T.z * uScale);
  vec3 v = V.xyz;
  // construction de gauche à droite : une particule ne se met en route que
  // quand uBuild a dépassé sa position horizontale dans le mot
  float wake = clamp((uBuild - T.w) * 5., 0., 1.);
  v += (tgt - P.xyz) * uSpring * wake * (.5 + r) * uDt;
  vec3 q = P.xyz * 1.7;
  v += (flow(q, uTime) + .5 * flow(q * 2.4 + 3., uTime * 1.3)) * uTurb * (.3 + r * 1.4) * uDt;
  vec2 md = P.xy - uMouse;
  float d2 = dot(md, md);
  float push = uMouseF * exp(-d2 / .02);
  v.xy += md / (sqrt(d2) + .02) * push * uDt;
  v.z += push * (r - .5) * 2. * uDt;
  v *= pow(uDamp, uDt);
  oPos = vec4(P.xyz + v * uDt, 1.);
  oVel = vec4(v, 0.);
}`;

const VERT_RENDU = `#version 300 es
precision highp float;
uniform sampler2D uPos, uVel;
uniform int uSide;
uniform float uSize, uAspect;
out float vR;
out float vSp;
float hash(float n){ return fract(sin(n) * 43758.5453); }
void main(){
  ivec2 ij = ivec2(gl_VertexID % uSide, gl_VertexID / uSide);
  vec4 P = texelFetch(uPos, ij, 0);
  vec3 v = texelFetch(uVel, ij, 0).xyz;
  vR = hash(float(ij.x * 131 + ij.y * 977) + .25);
  vSp = length(v);
  float depth = 1. + P.z * .9;
  gl_Position = vec4(P.x / uAspect, P.y, 0., 1.);
  gl_PointSize = uSize * clamp(depth, .55, 1.6) * (.75 + vR * .5);
}`;

const FRAG_RENDU = `#version 300 es
precision highp float;
in float vR;
in float vSp;
uniform vec3 uInk, uAccent;
out vec4 o;
void main(){
  vec2 pc = gl_PointCoord - .5;
  float d = length(pc);
  if (d > .5) discard;
  vec3 col = mix(uInk, uAccent, step(.93, vR));
  col = mix(col, uAccent, clamp(vSp * 16. - .35, 0., .55));
  o = vec4(col, smoothstep(.5, .22, d) * .95);
}`;

function shader(gl, type, source) {
  const s = gl.createShader(type);
  gl.shaderSource(s, source);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(s) || "shader");
  }
  return s;
}

function programme(gl, vs, fs) {
  const p = gl.createProgram();
  gl.attachShader(p, shader(gl, gl.VERTEX_SHADER, vs));
  gl.attachShader(p, shader(gl, gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(p) || "programme");
  }
  return p;
}

function texture(gl, side, data) {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, side, side, 0, gl.RGBA, gl.FLOAT, data);
  return t;
}

function cible(gl, side, texPos, texVel) {
  const f = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, f);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texPos, 0);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, texVel, 0);
  gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
  return f;
}

/* Échantillonne le texte d'une figure : chaque mot du DOM est dessiné à sa
   place réelle (sur une ou plusieurs lignes), puis les pixels du texte sont
   relevés. Renvoie la bbox (repère document) et la liste des pixels. */
function pointsFigure(el) {
  try {
  const rect = el.getBoundingClientRect();
  if (rect.width < 4 || rect.height < 4) return null;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  // la police déborde de la boîte de ligne (line-height < 1) : marge autour du
  // rect pour ne jamais couper le haut des lettres
  const pad = 28;
  const off = document.createElement("canvas");
  off.width = Math.max(1, Math.round((rect.width + pad * 2) * dpr));
  off.height = Math.max(1, Math.round((rect.height + pad * 2) * dpr));
  const ctx = off.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.scale(dpr, dpr);
  ctx.translate(pad, pad);
  ctx.fillStyle = "#fff";
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  const marche = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let noeud;
  let dessine = 0;
  while ((noeud = marche.nextNode())) {
    const texte = noeud.nodeValue || "";
    if (!texte.trim()) continue;
    const parent = noeud.parentElement;
    if (!parent) continue;
    const cs = window.getComputedStyle(parent);
    if (cs.visibility === "hidden" || cs.display === "none") continue;
    ctx.font = `normal ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    if ("letterSpacing" in ctx && cs.letterSpacing) ctx.letterSpacing = cs.letterSpacing;
    // le rect d'un Range couvre la boîte de la police sur la ligne (même top
    // pour tous les mots) : baseline commune = rr.top + ascension de la police
    const mesPolice = ctx.measureText("Mg");
    const ascPolice = mesPolice.fontBoundingBoxAscent || parseFloat(cs.fontSize) * 0.75;
    const re = /\S+/g;
    let m;
    while ((m = re.exec(texte))) {
      const range = document.createRange();
      range.setStart(noeud, m.index);
      range.setEnd(noeud, m.index + m[0].length);
      const rr = range.getBoundingClientRect();
      if (rr.width < 1 || rr.height < 1) continue;
      ctx.fillText(m[0], rr.left - rect.left, rr.top - rect.top + ascPolice);
      dessine += 1;
    }
  }
  if (!dessine) return null;
  const img = ctx.getImageData(0, 0, off.width, off.height).data;
  const pts = [];
  const docY = rect.top + window.scrollY;
  const pas = off.width * off.height > 320000 ? 2 : 1;
  for (let y = 0; y < off.height; y += pas) {
    for (let x = 0; x < off.width; x += pas) {
      if (img[(y * off.width + x) * 4 + 3] > 140) {
        pts.push(rect.left - pad + x / dpr, docY - pad + y / dpr);
      }
    }
  }
  if (pts.length < 8) return null;
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  for (let i = 0; i < pts.length; i += 2) {
    if (pts[i] < x0) x0 = pts[i];
    if (pts[i] > x1) x1 = pts[i];
    if (pts[i + 1] < y0) y0 = pts[i + 1];
    if (pts[i + 1] > y1) y1 = pts[i + 1];
  }
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  return {
    pts,
    cx,
    cy,
    ox: cx - rect.left,
    oy: cy - (rect.top + window.scrollY),
    w: x1 - x0 || 1,
    h: y1 - y0 || 1,
  };
  } catch {
    return null;
  }
}

export function SwarmPage() {
  const canevas = useRef(null);
  const reflet = useRef(null);

  useEffect(() => {
    const canvas = canevas.current;
    if (!canvas) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let gl = null;
    try {
      gl = canvas.getContext("webgl2", {
        antialias: false,
        alpha: true,
        depth: false,
        stencil: false,
        premultipliedAlpha: false,
      });
    } catch {
      gl = null;
    }
    if (!gl || !gl.getExtension("EXT_color_buffer_float")) return undefined;

    let progSim;
    let progRendu;
    try {
      progSim = programme(gl, VERT_PLEIN, FRAG_SIM);
      progRendu = programme(gl, VERT_RENDU, FRAG_RENDU);
    } catch {
      return undefined;
    }
    // le canvas est opérationnel : les figures passent aux particules tout de suite
    document.documentElement.classList.add("swarm-pret");

    const coeurs = navigator.hardwareConcurrency || 8;
    const petit = window.matchMedia("(max-width: 760px)").matches
      || window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const reg = { ...(petit ? REGLAGES.mobile : REGLAGES.desktop) };
    if (coeurs <= 4) reg.side = Math.min(reg.side, 192);
    const side = reg.side;
    const N = side * side;

    /* Triangle plein écran pour la passe de simulation. */
    const vaoPlein = gl.createVertexArray();
    gl.bindVertexArray(vaoPlein);
    const bufPlein = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufPlein);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const posQ = gl.getAttribLocation(progSim, "aQ");
    gl.enableVertexAttribArray(posQ);
    gl.vertexAttribPointer(posQ, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    const vaoRendu = gl.createVertexArray();

    const uni = (p, noms) => {
      const u = {};
      for (const n of noms) u[n] = gl.getUniformLocation(p, n);
      return u;
    };
    const uSim = uni(progSim, [
      "uPos", "uVel", "uCible", "uCenter", "uScale", "uSpring", "uDamp",
      "uTurb", "uTime", "uMouseF", "uDt", "uBuild", "uMouse",
    ]);
    const uRendu = uni(progRendu, [
      "uPos", "uVel", "uSide", "uSize", "uAspect", "uInk", "uAccent",
    ]);

    let W = Math.max(1, window.innerWidth);
    let H = Math.max(1, window.innerHeight);
    let aspect = W / H;

    /* État initial : petit nuage au centre, les particules se rassemblent. */
    const posInit = new Float32Array(N * 4);
    const velInit = new Float32Array(N * 4);
    for (let i = 0; i < N; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const d = 1.6 * Math.sqrt(Math.random());
      posInit[i * 4] = Math.cos(a) * d * aspect;
      posInit[i * 4 + 1] = Math.sin(a) * d;
      posInit[i * 4 + 2] = (Math.random() - 0.5) * 0.06;
      posInit[i * 4 + 3] = 1;
    }

    const posTex = [texture(gl, side, posInit), texture(gl, side, posInit)];
    const velTex = [texture(gl, side, velInit), texture(gl, side, velInit)];
    const cibles = [cible(gl, side, posTex[0], velTex[0]), cible(gl, side, posTex[1], velTex[1])];
    const texCible = texture(gl, side, new Float32Array(N * 4));
    let cur = 0;

    let raf = 0;
    let dernier = 0;
    let er = 0;          // temps (s)
    let Z = 0;           // impulsion de turbulence
    let ei = 0;          // vitesse de scroll lissée
    let ea = 0;          // scrollY précédent
    let forceSouris = 0; // V
    let build = 0;       // avancée de la construction du mot (0 → 1.2)
    let attente = 0;     // minuteur de mesure différée (scènes)
    let compteur = 0;
    let vis = true;
    let actifSouris = false;
    let timerResize = 0;
    const souris = { x: 9, y: 9 };

    let figActive = null;   // élément porteur du mot
    let figCle = "";        // clé de la figure échantillonnée
    let posee = null;       // élément dont le texte est masqué
    let geo = null;         // { ox, oy, w, h } : centre dans le rect + taille
    const posDoc = { left: 0, top: 0 }; // rect de la figure active, repère document

    const cleDe = (el) => {
      const t = (el.textContent || "").trim();
      const cs = window.getComputedStyle(el);
      return `${t}|${cs.fontFamily}|${cs.fontWeight}|${cs.fontStyle}`;
    };

    /* Remplit la texture cible : x,y normalisés par la hauteur de la bbox
       (x ∈ ±aspect/2, y ∈ ±0.5), z = profondeur aléatoire.
       Toutes les particules portent le mot, tirées dans ses pixels. */
    const remplir = (el) => {
      const res = pointsFigure(el);
      if (!res) return false;
      const data = new Float32Array(N * 4);
      const n = res.pts.length / 2;
      const inv = 1 / res.h;
      const x0 = res.cx - res.w / 2;
      for (let i = 0; i < N; i += 1) {
        const k = ((Math.random() * n) | 0) * 2;
        const px = res.pts[k];
        data[i * 4] = (px - res.cx + Math.random() - 0.5) * inv;
        data[i * 4 + 1] = -(res.pts[k + 1] - res.cy + Math.random() - 0.5) * inv;
        data[i * 4 + 2] = (Math.random() - 0.5) * 0.06;
        data[i * 4 + 3] = Math.min(1, Math.max(0, (px - x0) / res.w));
      }
      gl.bindTexture(gl.TEXTURE_2D, texCible);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, side, side, 0, gl.RGBA, gl.FLOAT, data);
      geo = { ox: res.ox, oy: res.oy, w: res.w, h: res.h };
      return true;
    };

    /* Figure la plus visible et la plus centrale. */
    const choisirFigure = () => {
      let best = null;
      let bestScore = 0;
      let bestRect = null;
      const centre = H / 2;
      for (const el of document.querySelectorAll("[data-fig]")) {
        const beat = el.closest("[data-etat]");
        if (beat && beat.dataset.etat !== "actif") continue;
        const r = el.getBoundingClientRect();
        if (r.height < 2 || r.bottom < 0 || r.top > H) continue;
        const visible = (Math.max(0, Math.min(r.bottom, H) - Math.max(r.top, 0))
          / Math.min(r.height, H))
          * (1.2 - Math.abs((r.top + r.bottom) / 2 - centre) / H);
        if (visible > bestScore) {
          bestScore = visible;
          best = el;
          bestRect = r;
        }
      }
      if (best && bestRect) {
        posDoc.left = bestRect.left;
        posDoc.top = bestRect.top + window.scrollY;
      }
      if (best && best !== figActive) {
        figActive = best;
        const cle = cleDe(best);
        if (cle !== figCle) {
          figCle = cle;
          Z = 0.005;    // impulsion légère : un frémissement en se reformant
          build = 0;    // le mot s'écrit de gauche à droite
          if (figActive.closest("[data-etat]")) {
            // scène : la ligne monte (0,62 s + délai) avant d'être en place
            const cible = figActive;
            attente = window.setTimeout(() => {
              if (figActive === cible) remplir(cible);
            }, 820);
          } else {
            remplir(figActive);
          }
        } else {
          remplir(figActive);   // même texte : on refait juste la texture
        }
      }
      if (figActive && posee !== figActive) {
        if (posee) posee.classList.remove("fig-portee");
        posee = figActive;
        posee.classList.add("fig-portee");
      }
    };

    const positionnerSouris = (x, y) => {
      souris.x = ((x / W) * 2 - 1) * aspect;
      souris.y = 1 - (y / H) * 2;
      actifSouris = true;
      if (reflet.current) {
        reflet.current.style.transform = `translate3d(${x - 192}px, ${y - 192}px, 0)`;
        reflet.current.style.opacity = "1";
      }
    };
    const surDeplacement = (e) => positionnerSouris(e.clientX, e.clientY);
    const surSortie = () => {
      actifSouris = false;
      if (reflet.current) reflet.current.style.opacity = "0";
    };

    const passe = (dtFrames) => {
      const nxt = 1 - cur;
      gl.bindFramebuffer(gl.FRAMEBUFFER, cibles[nxt]);
      gl.viewport(0, 0, side, side);
      gl.useProgram(progSim);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, posTex[cur]);
      gl.uniform1i(uSim.uPos, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, velTex[cur]);
      gl.uniform1i(uSim.uVel, 1);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, texCible);
      gl.uniform1i(uSim.uCible, 2);

      /* Centre et échelle de la figure active, à l'écran : le mot suit le
         scroll comme le texte, le ressort fait le retard. */
      let cX = 0;
      let cY = 0;
      let scale = 0;
      if (geo && figActive) {
        // rect mémorisé au dernier relevé : seul le scroll le déplace entre-temps
        cX = (((posDoc.left + geo.ox) / W) * 2 - 1) * aspect;
        cY = -(((posDoc.top - window.scrollY + geo.oy) / H) * 2 - 1);
        const aspectTexte = geo.w / geo.h;
        scale = Math.min((geo.h / H) * 2, ((geo.w / W) * 2 * aspect) / aspectTexte) * reg.fit;
      }
      gl.uniform3f(uSim.uCenter, cX, cY, 0);
      gl.uniform1f(uSim.uScale, scale);
      gl.uniform1f(uSim.uSpring, 0.011 * reg.form);
      gl.uniform1f(uSim.uDamp, 0.875);
      gl.uniform1f(
        uSim.uTurb,
        0.00007 * reg.drift + Z + 0.00003 * Math.min(ei, 60) * reg.drift,
      );
      gl.uniform1f(uSim.uTime, 0.6 * er);
      gl.uniform1f(uSim.uMouseF, forceSouris);
      gl.uniform1f(uSim.uDt, dtFrames);
      gl.uniform1f(uSim.uBuild, build);
      gl.uniform2f(uSim.uMouse, souris.x, souris.y);
      gl.bindVertexArray(vaoPlein);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindVertexArray(null);
      cur = nxt;
    };

    const rendu = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, reg.maxScale);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(progRendu);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, posTex[cur]);
      gl.uniform1i(uRendu.uPos, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, velTex[cur]);
      gl.uniform1i(uRendu.uVel, 1);
      gl.uniform1i(uRendu.uSide, side);
      gl.uniform1f(uRendu.uSize, reg.size * dpr);
      gl.uniform1f(uRendu.uAspect, aspect);
      gl.uniform3f(uRendu.uInk, 0.945, 0.96, 0.976);
      gl.uniform3f(uRendu.uAccent, 0.843, 0.639, 0.639);
      gl.bindVertexArray(vaoRendu);
      gl.drawArrays(gl.POINTS, 0, N);
      gl.bindVertexArray(null);
    };

    const boucle = (t) => {
      raf = requestAnimationFrame(boucle);
      if (!dernier) dernier = t;
      const dtMs = Math.min(t - dernier, 80);
      dernier = t;
      const tFrame = Math.min(dtMs / 16.67, 4);
      const n = tFrame * reg.speed;
      er += n / 60;

      const sy = window.scrollY;
      ei += (Math.abs(sy - ea) - ei) * 0.15;
      ea = sy;
      forceSouris += ((actifSouris ? 0.0045 : 0) - forceSouris) * 0.2;

      if (!vis || document.hidden) return;
      compteur += 1;
      if (compteur % 6 === 0) choisirFigure();
      Z *= Math.pow(0.965, n);
      build = Math.min(1.2, build + n * 0.022);
      passe(n);
      rendu();
    };

    const redimensionner = () => {
      W = Math.max(1, window.innerWidth);
      H = Math.max(1, window.innerHeight);
      aspect = W / H;
      const dpr = Math.min(window.devicePixelRatio || 1, reg.maxScale);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      if (figActive) remplir(figActive);
    };

    const demarrer = async () => {
      try {
        if (document.fonts?.ready) await document.fonts.ready;
      } catch {
        /* la police par défaut suffit */
      }
      // les titres montent à l'entrée (animation ou reveal) : on attend qu'ils
      // soient en place avant de relever leurs pixels
      try {
        const anims = document.getAnimations ? document.getAnimations() : [];
        if (anims.length) {
          await Promise.race([
            Promise.all(anims.map((a) => a.finished.catch(() => {}))),
            new Promise((r) => { window.setTimeout(r, 1200); }),
          ]);
        }
      } catch {
        /* tant pis : on relèvera plus tard */
      }
      redimensionner();
      choisirFigure();
      if (!geo) window.setTimeout(() => { if (figActive) remplir(figActive); }, 700);
      raf = requestAnimationFrame(boucle);
    };

    const surResize = () => {
      window.clearTimeout(timerResize);
      timerResize = window.setTimeout(redimensionner, 180);
    };
    const surScroll = () => {
      Z = Math.max(Z, 0.015);   // premier scroll : coup de fouet léger
      window.removeEventListener("scroll", surScroll);
    };

    const obs = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([e]) => {
          vis = e.isIntersecting;
        })
      : null;
    if (obs) obs.observe(canvas);

    const surPerte = () => {
      cancelAnimationFrame(raf);
      if (posee) posee.classList.remove("fig-portee");
    };
    canvas.addEventListener("webglcontextlost", surPerte);

    window.addEventListener("pointermove", surDeplacement, { passive: true });
    window.addEventListener("resize", surResize);
    window.addEventListener("scroll", surScroll, { passive: true });
    document.addEventListener("pointerleave", surSortie);

    demarrer();

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timerResize);
      window.clearTimeout(attente);
      window.removeEventListener("pointermove", surDeplacement);
      window.removeEventListener("resize", surResize);
      window.removeEventListener("scroll", surScroll);
      document.removeEventListener("pointerleave", surSortie);
      canvas.removeEventListener("webglcontextlost", surPerte);
      if (obs) obs.disconnect();
      document.documentElement.classList.remove("swarm-pret");
      if (posee) posee.classList.remove("fig-portee");
      try {
        gl.deleteProgram(progSim);
        gl.deleteProgram(progRendu);
        posTex.forEach((t) => gl.deleteTexture(t));
        velTex.forEach((t) => gl.deleteTexture(t));
        gl.deleteTexture(texCible);
        cibles.forEach((f) => gl.deleteFramebuffer(f));
        gl.deleteBuffer(bufPlein);
        gl.deleteVertexArray(vaoPlein);
        gl.deleteVertexArray(vaoRendu);
      } catch {
        /* contexte déjà perdu */
      }
    };
  }, []);

  return (
    <div className="swarm-page" aria-hidden="true">
      <canvas className="swarm-canvas" ref={canevas} />
      <span className="swarm-reflet" ref={reflet} />
    </div>
  );
}
