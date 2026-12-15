"use client";

import { Children, useEffect, useRef } from "react";

/* Idée reprise de 21st.dev « Stacking Cards » (ReactHive) : les cartes
   s'empilent au scroll — chacune se fige pendant que la suivante glisse
   par-dessus, et la précédente rétrécit et s'assombrit. Réécrite en CSS
   maison (position sticky + --q calculé). Sur mobile : simple colonne. */
export function Pile({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const racine = ref.current;
    if (!racine) return;
    const cartes = Array.from(racine.querySelectorAll(".pile-carte"));

    const maj = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        cartes.forEach((c) => c.style.setProperty("--q", "0"));
        return;
      }
      cartes.forEach((carte, i) => {
        const suivante = cartes[i + 1];
        let q = 0;
        if (suivante) {
          const r = suivante.getBoundingClientRect();
          const depart = window.innerHeight * 0.92;
          const arrivee = 96; // hauteur d'arrivée sur la pile
          q = Math.min(1, Math.max(0, (depart - r.top) / (depart - arrivee)));
        }
        carte.style.setProperty("--q", q.toFixed(3));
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

    maj();
    window.addEventListener("scroll", auDefilement, { passive: true });
    window.addEventListener("resize", auDefilement);
    return () => {
      window.removeEventListener("scroll", auDefilement);
      window.removeEventListener("resize", auDefilement);
    };
  }, []);

  return (
    <div className="pile" ref={ref}>
      {Children.toArray(children).map((enfant, i) => (
        <div className="pile-case" key={i} style={{ "--i": i }}>
          <div className="pile-carte">{enfant}</div>
        </div>
      ))}
    </div>
  );
}
