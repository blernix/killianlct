"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

/* Les trois offres en panneaux horizontaux : sur ordinateur, le défilement
   vertical de la page fait glisser la piste vers la gauche (le conteneur est
   sticky, la molette n'est jamais détournée). Sur mobile, ou si le visiteur
   demande moins de mouvement, la même piste s'empile verticalement (CSS).
   `--p` va de 0 à 1 sur la hauteur de course de la section. */
export function OffresHorizontales({ offres }) {
  const section = useRef(null);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const reduire = window.matchMedia("(prefers-reduced-motion: reduce)");
    const etroit = window.matchMedia("(max-width: 900px)");

    const maj = () => {
      if (reduire.matches || etroit.matches) {
        el.style.removeProperty("--p");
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

    maj();
    window.addEventListener("scroll", auDefilement, { passive: true });
    window.addEventListener("resize", auDefilement);
    return () => {
      window.removeEventListener("scroll", auDefilement);
      window.removeEventListener("resize", auDefilement);
    };
  }, []);

  return (
    <section className="v3-horiz" id="offres" ref={section} aria-label="Les offres">
      <div className="v3-horiz-sticky">
        <div className="v3-horiz-piste">
          {offres.map((offre, index) => (
            <article className="v3-panneau" key={offre.id}>
              <span className="v3-panneau-fond" aria-hidden="true">
                {offre.nom}
              </span>
              <span className="v3-panneau-num">
                {offre.rang} / {String(offres.length).padStart(2, "0")}
              </span>
              <h3>{offre.nom}</h3>
              <p className="v3-panneau-accroche">{offre.accroche}</p>
              <div className="v3-panneau-pied">
                <p className="v3-panneau-prix">
                  {offre.prixPrefixe && <small>{offre.prixPrefixe}</small>}
                  {offre.prix}
                </p>
                <Link className="v3-lien-discret" href={offre.href}>
                  Voir le détail
                </Link>
              </div>
              {index === 0 && (
                <span className="v3-panneau-num" aria-hidden="true" style={{ position: "absolute", right: "max(var(--pad), calc((100vw - var(--maxw)) / 2))", bottom: "34px", color: "var(--encre-3)" }}>
                  Défilez pour voir les trois
                </span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
