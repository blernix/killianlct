"use client";

import { useEffect, useRef } from "react";

/* Idée reprise de 21st.dev « Fracture Hero » (automateflows) : un poster coupé
   en tuiles 12 (4 × 3). Les tuiles volent depuis l'espace en 3D, se
   verrouillent en vague du centre vers les bords, laissent lire le poster,
   puis le scroll les fait éclater hors de l'écran. Réécrit en CSS 3D + rAF
   maison, sans image : le poster est typographique. Aucune dépendance. */
const COLS = 4;
const ROWS = 3;

// hasard déterministe : la dispersion est la même à chaque chargement
function graine(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const borne = (x) => Math.min(1, Math.max(0, x));
const lisser = (x) => x * x * (3 - 2 * x);

export function Fracture({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const tuiles = Array.from(section.querySelectorAll(".v5-tuile"));
    const scene = section.querySelector(".v5-scene");

    // Largeur et hauteur calées sur des multiples de 4 et 3 px : sans ça, les
    // rangées de 1fr tombent sur des demi-pixels et un liseré apparaît aux
    // jointures quand le poster est verrouillé.
    const ajusterScene = () => {
      if (!scene) return;
      const etroit = window.matchMedia("(max-width: 900px)").matches;
      const largeur = Math.floor(Math.min(1120, window.innerWidth * 0.92) / 4) * 4;
      const ratio = etroit ? 1.25 : 0.625;
      const hauteur = Math.round((largeur * ratio) / 3) * 3;
      scene.style.width = `${largeur}px`;
      scene.style.height = `${hauteur}px`;
    };

    const params = tuiles.map((_, i) => {
      const c = i % COLS;
      const r = Math.floor(i / COLS);
      const cx = (c + 0.5) / COLS;
      const cy = (r + 0.5) / ROWS;
      const d = Math.min(1, Math.hypot(cx - 0.5, cy - 0.5) / 0.707);
      const a = graine(i * 3 + 1);
      const b = graine(i * 3 + 2);
      const e = graine(i * 3 + 3);
      return {
        // départ éparpillé dans l'espace (px)
        x0: (a - 0.5) * 170,
        y0: (b - 0.5) * 120,
        z0: (e - 0.5) * 900 - 280,
        rx0: (b - 0.5) * 150,
        ry0: (a - 0.5) * 150,
        rz0: (e - 0.5) * 70,
        // sortie : éclate depuis le centre vers l'extérieur
        x1: (cx - 0.5) * 420 + (a - 0.5) * 140,
        y1: (cy - 0.5) * 360 + (b - 0.5) * 120,
        z1: 700 + a * 700,
        rx1: (cy - 0.5) * 170,
        ry1: (cx - 0.5) * 170,
        rz1: (a - 0.5) * 70,
        d,
      };
    });

    const maj = () => {
      const reduire = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduire) {
        tuiles.forEach((t) => {
          t.style.removeProperty("transform");
          t.style.removeProperty("opacity");
        });
        return;
      }
      const r = section.getBoundingClientRect();
      const course = section.offsetHeight - window.innerHeight;
      const p = borne(-r.top / (course || 1));

      // entrée 0 → 0,46 · tenue 0,46 → 0,6 · sortie 0,6 → 1
      tuiles.forEach((tuile, i) => {
        const q = params[i];
        const ti = lisser(borne((p / 0.46 - q.d * 0.45) / 0.55));
        const to = lisser(borne((p - 0.6 - (1 - q.d) * 0.07) / 0.26));
        const x = q.x0 * (1 - ti) + q.x1 * to;
        const y = q.y0 * (1 - ti) + q.y1 * to;
        const z = q.z0 * (1 - ti) + q.z1 * to;
        const rx = q.rx0 * (1 - ti) + q.rx1 * to;
        const ry = q.ry0 * (1 - ti) + q.ry1 * to;
        const rz = q.rz0 * (1 - ti) + q.rz1 * to;
        tuile.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
          1
        )}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(
          1
        )}deg) rotateY(${ry.toFixed(1)}deg) rotateZ(${rz.toFixed(
          1
        )}deg) scale(${(1 + to * 0.1).toFixed(3)})`;
        tuile.style.opacity = borne(ti * 2).toFixed(2);
      });
    };

    let prevu = false;
    const auDefilement = () => {
      if (prevu) return;
      prevu = true;
      requestAnimationFrame(() => {
        prevu = false;
        maj();
      });
    };

    const surRedim = () => {
      ajusterScene();
      auDefilement();
    };
    maj();
    ajusterScene();
    maj();
    window.addEventListener("scroll", auDefilement, { passive: true });
    window.addEventListener("resize", surRedim);
    return () => {
      window.removeEventListener("scroll", auDefilement);
      window.removeEventListener("resize", surRedim);
    };
  }, []);

  return (
    <section className="v5-fracture" ref={ref} aria-labelledby="v5-fracture-titre">
      <h2 id="v5-fracture-titre" className="sr-only">
        Un site ne décore pas. Il travaille.
      </h2>
      <div className="v5-fracture-sticky">
        <div className="v5-scene" aria-hidden="true">
          <div className="v5-tuiles">
            {Array.from({ length: COLS * ROWS }, (_, i) => (
              <div
                className="v5-tuile"
                key={i}
                style={{ "--c": i % COLS, "--r": Math.floor(i / COLS) }}
              >
                <div className="v5-tuile-cop">{children}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
