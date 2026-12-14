"use client";

import { useEffect, useRef } from "react";

/* Mise en avant des sites : chaque site occupe tout l'écran dans une fenêtre
   de navigateur, et son contenu défile à l'intérieur au rythme du scroll de la
   page (le cadre est sticky, l'image glisse vers le haut). Le scroll de la
   page n'est jamais détourné. Sur mobile et en mouvement réduit, le cadre
   s'affiche en haut du site avec un lien pour ouvrir le site en entier. */
export function Vitrines({ sites }) {
  const refs = useRef([]);

  useEffect(() => {
    const surTaille = () => {
      refs.current.forEach((el) => {
        if (!el) return;
        const ecran = el.querySelector(".v3-vitrine-ecran");
        const img = el.querySelector("img");
        if (!ecran || !img) return;
        const l = Number(img.dataset.l);
        const h = Number(img.dataset.h);
        if (!l || !h) return;
        // hauteur rendue de l'image à la largeur de l'écran, moins la fenêtre
        const rendu = ecran.clientWidth * (h / l);
        const course = Math.max(0, rendu - ecran.clientHeight);
        el.style.setProperty("--course", `${Math.round(course)}px`);
      });
    };

    const maj = () => {
      const reduire = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const etroit = window.matchMedia("(max-width: 900px)").matches;
      refs.current.forEach((el) => {
        if (!el) return;
        if (reduire || etroit) {
          el.style.removeProperty("--p");
          return;
        }
        const r = el.getBoundingClientRect();
        const course = el.offsetHeight - window.innerHeight;
        const p = Math.min(1, Math.max(0, -r.top / (course || 1)));
        el.style.setProperty("--p", p.toFixed(4));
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
      surTaille();
      maj();
    };

    surTaille();
    maj();
    window.addEventListener("scroll", auDefilement, { passive: true });
    window.addEventListener("resize", surRedim);
    return () => {
      window.removeEventListener("scroll", auDefilement);
      window.removeEventListener("resize", surRedim);
    };
  }, []);

  return (
    <div className="v3-vitrines">
      {sites.map((r, i) => (
        <article
          className="v3-vitrine"
          key={r.slug}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <div className="v3-vitrine-sticky">
            <div className="v3-vitrine-tete">
              <span className="v3-vitrine-num">
                {String(i + 1).padStart(2, "0")} / {String(sites.length).padStart(2, "0")}
              </span>
              <h3>{r.nom}</h3>
              <span className="v3-vitrine-meta">
                {r.metier} · {r.ville}
              </span>
              <a
                className="v3-vitrine-lien"
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ouvrir {r.domaine}
              </a>
            </div>
            <div className="v3-fenetre v3-fenetre--grande">
              <span className="v3-barre" aria-hidden="true">
                <i />
                <i />
                <i />
                <span className="v3-url">{r.domaine}</span>
              </span>
              <div className="v3-vitrine-ecran">
                <img
                  src={r.plein.src}
                  data-l={r.plein.l}
                  data-h={r.plein.h}
                  alt={r.alt}
                  width={r.plein.l}
                  height={r.plein.h}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
