"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* Mise en avant des projets — compacte, sur le modèle de « Picture Rail
   Gallery » (21st.dev) : une photo/projet qu'on peut ouvrir pour regarder
   de plus près. Trois cartes côte à côte ; un clic ouvre une fiche plein
   écran (dialogue accessible) : nom, métier · ville, ce que le site fait,
   ce qu'il y a dedans, et le site entier qui défile dans le cadre. */
export function Projets({ sites }) {
  const [actif, setActif] = useState(null);
  const dernierFocus = useRef(null);
  const panneau = useRef(null);

  const fermer = useCallback(() => setActif(null), []);

  useEffect(() => {
    if (actif === null) return;
    const surTouche = (e) => {
      if (e.key === "Escape") fermer();
    };
    document.addEventListener("keydown", surTouche);
    const avant = {
      body: document.body.style.overflow,
      html: document.documentElement.style.overflow,
    };
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    panneau.current?.focus();
    return () => {
      document.removeEventListener("keydown", surTouche);
      document.body.style.overflow = avant.body;
      document.documentElement.style.overflow = avant.html;
      dernierFocus.current?.focus?.();
    };
  }, [actif, fermer]);

  const r = actif !== null ? sites[actif] : null;

  return (
    <>
      <div className="v7-projets">
        {sites.map((site, i) => (
          <button
            type="button"
            className="v7-projet"
            key={site.slug}
            aria-haspopup="dialog"
            onClick={(e) => {
              dernierFocus.current = e.currentTarget;
              setActif(i);
            }}
          >
            <span className="v7-fenetre">
              <span className="v7-barre" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>{site.domaine}</span>
              </span>
              <img
                src={site.image}
                alt={site.alt}
                width="1280"
                height="800"
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
              />
            </span>
            <span className="v7-projet-pied">
              <span className="v7-projet-nom">{site.nom}</span>
              <span className="v7-projet-meta">
                {site.metier} · {site.ville}
              </span>
              <span className="v7-projet-plus">Voir le projet</span>
            </span>
          </button>
        ))}
      </div>

      {r && (
        <div
          className="v7-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="v7-modal-titre"
          onClick={fermer}
        >
          <div
            className="v7-modal-panneau"
            ref={panneau}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="v7-modal-x"
              onClick={fermer}
              aria-label="Fermer"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <div className="v7-modal-gauche">
              <div className="v7-modal-cadre">
                <span className="v7-barre" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span>{r.domaine}</span>
                </span>
                <div className="v7-modal-ecran">
                  <img
                    src={r.plein ? r.plein.src : r.image}
                    alt={r.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>

            <div className="v7-modal-droite">
              <p className="v7-modal-kicker">
                {r.numero} — {r.metier} · {r.ville}
              </p>
              <h3 id="v7-modal-titre" className="v7-modal-titre">
                {r.nom}
              </h3>
              <p className="v7-modal-fait">{r.fait}</p>
              <ul className="v7-modal-quoi">
                {r.quoi.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
              <a
                className="v7-modal-lien"
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ouvrir {r.domaine}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
