import Link from "next/link";
import { site, lienContact } from "@/content/site";
import { offres } from "@/content/offres";
import { avis } from "@/content/avis";
import { etapes } from "@/content/etapes";
import { realisations } from "@/content/realisations";
import { Revele } from "@/components/site/Revele";
import { Bouton } from "@/components/site/Bouton";
import { OffresHorizontales } from "@/components/site/OffresHorizontales";
import { Vitrines } from "@/components/site/Vitrines";
import { PhraseRemplie } from "@/components/site/PhraseRemplie";
import { Portail } from "@/components/site/Portail";
import { Fracture } from "@/components/site/Fracture";

export const metadata = {
  title: site.titre,
  description: site.description,
  alternates: { canonical: "/" },
};

// Trois réalisations en avant : une par offre (outil, boutique, vitrine).
const vedettes = ["terrasigne", "mimosa", "cabinet-merieux"]
  .map((slug) => realisations.find((r) => r.slug === slug))
  .filter(Boolean);

// Captures pleine page (1280 px de large), prises le 14/12 sur les sites en ligne.
const pleines = {
  terrasigne: { src: "/shots/full/terrasigne.webp", l: 1280, h: 5251 },
  mimosa: { src: "/shots/full/mimosa.webp", l: 1280, h: 9428 },
  "cabinet-merieux": { src: "/shots/full/merieux.webp", l: 1280, h: 2675 },
};
const vitrines = vedettes.map((r) => ({ ...r, plein: pleines[r.slug] }));

// Une seule citation sur l'accueil — les six restent sur les pages concernées.
const citation = avis[0];

