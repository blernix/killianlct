"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CarteRealisation } from "./CarteRealisation";
import { Revele } from "./Revele";

// Rail horizontal des réalisations (accueil).
// - molette : défile d'une carte, sans jamais piéger la page aux extrémités ;
// - flèches et touches gauche/droite : même déplacement ;
// - sur mobile, les cartes s'empilent (CSS) et les flèches disparaissent.
export function RailRealisations({ realisations }) {
  const rail = useRef(null);
  const [indice, setIndice] = useState(0);
  const [indiceVu, setIndiceVu] = useState(false);
  const animation = useRef(null);

  const centrerSur = useCallback((index) => {
    const piste = rail.current;
    if (!piste) return;
    const cartes = Array.from(piste.children);
    const carte = cartes[index];
    if (!carte) return;
    const rectPiste = piste.getBoundingClientRect();
    const rectCarte = carte.getBoundingClientRect();
    const cible =
      piste.scrollLeft +
      (rectCarte.left - rectPiste.left) -
      (piste.clientWidth - rectCarte.width) / 2;

    const reduire = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduire) {
      piste.scrollLeft = cible;
      return;
    }

    cancelAnimationFrame(animation.current);
    const depart = piste.scrollLeft;
    const distance = cible - depart;
    const duree = Math.min(520, 240 + Math.abs(distance) * 0.22);
    const t0 = performance.now();
    piste.style.scrollSnapType = "none";

    const image = (temps) => {
      const k = Math.min(1, (temps - t0) / duree);
      piste.scrollLeft = depart + distance * (1 - Math.pow(1 - k, 3));
      if (k < 1) {
        animation.current = requestAnimationFrame(image);
      } else {
        piste.style.scrollSnapType = "";
      }
    };
    animation.current = requestAnimationFrame(image);
  }, []);

  const aller = useCallback(
    (sens) => {
      const piste = rail.current;
      if (!piste) return;
      const total = piste.children.length;
      const suivant = Math.max(0, Math.min(total - 1, indice + sens));
      setIndice(suivant);
      setIndiceVu(true);
      centrerSur(suivant);
    },
    [indice, centrerSur]
  );

  useEffect(() => {
    const piste = rail.current;
    if (!piste) return;

    const large = window.matchMedia("(min-width: 701px)");
    let dernier = 0;
    let occupe = false;

    const surMolette = (evenement) => {
      if (!large.matches) return;
      if (Math.abs(evenement.deltaY) <= Math.abs(evenement.deltaX)) return;
      const max = piste.scrollWidth - piste.clientWidth;
      if (max <= 4) return;
      if (
        (piste.scrollLeft <= 1 && evenement.deltaY < 0) ||
        (piste.scrollLeft >= max - 1 && evenement.deltaY > 0)
      ) {
        return; // aux deux bouts, la page reprend la main
      }
      evenement.preventDefault();
      const maintenant = Date.now();
      if (occupe || maintenant - dernier < 340) return;
      dernier = maintenant;
      occupe = true;
      aller(evenement.deltaY > 0 ? 1 : -1);
      setTimeout(() => {
        occupe = false;
      }, 420);
    };

    const surTouche = (evenement) => {
      if (evenement.key === "ArrowRight") {
        evenement.preventDefault();
        aller(1);
      }
      if (evenement.key === "ArrowLeft") {
        evenement.preventDefault();
        aller(-1);
      }
    };

    piste.addEventListener("wheel", surMolette, { passive: false });
    piste.addEventListener("keydown", surTouche);
    return () => {
      piste.removeEventListener("wheel", surMolette);
      piste.removeEventListener("keydown", surTouche);
      cancelAnimationFrame(animation.current);
    };
  }, [aller]);

  return (
    <section className="sect" id="realisations">
      <div className="wrap">
        <div className="real-head">
          <Revele className="head">
            <p className="label">Réalisations</p>
            <h2>
              Six sites qui travaillent{" "}
              <span className="serif">pour leurs patrons.</span>
            </h2>
            <p>
              Pas de maquettes : des sites en ligne, avec de vrais rendez-vous et
              de vraies commandes.
            </p>
          </Revele>
          <Revele className="rail-tools" delai={60}>
            <span className={`hint ${indiceVu ? "gone" : ""}`}>
              Molette ou glisser
            </span>
            <div className="arrows">
              <button
                className="arrow"
                type="button"
                aria-label="Réalisation précédente"
                onClick={() => aller(-1)}
              >
                ←
              </button>
              <button
                className="arrow"
                type="button"
                aria-label="Réalisation suivante"
                onClick={() => aller(1)}
              >
                →
              </button>
            </div>
          </Revele>
        </div>
      </div>

      <ul
        className="rail"
        ref={rail}
        tabIndex={0}
        aria-label="Réalisations, défilement horizontal"
      >
        {realisations.map((realisation) => (
          <CarteRealisation key={realisation.slug} realisation={realisation} />
        ))}
      </ul>
    </section>
  );
}
