"use client";

import { useEffect, useRef, useState } from "react";

/* Les trois scènes de l'accueil, en un seul enchaînement.
   - Scene01 : la phrase « On vous cherche. » attend derrière le héros Fracture
     et se révèle au premier défilement (elle reste dans la piste du héros).
   - ScenesSuite : « On ne vous trouve pas. » puis « Un site répond. » dans une
     seule section collante ; le défilement fait passer d'une phrase à l'autre.
   Chaque phrase monte ligne par ligne derrière un masque — pas de mot à mot,
   pas de flou : un seul geste par phrase, celui de la typographie. */

function Ligne({ children, i = 0, fin = false }) {
  return (
    <span className="sc-ligne" style={{ "--i": i }}>
      <span className={`sc-ligne-in${fin ? " sc-fin" : ""}`}>{children}</span>
    </span>
  );
}

/* Les trois scènes de l'accueil, en un seul enchaînement : une seule section
   collante, trois écrans de course. Le défilement fait passer d'une phrase à
   l'autre. Chaque phrase monte ligne par ligne derrière un masque — pas de mot
   à mot, pas de flou : un seul geste par phrase, celui de la typographie. */

/* ------------------------------------------------------ scènes 02 et 03 */
const BEATS = [
  {
    num: "01",
    lignes: [["On vous cherche.", false]],
    filet: false,
    sous: "Votre prochain client tape votre métier et votre ville dans Google. Son choix se joue en quelques secondes.",
  },
  {
    num: "02",
    lignes: [["On ne vous", false], ["trouve pas.", false]],
    filet: false,
    sous: "Rien, ou une adresse que vous n’avez pas mise à jour : pas d’horaires, pas de tarifs, aucun moyen de vous écrire. Il passe au suivant.",
  },
  {
    num: "03",
    lignes: [["Un site", false], ["répond.", true]],
    filet: true,
    sous: "Horaires, tarifs, prestations, rendez-vous : écrits une fois, valables à toute heure. Et si le besoin s’en fait sentir : fiche Google, réseaux, réservations, relances, jusqu’à un agent IA qui répond en votre nom.",
  },
];

export function ScenesSuite() {
  const section = useRef(null);
  const [actif, setActif] = useState(0);
  const [vu, setVu] = useState(false);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVu(true);
      return;
    }
    let prevu = false;

    const maj = () => {
      const r = el.getBoundingClientRect();
      const course = el.offsetHeight - window.innerHeight;
      const p = Math.min(0.9999, Math.max(0, -r.top / (course || 1)));
      setActif(Math.min(BEATS.length - 1, Math.floor(p * BEATS.length)));
      setVu(r.top < window.innerHeight * 0.65 && r.bottom > 0);
    };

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

  const etat = (i) =>
    !vu ? "avant" : i === actif ? "actif" : i < actif ? "apres" : "avant";

  return (
    <section className="sc-suite" ref={section} aria-label="Ce qui sépare un client de vous">
      <div className="sc-sticky">
        {BEATS.map((b, i) => (
          <div className="sc-beat" key={b.num} data-etat={etat(i)}>
            <span className="v3-num" aria-hidden="true">
              {b.num}
            </span>
            <div className="v3-scene-in">
              <h2 className="v3-dit sc-titre" data-fig>
                {b.lignes.map(([texte, fin], j) => (
                  <Ligne key={j} i={j} fin={fin}>
                    {texte}
                  </Ligne>
                ))}
              </h2>
              {b.filet && <span className="sc-filet" aria-hidden="true" />}
              <p className="v3-sous sc-sous">{b.sous}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
