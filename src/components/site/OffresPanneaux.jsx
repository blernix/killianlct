"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  VisuelVitrine,
  VisuelBoutique,
  VisuelOutil,
  VisuelAgent,
} from "@/components/site/VisuelsOffre";

const VISUELS = {
  vitrine: VisuelVitrine,
  boutique: VisuelBoutique,
  outil: VisuelOutil,
  agent: VisuelAgent,
};

/* Offres en panneaux à découper — adapté de « Split Panel Image-Synced FAQ »
   (Cue Foundations / 21st.dev) : la colonne de gauche empile les offres comme
   des questions, le panneau de droite change en fondu vers l'offre active.
   Ici l'ouverture n'est pas au clic mais au défilement : la section est une
   piste sticky, chaque offre occupe un écran de course, l'offre pointée
   s'ouvre et les autres se referment. Un clic sur une ligne amène simplement
   à sa portion de course (pas besoin de cliquer pour lire). */
export function OffresPanneaux({ offres }) {
  const section = useRef(null);
  const [actif, setActif] = useState(0);
  const n = offres.length;

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    let prevu = false;

    const maj = () => {
      const r = el.getBoundingClientRect();
      const course = el.offsetHeight - window.innerHeight;
      const p = Math.min(0.9999, Math.max(0, -r.top / (course || 1)));
      const i = Math.min(n - 1, Math.floor(p * n));
      setActif(i);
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
  }, [n]);

  const aller = (i) => {
    const el = section.current;
    if (!el) return;
    const course = el.offsetHeight - window.innerHeight;
    const y =
      el.getBoundingClientRect().top +
      window.scrollY +
      ((i + 0.35) * course) / n;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section
      className="of-sec"
      id="offres"
      ref={section}
      aria-label="Les offres"
      style={{ "--n": n }}
    >
      <div className="of-stick">
        <div className="of-stage">
          <div className="of-left">
            <p className="of-eyebrow">
              <span>Les offres</span>
              <span>
                {String(actif + 1).padStart(2, "0")} /{" "}
                {String(n).padStart(2, "0")}
              </span>
            </p>

            <div className="of-faq">
              {offres.map((offre, i) => (
                <div
                  key={offre.id}
                  className={`of-item${actif === i ? " open" : ""}`}
                >
                  <button
                    className="of-row"
                    type="button"
                    onClick={() => aller(i)}
                    aria-expanded={actif === i}
                  >
                    <span className="of-num">{offre.rang}</span>
                    <span className="of-q">{offre.nom}</span>
                    <span className="of-icon" aria-hidden="true">
                      <span className="of-v"></span>
                      <span className="of-h"></span>
                    </span>
                  </button>
                  <div className="of-body">
                    <span className="of-sp1" aria-hidden="true"></span>
                    <div className="of-wrap">
                      <div className="of-content">
                        <p className="of-prix">
                          {offre.prixPrefixe ? `${offre.prixPrefixe} ` : ""}
                          {offre.prix}
                        </p>
                        <p>{offre.accroche}</p>
                        <ul className="of-inclus">
                          {offre.inclus.slice(0, 3).map((x) => (
                            <li key={x}>{x}</li>
                          ))}
                        </ul>
                        <Link className="of-lien" href={offre.href}>
                          Découvrir {offre.nom.toLowerCase()}
                          <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </div>
                    <span className="of-sp2" aria-hidden="true"></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="of-right" aria-hidden="true">
            {offres.map((offre, i) => {
              const Visuel = VISUELS[offre.id];
              return (
              <div
                key={offre.id}
                className={`of-visu${actif === i ? " active" : ""}`}
              >
                {offre.img ? (
                  <img src={offre.img} alt="" loading="lazy" decoding="async" />
                ) : Visuel ? (
                  <Visuel />
                ) : (
                  <div className="of-ph">
                    <span className="of-ph-num">
                      {offre.rang} / {String(n).padStart(2, "0")}
                    </span>
                    <span className="of-ph-nom">{offre.nom}</span>
                    <span className="of-ph-note">Photo à venir</span>
                  </div>
                )}
              </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