export default function Accueil() {
  return (
    <div className="v3">
      {/* ------------------------------------------------------------- héros */}
      <section className="v3-hero">
        <div className="v3-hero-in">
          <Revele as="p" className="v3-meta">
            Killian Lecrut — développeur web · Guadeloupe
          </Revele>

          <Revele as="h1" delai={90}>
            Des sites qui travaillent.
          </Revele>

          <Revele as="p" delai={170} className="v3-hero-sous">
            Vitrine, boutique en ligne, prise de rendez-vous. Je conçois et code
            chaque site moi-même, pour les artisans, les commerçants et les
            indépendants.
          </Revele>

          <Revele delai={240} className="v3-hero-cta">
            <Bouton href={lienContact("Parler de mon projet")} variante="solid">
              Parler de mon projet
            </Bouton>
            <Link className="v3-lien-discret" href="/realisations">
              Voir 6 sites en ligne
            </Link>
          </Revele>
        </div>
        <span className="v3-indice" aria-hidden="true">
          Défiler
        </span>
      </section>

      {/* -------------------------------------------------- bandeau mouvant */}
      <div className="v3-marquee" aria-hidden="true">
        <div className="v3-marquee-piste">
          {[0, 1].map((n) => (
            <span key={n}>
              Site vitrine <i>·</i> Boutique en ligne <i>·</i> Prise de
              rendez-vous <i>·</i> Outil sur mesure <i>·</i>&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* -------------------------------------------------------- fracture */}
      <Fracture>
        <p className="v5-poster-haut">
          <span>Killian Lecrut</span>
          <span>Développeur web · Guadeloupe</span>
        </p>
        <p className="v5-poster-titre">
          <span>Un site</span>
          <span>ne décore pas.</span>
          <span>
            <em>Il travaille.</em>
          </span>
        </p>
        <p className="v5-poster-bas">
          <span>Site vitrine</span>
          <span>Boutique en ligne</span>
          <span>Outil sur mesure</span>
        </p>
        <span className="v5-poster-disque" />
      </Fracture>

      {/* ----------------------------------------------------------- scène 01 */}
      <section className="v3-scene">
        <span className="v3-num" aria-hidden="true">
          01
        </span>
        <div className="v3-scene-in">
          <Revele as="h2" className="v3-dit">
            On vous cherche.
          </Revele>
          <Revele as="p" delai={130} className="v3-sous">
            Votre prochain client tape votre métier et votre ville.
          </Revele>
        </div>
      </section>

      {/* ----------------------------------------------------------- scène 02 */}
      <section className="v3-scene">
        <span className="v3-num" aria-hidden="true">
          02
        </span>
        <div className="v3-scene-in">
          <Revele as="h2" className="v3-dit">
            On ne vous trouve pas.
          </Revele>
          <Revele as="p" delai={130} className="v3-sous">
            Rien, ou une page qui ne dit ni vos horaires, ni vos tarifs, ni
            comment vous joindre.
          </Revele>
        </div>
      </section>

      {/* ----------------------------------------------------------- scène 03 */}
      <section className="v3-scene">
        <span className="v3-num" aria-hidden="true">
          03
        </span>
        <div className="v3-scene-in">
          <Revele as="h2" className="v3-dit v3-dit--ambre">
            Un site répond.
          </Revele>
          <Revele as="p" delai={130} className="v3-sous">
            Horaires, tarifs, prestations, rendez-vous : dit une fois, pour
            tous ceux qui cherchent — même quand vous dormez.
          </Revele>
        </div>
      </section>

      {/* --------------------------------------------- offres à l'horizontale */}
      <OffresHorizontales offres={offres} />

      {/* --------------------------------------------------- preuve (feuille) */}
      <section className="v3-preuve" id="realisations">
        <div className="v3-w">
          <Revele>
            <p className="v3-kicker v3-kicker--sombre">Réalisations</p>
            <h2 className="v3-dit v3-dit--sombre">Six sites sont déjà en ligne.</h2>
            <p className="v3-sous v3-sous--sombre">
              Trois d’entre eux, en entier : le site défile dans son cadre à
              mesure que vous descendez.
            </p>
          </Revele>

          <Vitrines sites={vitrines} />

          <Revele as="figure" delai={80} className="v3-citation">
            <blockquote>« {citation.texte} »</blockquote>
            <figcaption>
              {citation.nom} — {citation.contexte}
            </figcaption>
          </Revele>

          <p className="v3-suite">
            <Link className="v3-lien-discret v3-lien-discret--sombre" href="/realisations">
              Voir les six sites, un par un
            </Link>
          </p>
        </div>
      </section>

      {/* ----------------------------------------------------------- méthode */}
      <section className="v3-scene">
        <span className="v3-num" aria-hidden="true">
          04
        </span>
        <div className="v3-scene-in">
          <Revele as="h2" className="v3-dit">
            Vous parlez. Je code.
          </Revele>
          <ol className="v3-methode">
            {etapes.map((etape, i) => (
              <Revele as="li" key={etape.numero} delai={i * 60}>
                <span className="n">{etape.numero}</span>
                <h3>{etape.titre}</h3>
                <p>{etape.texte}</p>
              </Revele>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------------------ humain */}
      <section className="v3-scene">
        <span className="v3-num" aria-hidden="true">
          05
        </span>
        <div className="v3-scene-in">
          <PhraseRemplie
            as="h2"
            className="v3-dit"
            lignes={["Une personne,", "pas une agence."]}
          />
          <Revele as="p" delai={130} className="v3-sous">
            Killian Lecrut, développeur web indépendant en Guadeloupe. Un appel,
            un devis, un site en ligne — et c’est moi qui code chaque ligne.
          </Revele>
          <Revele delai={190} className="v3-humain-liens">
            <Link className="v3-lien-discret" href="/a-propos">
              En savoir plus sur moi
            </Link>
            <a className="v3-lien-discret" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </Revele>
        </div>
      </section>

      {/* --------------------------------------------------------- ti-boutik */}
      <section className="v3-tib">
        <div className="v3-w v3-tib-in">
          <Revele>
            <p className="v3-kicker">Mon propre outil</p>
            <h2 className="v3-tib-titre">
              Pas tout de suite un site ? <span>Ti-Boutik.</span>
            </h2>
            <Revele as="p" delai={110} className="v3-sous">
              Une boutique en ligne en dix minutes, votre catalogue et vos
              commandes écrites sur WhatsApp.
            </Revele>
            <p className="v3-suite">
              <Link className="v3-lien-discret" href="/ti-boutik">
                Voir Ti-Boutik
              </Link>
            </p>
          </Revele>
          <Revele as="p" delai={140} className="v3-tib-prix">
            39 €<span>par mois · sans engagement</span>
          </Revele>
        </div>
      </section>

      {/* ---------------------------------------------------------- portail */}
      <Portail mot="BONJOUR" photo="/portail.webp">
        Parlons de votre projet.
      </Portail>

      {/* ---------------------------------------------------------- contact */}
      <section className="v3-contact" id="contact">
        <div className="v3-w">
          <Revele as="h2" className="v3-dit v3-dit--contact">
            Parlons de votre projet.
          </Revele>
          <Revele as="p" delai={110} className="v3-sous">
            Racontez-moi votre activité en deux lignes. Je vous réponds ce qui
            vous servirait — et ce qui ne servirait à rien.
          </Revele>
          <Revele delai={170} className="v3-hero-cta">
            <Bouton href={lienContact("Parler de mon projet")} variante="solid">
              Parler de mon projet
            </Bouton>
            <a className="v3-tel" href={site.telephoneHref}>
              {site.telephone}
            </a>
          </Revele>
          <Revele as="p" delai={220} className="v3-contact-liens">
            <a href={site.whatsappLien} target="_blank" rel="noopener">
              WhatsApp {site.whatsappNumero}
            </a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <span>Guadeloupe · à distance partout en France</span>
          </Revele>
        </div>
      </section>
    </div>
  );
}
