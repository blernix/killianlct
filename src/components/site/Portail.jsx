"use client";

import { useEffect, useRef } from "react";

/* Idée reprise de 21st.dev « Sticky Portal Reveal » (ReactHive) : un grand mot
   dont une lettre laisse voir une photo ; le scroll zoome dans cette lettre
   jusqu'à ce que la photo remplisse l'écran. Réécrite en CSS maison : le « O »
   est un disque photo, mis à l'échelle par --p (0→1) jusqu'à couvrir la
   diagonale de l'écran, pendant que les autres lettres s'effacent.
   Mobile, mouvement réduit, sans JS : le mot reste affiché, sans zoom. */
export function Portail({ mot = "BONJOUR", photo, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mesurer = () => {
      const o = el.querySelector(".v4-portail-o");
      if (!o) return;
      const taille = Math.max(o.offsetWidth, o.offsetHeight, 10);
      const diag = Math.sqrt(window.innerWidth ** 2 + window.innerHeight ** 2);
      el.style.setProperty("--k", (diag / taille - 1).toFixed(2));
    };

    const maj = () => {
      const reduire = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const etroit = window.matchMedia("(max-width: 900px)").matches;
      if (reduire || etroit) {
        el.style.setProperty("--p", "0");
        return;
      }
      const r = el.getBoundingClientRect();
      const course = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / (course || 1)));
      el.style.setProperty("--p", p.toFixed(4));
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
      mesurer();
      maj();
    };

    mesurer();
    maj();
    window.addEventListener("scroll", auDefilement, { passive: true });
    window.addEventListener("resize", surRedim);
    return () => {
      window.removeEventListener("scroll", auDefilement);
      window.removeEventListener("resize", surRedim);
    };
  }, []);

  const lettres = [...mot];
  // Un seul O devient la photo : le dernier du mot (le mieux centré dans BONJOUR).
  const rangO = lettres.reduce((acc, c, i) => (/[oO]/.test(c) ? i : acc), -1);

  return (
    <section className="v4-portail" ref={ref} aria-label={mot}>
      <div className="v4-portail-sticky">
        <p className="v4-portail-mot" aria-hidden="true">
          {lettres.map((c, i) =>
            i === rangO ? (
              <span
                key={i}
                className="v4-portail-o"
                style={{ backgroundImage: `url(${photo})` }}
              />
            ) : (
              <span key={i} className="v4-portail-l">
                {c}
              </span>
            )
          )}
        </p>
        {children ? <div className="v4-portail-suite">{children}</div> : null}
      </div>
    </section>
  );
}
