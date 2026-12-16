"use client";

import { Fragment, useEffect, useRef } from "react";

/* Mots d'un titre qui « poppent » un par un (montée + flou → net), dans
   l'esprit des scènes de l'accueil. Déclenchement à l'entrée dans l'écran,
   ou après un nombre de pixels de scroll (`apres`), utile pour la scène 01
   qui attend derrière le héros Fracture.
   Mouvement réduit : tout est visible d'emblée, sans transition. */
export function MotsAnimes({ texte, as: Balise = "h2", className = "", apres = 0, variante = 1 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("mv-vu");
      return;
    }
    if (apres > 0) {
      const auDefilement = () => {
        if (window.scrollY > apres) {
          el.classList.add("mv-vu");
          window.removeEventListener("scroll", auDefilement);
        }
      };
      auDefilement();
      window.addEventListener("scroll", auDefilement, { passive: true });
      return () => window.removeEventListener("scroll", auDefilement);
    }
    const obs = new IntersectionObserver(
      ([entree]) => {
        if (entree.isIntersecting) {
          el.classList.add("mv-vu");
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [apres]);

  const mots = texte.split(/\s+/).filter(Boolean);
  return (
    <Balise
      ref={ref}
      className={`mv-mots mv-v${variante} ${className}`.trim()}
    >
      {mots.map((mot, i) => (
        <Fragment key={i}>
          <span className="mv-cache">
            <span
              className={`mv-mot${i === mots.length - 1 ? " mv-fin" : ""}`}
              style={{ "--i": i }}
            >
              {mot}
            </span>
          </span>
          {i < mots.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Balise>
  );
}
