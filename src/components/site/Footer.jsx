"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { site, lienContact } from "@/content/site";

/* Pied de page — repris du composant 21st.dev « Animated Wave Footer »
   (Arihant Jain, MIT). Mêmes vagues SVG (mêmes tracés), même animation
   (translation -50 % en 15 s linéaire), mêmes proportions 1800 × 500,
   passées dans la palette Nuit ; en double pour une boucle sans couture.
   La colonne « newsletter » devient un appel à parler du projet : il n'y a
   pas de lettre d'information sur ce site. */
// Trois états de la même courbe (mêmes commandes, mêmes points d'accroche) :
// le tracé passe de l'un à l'autre en douceur → la vague monte et descend
// comme une houle, sans défiler de gauche à droite.
const A =
  "M0 250C200 150 400 50 600 100C800 150 1000 350 1200 300C1400 250 1600 150 1800 250V500H0V250Z";
const B =
  "M0 250C200 190 400 80 600 130C800 180 1000 320 1200 270C1400 230 1600 190 1800 250V500H0V250Z";
const C =
  "M0 250C200 120 400 40 600 90C800 140 1000 370 1200 320C1400 270 1600 120 1800 250V500H0V250Z";

function Vagues({ anime }) {
  return (
    <div className="v6-foot-vagues" aria-hidden="true">
      <svg
        className="v6-foot-vague"
        viewBox="0 0 1800 500"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d={A} fill="currentColor" className="v6-vague-1">
          {anime && (
            <animate
              attributeName="d"
              dur="12s"
              begin="-2s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;0.5;1"
              keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
              values={`${A};${B};${A}`}
            />
          )}
        </path>
        <path d={C} fill="currentColor" className="v6-vague-2">
          {anime && (
            <animate
              attributeName="d"
              dur="8s"
              begin="-1s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;0.5;1"
              keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
              values={`${C};${A};${C}`}
            />
          )}
        </path>
      </svg>
    </div>
  );
}

export function Footer() {
  const [anime, setAnime] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const maj = () => setAnime(!mq.matches);
    maj();
    mq.addEventListener("change", maj);
    return () => mq.removeEventListener("change", maj);
  }, []);

  return (
    <footer className="v6-foot" data-masque-flottant="pied">
      <Vagues anime={anime} />
      <div className="v6-foot-in">
        <div className="v6-foot-colonnes">
          <div className="v6-foot-col">
            <h2>Restons en contact</h2>
            <p className="v6-foot-texte">
              Une idée, un projet ou une question ? Écrivez-moi : c’est moi qui
              réponds.
            </p>
            <Link className="v6-foot-btn" href={lienContact("Pied de page")}>
              Parler de mon projet
            </Link>
          </div>

          <div className="v6-foot-col">
            <h3>Liens rapides</h3>
            <nav className="v6-foot-liens" aria-label="Liens rapides">
              <Link href="/#offres">Offres</Link>
              <Link href="/realisations">Réalisations</Link>
              <Link href="/a-propos">À propos</Link>
              <Link href="/blog">Journal</Link>
              <Link href="/ti-boutik">Ti-Boutik</Link>
              <Link href="/app-gestion">Espace de gestion</Link>
              <Link href="/hebergement">Hébergement</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>

          <div className="v6-foot-col">
            <h3>Contact</h3>
            <address className="v6-foot-adresse">
              <p>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
              <p>
                <a href={site.telephoneHref}>{site.telephone}</a>
              </p>
              <p>
                <a
                  href={site.whatsappLien}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp — {site.whatsappNumero}
                </a>
              </p>
              <p>{site.lieu}</p>
            </address>
          </div>

          <div className="v6-foot-col">
            <h3>Suivre</h3>
            <div className="v6-foot-sociaux">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href={site.malt}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Malt"
              >
                <span aria-hidden="true">M</span>
              </a>
            </div>
          </div>
        </div>

        <div className="v6-foot-bas">
          <span>
            © {new Date().getFullYear()} {site.nom}
          </span>
          <nav className="v6-foot-legales" aria-label="Informations légales">
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/confidentialite">Confidentialité</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
