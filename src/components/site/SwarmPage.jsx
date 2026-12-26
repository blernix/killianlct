"use client";

import { useEffect, useRef } from "react";

/* Les particules du site (moteur maison, inspiré du template Murmur).
 *
 * Un seul canvas fixe, plein viewport, au-dessus des sections (sous la nav).
 * Les cibles sont les éléments `[data-fig]` de la page : le mot de la ligne 2
 * du héros, puis les mots-clés des sections. La figure dont le centre est le
 * plus proche du centre de l'écran est la cible active ; quand on change de
 * section, les particules quittent un mot pour aller en former un autre.
 * Entre deux figures (et quand aucune n'est à l'écran), elles deviennent de la
 * poussière répartie sur tout l'écran qui dérive et fuit la souris.
 *
 * Le texte réel de la figure reste dans le DOM (lecture, SEO) et n'est masqué
 * (classe `fig-portee`) que quand le canvas est prêt. Sans WebGL2, en mouvement
 * réduit ou si le contexte échoue, aucune classe n'est posée : le texte reste.
 *
 * Simulation : textures RGBA32F ping-pong (MRT) — ressort vers la cible
 * (pondéré par un hash par particule), turbulence sin/cos réduite sur les
 * mots, répulsion souris, amortissement. Rendu : un point par particule,
 * taille et opacité par particule, ~4,5 % en rose.
 */

const VERT_PLEIN = `#version 300 es
in vec2 aQ;
void main(){ gl_Position = vec4(aQ, 0., 1.); }`;

const FRAG_SIM = `#version 300 es
precision highp float;
uniform sampler2D uPos, uVel, uTarget;
uniform float uSpring, uDamp, uTurb, uTime, uMouseF, uDt;
uniform vec2 uMouse, uDecal;
layout(location = 0) out vec4 oPos;
layout(location = 1) out vec4 oVel;
float hash(float n){ return fract(sin(n) * 43758.5453); }
vec3 flow(vec2 p, float t){
  return vec3(
    sin(p.y * 3.1 + t * .8) + cos(p.x * 4.2 - t * .5),
    sin(p.x * 3.4 + t * .6) + cos(p.y * 4.8 + t * .45),
    0.);
}
void main(){
  ivec2 ij = ivec2(gl_FragCoord.xy);
  vec4 P = texelFetch(uPos, ij, 0);
  vec4 V = texelFetch(uVel, ij, 0);
  vec4 T = texelFetch(uTarget, ij, 0);   // xy = cible, z = poids, w = suit le scroll
  float r = hash(float(ij.x * 131 + ij.y * 977) + .5);
  vec2 tgt = T.xy + uDecal * T.w;
  vec2 v = V.xy;
  v += (tgt - P.xy) * uSpring * (.5 + r) * T.z * uDt;
  vec2 q = P.xy * 1.7;
  vec3 f = flow(q, uTime) + .5 * flow(q * 2.4 + 3., uTime * 1.3);
  v += f.xy * uTurb * (.3 + r * 1.4) * (1. - .85 * T.z) * uDt;
  vec2 md = P.xy - uMouse;
  float d2 = dot(md, md);
  float push = uMouseF * exp(-d2 / .035);
  v += md / (sqrt(d2) + .02) * push * uDt;
  v *= pow(uDamp, uDt);
  oPos = vec4(P.xy + v * uDt, T.z, 1.);
  oVel = vec4(v, 0., 0.);
}`;

const VERT_RENDU = `#version 300 es
precision highp float;
uniform sampler2D uPos;
uniform int uSide;
uniform float uSize, uAspect;
out float vR;
out float vW;
float hash(float n){ return fract(sin(n) * 43758.5453); }
void main(){
  ivec2 ij = ivec2(gl_VertexID % uSide, gl_VertexID / uSide);
  vec4 P = texelFetch(uPos, ij, 0);
  vR = hash(float(ij.x * 131 + ij.y * 977) + .25);
  vW = P.z;
  gl_Position = vec4(P.x / uAspect, P.y, 0., 1.);
  gl_PointSize = uSize * (.72 + vR * .56);
}`;

