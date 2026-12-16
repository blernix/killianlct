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

/* ---------------------------------------------------------------- scène 01 */
export function Scene01() {
  const [etat, setEtat] = useState("avant");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEtat("actif");
      return;
    }
    const surDefilement = () => {
      if (window.scrollY > 40) {
        setEtat("actif");
        window.removeEventListener("scroll", surDefilement);
      }
    };
    surDefilement();
    window.addEventListener("scroll", surDefilement, { passive: true });
    return () => window.removeEventListener("scroll", surDefilement);
  }, []);

  return (
    <section
      className="v3-scene v6-dessous sc-scene"
      data-etat={etat}
      aria-label="On vous cherche."
    >
      <span className="v3-num" aria-hidden="true">
        01
      </span>
      <div className="v3-scene-in">
        <h2 className="v3-dit sc-titre">
          <Ligne i={0}>On vous cherche.</Ligne>
        </h2>
        <p className="v3-sous sc-sous">
          Votre prochain client tape votre métier, votre ville. En quelques
          secondes, son choix est fait.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ scènes 02 et 03 */
const BEATS = [
  {
    num: "02",
    lignes: [["On ne vous", false], ["trouve pas.", false]],
    filet: false,
    sous: "Rien. Ou une page muette : ni horaires, ni tarifs, ni moyen de vous joindre. Alors il passe au suivant.",
  },
  {
    num: "03",
    lignes: [["Un site", false], ["répond.", true]],
    filet: true,
    sous: "Horaires, tarifs, prestations, rendez-vous : dits une fois, pour tous ceux qui cherchent — fût-ce à l’heure où vous dormez. Et quand cela s’impose : fiche Google, réseaux, réservations, relances — jusqu’à un agent qui répond en votre nom.",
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
              <h2 className="v3-dit sc-titre">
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
