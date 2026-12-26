"use client";

import { useEffect, useRef } from "react";

/* Essaim de particules du héros (moteur maison, inspiration du template Murmur).
 *
 * Le texte de la seconde ligne du titre (`.hv-ligne--particules`) est le seul
 * contenu de cette ligne : il est échantillonné en pixels et tenu par les
 * particules. Le titre reste du vrai texte dans le h1 (lecture, SEO) ; la
 * classe `hv-swarm-actif` posée sur la section rend ce texte transparent une
 * fois le canvas prêt. Sans WebGL2, en mouvement réduit ou si le contexte
 * échoue, la classe n'est jamais posée et le mot reste du texte normal.
 *
 * Simulation en textures RGBA32F (ping-pong) : ressort vers la cible, champ
 * de turbulence sin/cos, répulsion de la souris, amortissement. Rendu : un
 * point par particule, taille et opacité par particule, ~4 % en rose.
 */

const VERT_PLEIN = `#version 300 es
in vec2 aQ;
void main(){ gl_Position = vec4(aQ, 0., 1.); }`;

const FRAG_SIM = `#version 300 es
precision highp float;
uniform sampler2D uPos, uVel, uTarget;
uniform float uSpring, uDamp, uTurb, uTime, uMouseF, uDt;
uniform vec2 uMouse;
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
  vec4 T = texelFetch(uTarget, ij, 0);
  float r = hash(float(ij.x * 131 + ij.y * 977) + .5);
  vec2 v = V.xy;
  v += (T.xy - P.xy) * uSpring * (.5 + r) * T.z * uDt;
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
  float fade = mix(.32, 1., clamp(vW, 0., 1.));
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

/* Échantillonne le texte cible : renvoie les points en pixels CSS dans le
   repère de la section (x, y) + la boîte pour le resize. */
function pointsDuTexte(section) {
  const ligne = section.querySelector(".hv-ligne--particules");
  if (!ligne) return null;
  const span = ligne.querySelector(".hv-ligne-in") || ligne;
  const rect = ligne.getBoundingClientRect();
  const sec = section.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;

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
  const texte = span.textContent.trim();
  const m = ctx.measureText(texte);
  const haut = m.actualBoundingBoxAscent || parseFloat(cs.fontSize) * 0.72;
  const bas = m.actualBoundingBoxDescent || parseFloat(cs.fontSize) * 0.08;
  // la ligne porte un padding-bottom (jambages) : on centre sur la hauteur utile
  const padB = parseFloat(window.getComputedStyle(ligne).paddingBottom) || 0;
  const hUtile = rect.height - padB;
  ctx.fillText(texte, rect.width / 2, (hUtile - (haut + bas)) / 2 + haut);

  const img = ctx.getImageData(0, 0, off.width, off.height).data;
  const pts = [];
  const dx = rect.left - sec.left;
  const dy = rect.top - sec.top;
  for (let y = 0; y < off.height; y += 1) {
    for (let x = 0; x < off.width; x += 1) {
      if (img[(y * off.width + x) * 4 + 3] > 120) {
        pts.push([dx + x / dpr, dy + y / dpr]);
      }
    }
  }
  return { pts, width: sec.width, height: sec.height };
}

export function HeroSwarm() {
  const racine = useRef(null);
  const canevas = useRef(null);
  const halo = useRef(null);

  useEffect(() => {
    const section = racine.current?.closest(".hv");
    const canvas = canevas.current;
    if (!section || !canvas) return undefined;

    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 760px)");
    if (reduit.matches) return undefined;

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
    if (!gl || !gl.getExtension("EXT_color_buffer_float")) {
      return undefined;
    }

    let progSim;
    let progRendu;
    try {
      progSim = programme(gl, VERT_PLEIN, FRAG_SIM);
      progRendu = programme(gl, VERT_RENDU, FRAG_RENDU);
    } catch {
      return undefined;
    }

    const coeurs = navigator.hardwareConcurrency || 8;
    const side = Math.min(
      mobile.matches ? 144 : 208,
      coeurs <= 4 ? 160 : 999,
    );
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
      "uPos", "uVel", "uTarget", "uSpring", "uDamp", "uTurb", "uTime",
      "uMouse", "uMouseF", "uDt",
    ]);
    const uRendu = uni(progRendu, ["uPos", "uSide", "uSize", "uAspect", "uInk", "uAccent"]);

    /* État initial : particules éparpillées dans tout l'écran. */
    let W = 1;
    let H = 1;
    let aspect = 1;
    const posInit = new Float32Array(N * 4);
    const velInit = new Float32Array(N * 4);
    for (let i = 0; i < N; i += 1) {
      posInit[i * 4] = (Math.random() * 2 - 1) * 1.6;
      posInit[i * 4 + 1] = Math.random() * 2 - 1;
      posInit[i * 4 + 2] = Math.random() * 0.999;
      posInit[i * 4 + 3] = 1;
      velInit[i * 4 + 1] = 1;
    }

    let posTex = [texture(gl, side, posInit), texture(gl, side, posInit)];
    let velTex = [texture(gl, side, velInit), texture(gl, side, velInit)];
    let cibles = [cible(gl, side, posTex[0], velTex[0]), cible(gl, side, posTex[1], velTex[1])];
    let cibleTex = texture(gl, side, new Float32Array(N * 4));
    let cur = 0;

    let raf = 0;
    let dernier = 0;
    let temps = 0;
    const souris = { x: 0, y: 0, force: 0 };
    let timerResize = 0;
    let vis = true;

    const construireCible = () => {
      if (!gl) return;
      const r = section.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      aspect = W / H;
      canvas.width = Math.round(W * Math.min(window.devicePixelRatio || 1, 2));
      canvas.height = Math.round(H * Math.min(window.devicePixelRatio || 1, 2));
      const res = pointsDuTexte(section);
      const data = new Float32Array(N * 4);
      if (!res || !res.pts.length) {
        // pas de cible : chaque particule dérive autour de son point de départ
        for (let i = 0; i < N; i += 1) {
          data[i * 4] = (Math.random() * 2 - 1) * aspect;
          data[i * 4 + 1] = Math.random() * 2 - 1;
          data[i * 4 + 2] = 0.08;
          data[i * 4 + 3] = 1;
        }
      } else {
        // le texte ne dépasse jamais ~62 % des particules : le reste est poussière
        const plafond = Math.floor(N * 0.62);
        let pts = res.pts;
        if (pts.length > plafond) {
          const copie = pts.slice();
          for (let i = copie.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            [copie[i], copie[j]] = [copie[j], copie[i]];
          }
          pts = copie.slice(0, plafond);
        }
        // répartition aléatoire des cibles parmi les particules
        const ordre = new Uint32Array(N);
        for (let i = 0; i < N; i += 1) ordre[i] = i;
        for (let i = N - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = ordre[i];
          ordre[i] = ordre[j];
          ordre[j] = tmp;
        }
        for (let k = 0; k < N; k += 1) {
          const i = ordre[k];
          if (k < pts.length) {
            data[i * 4] = ((pts[k][0] / W) * 2 - 1) * aspect;
            data[i * 4 + 1] = 1 - (pts[k][1] / H) * 2;
            data[i * 4 + 2] = 1;
          } else {
            // poussière : cible fixe près du mot, ressort faible
            const gx = ((pts[Math.floor(Math.random() * pts.length)][0] / W) * 2 - 1) * aspect;
            const gy = 1 - (pts[Math.floor(Math.random() * pts.length)][1] / H) * 2;
            data[i * 4] = gx + (Math.random() * 2 - 1) * 0.38;
            data[i * 4 + 1] = gy + (Math.random() * 2 - 1) * 0.38;
            data[i * 4 + 2] = 0.06 + Math.random() * 0.12;
          }
          data[i * 4 + 3] = 1;
        }
      }
      gl.bindTexture(gl.TEXTURE_2D, cibleTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, side, side, 0, gl.RGBA, gl.FLOAT, data);
    };

    const positionnerSouris = (x, y) => {
      souris.x = ((x / W) * 2 - 1) * aspect;
      souris.y = 1 - (y / H) * 2;
    };

    const surDeplacement = (e) => {
      const r = section.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      positionnerSouris(x, y);
      souris.force = 1;
      if (halo.current) {
        halo.current.style.transform = `translate3d(${x - 192}px, ${y - 192}px, 0)`;
        halo.current.style.opacity = "1";
      }
    };
    const surSortie = () => {
      souris.force = 0;
      if (halo.current) halo.current.style.opacity = "0";
    };

    const passe = (dt) => {
      // simulation : lit cur, écrit dans l'autre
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
      gl.uniform1f(uSim.uTurb, 0.09);
      gl.uniform1f(uSim.uTime, temps);
      gl.uniform1f(uSim.uMouseF, souris.force * 1.8);
      gl.uniform1f(uSim.uDt, dt);
      gl.uniform2f(uSim.uMouse, souris.x, souris.y);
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
      passe(dt);
      rendu();
    };

    const demarrer = async () => {
      try {
        if (document.fonts?.ready) await document.fonts.ready;
      } catch {
        /* la police par défaut suffit */
      }
      if (!gl) return;
      // la classe ne masque le texte qu'une fois le canvas effectivement prêt
      construireCible();
      section.classList.add("hv-swarm-actif");
      raf = requestAnimationFrame(boucle);
    };

    const surResize = () => {
      window.clearTimeout(timerResize);
      timerResize = window.setTimeout(construireCible, 180);
    };
    const obs = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([e]) => {
          vis = e.isIntersecting;
        })
      : null;
    if (obs) obs.observe(section);

    const surPerte = () => {
      cancelAnimationFrame(raf);
      section.classList.remove("hv-swarm-actif");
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
      section.classList.remove("hv-swarm-actif");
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
    <div className="hv-swarm" aria-hidden="true" ref={racine}>
      <canvas ref={canevas} className="hv-canvas" />
      <span ref={halo} className="hv-reflet" />
    </div>
  );
}
