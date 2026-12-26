import Link from "next/link";
import { site, lienContact } from "@/content/site";
import { offres } from "@/content/offres";
import { avis } from "@/content/avis";
import { etapes } from "@/content/etapes";
import { realisations } from "@/content/realisations";
import { Revele } from "@/components/site/Revele";
import { Bouton } from "@/components/site/Bouton";
import { OffresPanneaux } from "@/components/site/OffresPanneaux";
import { Projets } from "@/components/site/Projets";
import { PhraseRemplie } from "@/components/site/PhraseRemplie";
import { ScenesSuite } from "@/components/site/Scenes";
import { Hero } from "@/components/site/Hero";
import { LogosMarquee } from "@/components/site/LogosMarquee";
import { SwarmPage } from "@/components/site/SwarmPage";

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

// Une seule citation sur l'accueil — les autres restent sur les pages concernées.
const citation = avis[0];

export default function Accueil() {
  return (
    <div className="v3">
      <div className="v3-orbites" aria-hidden="true">
        <svg
          viewBox="0 0 1440 3400"
          preserveAspectRatio="xMidYMin slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <ellipse cx="720" cy="640" rx="1180" ry="500" />
          <ellipse cx="720" cy="640" rx="900" ry="360" className="pointille" />
          <ellipse cx="720" cy="1700" rx="1360" ry="560" />
          <ellipse cx="720" cy="2700" rx="1050" ry="420" className="pointille" />
        </svg>
      </div>
      {/* ------------------------------------------------------------- héros */}
      <SwarmPage />
      <Hero
        eyebrow="Killian Lecrut — développeur web · Guadeloupe"
        lignes={[
          { texte: "Des sites web" },
          { texte: "qui se trouvent.", fin: true },
        ]}
        sousTitre="Pour que vos clients vous trouvent, réservent ou commandent. Site vitrine à partir de 500 €, boutique à partir de 800 €, outil sur devis. Chaque site est écrit et codé par moi, pour les artisans, les commerçants et les indépendants."
        primaire={{
          label: "Parler de mon projet",
          href: lienContact("Parler de mon projet"),
        }}
        secondaire={{ label: "Voir quelques réalisations", href: "/realisations" }}
        indice="Défiler"
      />

      {/* ------------------------------------------------- les trois scènes */}
      <ScenesSuite />

      {/* ---------------------------------------------------- le reste */}
      <section className="v3-bascule">
        <div className="v3-w">
          <Revele>
            <p className="v3-kicker">Et après le site</p>
            <h2 className="v3-dit">
              Après le site, il y a le{" "}
              <span className="fig-mot sc-fin" data-fig>
                reste.
              </span>
            </h2>
            <p className="v3-sous">
              Si ça vaut le coup, je branche aussi la fiche Google, les
              réservations en ligne, les relances de rendez-vous ou un agent IA
              qui répond à votre place. On le voit dès le premier appel : je
              vous dis ce qui est utile, et ce qui peut attendre.
            </p>
          </Revele>
          <Revele delai={140} className="v8-bloc">
            <p className="v3-kicker">Ce que je peux brancher à votre site</p>
            <LogosMarquee />
          </Revele>
        </div>
      </section>

      {/* --------------------------------------------- offres à l'horizontale */}
      {/* -------------------------------------------------- bandeau mouvant */}
      <div className="v3-marquee" aria-hidden="true">
        <div className="v3-marquee-piste">
          {[0, 1].map((n) => (
            <span key={n}>
              Site vitrine <i>·</i> Boutique en ligne <i>·</i> Prise de
              rendez-vous <i>·</i> Outil sur mesure <i>·</i> Automatisation{" "}
              <i>·</i> Agent IA <i>·</i>&nbsp;
            </span>
          ))}
        </div>
      </div>


      <OffresPanneaux offres={offres} />

      {/* --------------------------------------------------- preuve (feuille) */}
      <section className="v3-preuve" id="realisations">
        <div className="v3-w">
          <Revele>
            <p className="v3-kicker v3-kicker--sombre">Réalisations</p>
            <h2 className="v3-dit v3-dit--sombre">
              Quelques créations, déjà{" "}
              <span className="fig-mot sc-fin" data-fig>
                en ligne.
              </span>
            </h2>
            <p className="v3-sous v3-sous--sombre">
              Cliquez sur une création pour voir sa fiche : ce qu’elle fait, ce
              qu’il y a dedans, et un aperçu en image. Le site lui-même s’ouvre
              par le lien, sur son adresse.
            </p>
          </Revele>

          <Projets sites={vitrines} />

          <Revele as="figure" delai={80} className="v3-citation">
            <blockquote>« {citation.texte} »</blockquote>
            <figcaption>
              {citation.nom} — {citation.contexte}
            </figcaption>
          </Revele>

          <Revele delai={120} className="v9-avis">
            {avis.slice(1, 4).map((a) => (
              <blockquote className="v9-avis-item" key={a.nom}>
                <p>« {a.texte} »</p>
                <footer>
                  <b>{a.nom}</b> — {a.contexte}
                </footer>
              </blockquote>
            ))}
          </Revele>

          <p className="v3-suite">
            <Link className="v3-lien-discret v3-lien-discret--sombre" href="/realisations">
              Voir les réalisations
            </Link>
          </p>
        </div>
      </section>

      {/* ----------------------------------------------------------- méthode */}
      <section className="v3-scene" id="deroulement">
        <span className="v3-num" aria-hidden="true">
          04
        </span>
        <div className="v3-scene-in">
          <Revele as="h2" className="v3-dit">
            Comment ça se passe.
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
      <section className="v3-scene v3-scene--humain">
        <span className="v3-num" aria-hidden="true">
          05
        </span>
        <div className="v3-scene-in">
          <PhraseRemplie
            as="h2"
            className="v3-dit"
            lignes={["Vous parlez à", "la même personne."]}
          />
          <Revele as="figure" className="v9-portrait">
            <img
              src="/avatars/killian-buste-420.webp"
              srcSet="/avatars/killian-buste-420.webp 420w, /avatars/killian-buste-647.webp 647w"
              sizes="(max-width: 760px) 60vw, 200px"
              alt="Killian Lecrut, développeur web indépendant."
              width="647"
              height="479"
              loading="lazy"
              decoding="async"
            />
          </Revele>
          <Revele as="p" delai={130} className="v3-sous">
            Killian Lecrut, développeur web indépendant en Guadeloupe. Vous me
            confiez votre site : je l’écris, je le code, je le mets en ligne.
            Et quand ça sert votre activité, je m’occupe aussi de
            l’automatisation et de l’agent IA qui vont avec.
          </Revele>
          <Revele delai={190} className="v3-humain-liens">
            <Link className="v3-lien-discret" href="/a-propos">
              Faire connaissance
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
              Pas tout de suite un site ?{" "}
              <span className="fig-mot sc-fin" data-fig>
                Ti-Boutik.
              </span>
            </h2>
            <Revele as="p" delai={110} className="v3-sous">
              Votre boutique en ligne montée en dix minutes : votre catalogue,
              et les commandes qui arrivent sur WhatsApp.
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

      {/* ---------------------------------------------------------- contact */}
      <section className="v3-contact" id="contact">
        <div className="v3-w">
          <Revele as="h2" className="v3-dit v3-dit--contact">
            Parlons de votre{" "}
            <span className="fig-mot sc-fin" data-fig>
              projet.
            </span>
          </Revele>
          <Revele as="p" delai={110} className="v3-sous">
            Racontez-moi votre activité en deux lignes. Je vous dis ce qui vous
            serait utile, et ce qui peut attendre. Un appel de trente minutes
            sans engagement, ou un message : c’est moi qui réponds.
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
