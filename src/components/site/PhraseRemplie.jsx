"use client";

import { useEffect, useRef } from "react";

/* Idée reprise de 21st.dev « Scroll Fill Headline » (sajad) : une phrase dont
   les mots s'allument de pâle à plein au fil du scroll. Réécrite en CSS maison :
   chaque mot porte son rang (--i) et l'opacité se calcule avec --p (0→1).
   Sans JavaScript, --p vaut 1 : la phrase est simplement lisible. */
export function PhraseRemplie({ lignes = [], as: Balise = "h2", className = "" }) {
  const ref = useRef(null);
  const total = lignes.reduce((n, l) => n + l.split(/\s+/).filter(Boolean).length, 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduire = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const maj = () => {
      if (reduire) {
        el.style.setProperty("--p", "1");
        return;
      }
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const debut = vh * 0.95;
      const fin = vh * 0.42;
      const p = Math.min(1, Math.max(0, (debut - r.top) / (debut - fin)));
      el.style.setProperty("--p", p.toFixed(3));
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
    maj();
    window.addEventListener("scroll", auDefilement, { passive: true });
    window.addEventListener("resize", maj);
    return () => {
      window.removeEventListener("scroll", auDefilement);
      window.removeEventListener("resize", maj);
    };
  }, []);

  let k = 0;
  return (
    <Balise ref={ref} className={`v4-remplie ${className}`.trim()} style={{ "--n": total }}>
      {lignes.map((ligne, li) => (
        <span className="v4-remplie-ligne" key={li}>
          {ligne
            .split(/\s+/)
            .filter(Boolean)
            .map((mot, mi) => {
              const i = k++;
              return (
                <span className="v4-mot" key={mi} style={{ "--i": i }}>
                  {mot}
                </span>
              );
            })}
        </span>
      ))}
    </Balise>
  );
}