const FRAG_RENDU = `#version 300 es
precision highp float;
in float vR;
in float vW;
uniform vec3 uInk, uAccent;
out vec4 o;
void main(){
  vec2 pc = gl_PointCoord - .5;
  float d = length(pc);
  if (d > .5) discard;
  float a = smoothstep(.5, .24, d);
  vec3 col = mix(uInk, uAccent, step(.955, vR));
  float fade = mix(.12, 1., clamp(vW, 0., 1.));
  o = vec4(col, a * .9 * fade);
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

/* Échantillonne le texte d'une figure `[data-fig]` : points en pixels CSS dans
   le repère du viewport (x, y) + le rect au moment du relevé. */
function pointsFigure(el) {
  const rect = el.getBoundingClientRect();
  if (rect.width < 4 || rect.height < 4) return null;
  const span = el.querySelector(".hv-ligne-in") || el;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const off = document.createElement("canvas");
  off.width = Math.max(1, Math.round(rect.width * dpr));
  off.height = Math.max(1, Math.round(rect.height * dpr));
  const ctx = off.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  const cs = window.getComputedStyle(span);
  ctx.scale(dpr, dpr);
  ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#fff";
  const texte = (span.textContent || "").trim();
  if (!texte) return null;
  const m = ctx.measureText(texte);
  const haut = m.actualBoundingBoxAscent || parseFloat(cs.fontSize) * 0.72;
  const bas = m.actualBoundingBoxDescent || parseFloat(cs.fontSize) * 0.08;
  const padB = parseFloat(window.getComputedStyle(el).paddingBottom) || 0;
  const hUtile = rect.height - padB;
  ctx.fillText(texte, rect.width / 2, (hUtile - (haut + bas)) / 2 + haut);
  const img = ctx.getImageData(0, 0, off.width, off.height).data;
  const pts = [];
  for (let y = 0; y < off.height; y += 1) {
    for (let x = 0; x < off.width; x += 1) {
      if (img[(y * off.width + x) * 4 + 3] > 120) {
        pts.push([rect.left + x / dpr, rect.top + y / dpr]);
      }
    }
  }
  return { pts, rect };
}

export function SwarmPage() {
  const racine = useRef(null);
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

    const coeurs = navigator.hardwareConcurrency || 8;
    const petit = window.matchMedia("(max-width: 760px)").matches;
    const side = Math.min(petit ? 160 : 256, coeurs <= 4 ? 192 : 999);
    const N = side * side;
    const plafond = Math.floor(N * 0.8);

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
      "uPos", "uVel", "uTarget", "uSpring", "uDamp", "uTurb", "uTime",
      "uMouse", "uMouseF", "uDt", "uDecal",
    ]);
    const uRendu = uni(progRendu, ["uPos", "uSide", "uSize", "uAspect", "uInk", "uAccent"]);

    let W = Math.max(1, window.innerWidth);
    let H = Math.max(1, window.innerHeight);
    let aspect = W / H;

    /* État initial : particules éparpillées dans tout l'écran. */
    const posInit = new Float32Array(N * 4);
    const velInit = new Float32Array(N * 4);
    for (let i = 0; i < N; i += 1) {
      posInit[i * 4] = (Math.random() * 2 - 1) * 1.6;
      posInit[i * 4 + 1] = Math.random() * 2 - 1;
      posInit[i * 4 + 2] = Math.random() * 0.3; // poussière au départ
      posInit[i * 4 + 3] = 1;
      velInit[i * 4 + 1] = 1;
    }

    const posTex = [texture(gl, side, posInit), texture(gl, side, posInit)];
    const velTex = [texture(gl, side, velInit), texture(gl, side, velInit)];
    const cibles = [cible(gl, side, posTex[0], velTex[0]), cible(gl, side, posTex[1], velTex[1])];
    const cibleTex = texture(gl, side, new Float32Array(N * 4));
    let cur = 0;

    let raf = 0;
    let dernier = 0;
    let temps = 0;
    let compteur = 0;
    const souris = { x: 0, y: 0, force: 0 };
    let timerResize = 0;
    let vis = true;

    /* Figure active : son élément, son rect au relevé, le scroll du relevé. */
    let figActive = null;
    let rect0 = null;
    let scroll0 = 0;

    const poussiere = (data, i) => {
      data[i * 4] = (Math.random() * 2 - 1) * aspect;
      data[i * 4 + 1] = Math.random() * 2 - 1;
      data[i * 4 + 2] = 0.04 + Math.random() * 0.1;
      data[i * 4 + 3] = 0; // ne suit pas le scroll : champ ambiant
    };

    const ordre = new Uint32Array(N);

    const remplirCible = (el) => {
      const data = new Float32Array(N * 4);
      const res = el ? pointsFigure(el) : null;
      let pts = res && res.pts.length ? res.pts : null;
      if (pts && pts.length > plafond) {
        const copie = pts.slice();
        for (let i = copie.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          [copie[i], copie[j]] = [copie[j], copie[i]];
        }
        pts = copie.slice(0, plafond);
      }
      for (let i = 0; i < N; i += 1) ordre[i] = i;
      for (let i = N - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = ordre[i];
        ordre[i] = ordre[j];
        ordre[j] = tmp;
      }
      const n = pts ? pts.length : 0;
      for (let k = 0; k < N; k += 1) {
        const i = ordre[k];
        if (k < n) {
          data[i * 4] = ((pts[k][0] / W) * 2 - 1) * aspect;
          data[i * 4 + 1] = 1 - (pts[k][1] / H) * 2;
          data[i * 4 + 2] = 1;
          data[i * 4 + 3] = 1; // suit le scroll
        } else {
          poussiere(data, i);
        }
      }
      gl.bindTexture(gl.TEXTURE_2D, cibleTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, side, side, 0, gl.RGBA, gl.FLOAT, data);
      rect0 = res ? res.rect : null;
      scroll0 = window.scrollY;
    };

    const figures = () => Array.from(document.querySelectorAll("[data-fig]"));

    const choisirFigure = () => {
      const centre = H / 2;
      let best = null;
      let bestD = Infinity;
      for (const el of figures()) {
        const r = el.getBoundingClientRect();
        if (r.width < 4 || r.height < 4) continue;
        const c = r.top + r.height / 2;
        if (c < -H * 0.1 || c > H * 1.1) continue;
        const d = Math.abs(c - centre);
        if (d < bestD) {
          bestD = d;
          best = el;
        }
      }
      return { best, bestD };
    };

    const poser = (el) => {
      if (figActive && figActive !== el) figActive.classList.remove("fig-portee");
      figActive = el;
      if (el) {
        remplirCible(el);
        el.classList.add("fig-portee");
      } else {
        remplirCible(null);
      }
    };

    const rafraichirFigure = () => {
      const { best, bestD } = choisirFigure();
      if (!figActive) {
        if (best) poser(best);
        return;
      }
      const r = figActive.getBoundingClientRect();
      const horsEcran = r.bottom < -20 || r.top > H + 20;
      if (best !== figActive) {
        const dActuelle = Math.abs(r.top + r.height / 2 - H / 2);
        // hystérésis : on ne change que si la nouvelle est nettement plus centrale
        if (horsEcran || bestD + H * 0.12 < dActuelle) {
          poser(best);
          return;
        }
      }
      // la figure a bougé autrement que par le scroll (reveal, etc.) : on la remesure
      if (figActive && rect0) {
        const attenduTop = rect0.top - (window.scrollY - scroll0);
        if (Math.abs(r.top - attenduTop) > 3) {
          remplirCible(figActive);
        }
      }
    };

    const positionnerSouris = (x, y) => {
      souris.x = ((x / W) * 2 - 1) * aspect;
      souris.y = 1 - (y / H) * 2;
      if (reflet.current) {
        reflet.current.style.transform = `translate3d(${x - 192}px, ${y - 192}px, 0)`;
        reflet.current.style.opacity = "1";
      }
    };
    const surDeplacement = (e) => {
      positionnerSouris(e.clientX, e.clientY);
      souris.force = 1;
    };
    const surSortie = () => {
      souris.force = 0;
      if (reflet.current) reflet.current.style.opacity = "0";
    };

    const passe = (dt, decal) => {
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
      gl.bindTexture(gl.TEXTURE_2D, cibleTex);
      gl.uniform1i(uSim.uTarget, 2);
      gl.uniform1f(uSim.uSpring, 26);
      gl.uniform1f(uSim.uDamp, 0.03);
      gl.uniform1f(uSim.uTurb, 0.065);
      gl.uniform1f(uSim.uTime, temps);
      gl.uniform1f(uSim.uMouseF, souris.force * 1.8);
      gl.uniform1f(uSim.uDt, dt);
      gl.uniform2f(uSim.uMouse, souris.x, souris.y);
      gl.uniform2f(uSim.uDecal, 0, decal);
      gl.bindVertexArray(vaoPlein);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindVertexArray(null);
      cur = nxt;
    };

    const rendu = () => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(progRendu);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, posTex[cur]);
      gl.uniform1i(uRendu.uPos, 0);
      gl.uniform1i(uRendu.uSide, side);
      gl.uniform1f(uRendu.uSize, 2.15 * Math.min(window.devicePixelRatio || 1, 2));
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
      const dt = Math.min((t - dernier) / 1000, 1 / 30);
      dernier = t;
      if (!vis || document.hidden) return;
      temps += dt;
      compteur += 1;
      if (compteur % 12 === 0) rafraichirFigure();
      const decal = rect0 ? (2 * (window.scrollY - scroll0)) / H : 0;
      passe(dt, decal);
      rendu();
    };

    const redimensionner = () => {
      W = Math.max(1, window.innerWidth);
      H = Math.max(1, window.innerHeight);
      aspect = W / H;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      if (figActive) remplirCible(figActive);
      else remplirCible(null);
    };

    const demarrer = async () => {
      try {
        if (document.fonts?.ready) await document.fonts.ready;
      } catch {
        /* la police par défaut suffit */
      }
      redimensionner();
      rafraichirFigure();
      if (!figActive) poser(null);
      if (racine.current) racine.current.classList.add("swarm-page--actif");
      raf = requestAnimationFrame(boucle);
    };

    const surResize = () => {
      window.clearTimeout(timerResize);
      timerResize = window.setTimeout(redimensionner, 180);
    };
    const obs = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([e]) => {
          vis = e.isIntersecting;
        })
      : null;
    if (obs) obs.observe(canvas);

    const surPerte = () => {
      cancelAnimationFrame(raf);
      if (figActive) figActive.classList.remove("fig-portee");
      if (racine.current) racine.current.classList.remove("swarm-page--actif");
    };
    canvas.addEventListener("webglcontextlost", surPerte);

    window.addEventListener("pointermove", surDeplacement, { passive: true });
    window.addEventListener("resize", surResize);
    document.addEventListener("pointerleave", surSortie);

    demarrer();

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timerResize);
      window.removeEventListener("pointermove", surDeplacement);
      window.removeEventListener("resize", surResize);
      document.removeEventListener("pointerleave", surSortie);
      canvas.removeEventListener("webglcontextlost", surPerte);
      if (obs) obs.disconnect();
      if (figActive) figActive.classList.remove("fig-portee");
      try {
        gl.deleteProgram(progSim);
        gl.deleteProgram(progRendu);
        posTex.forEach((t) => gl.deleteTexture(t));
        velTex.forEach((t) => gl.deleteTexture(t));
        gl.deleteTexture(cibleTex);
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
    <div className="swarm-page" aria-hidden="true" ref={racine}>
      <canvas className="swarm-canvas" ref={canevas} />
      <span className="swarm-reflet" ref={reflet} />
    </div>
  );
}
