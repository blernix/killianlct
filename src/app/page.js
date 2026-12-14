import Link from "next/link";
import { site, lienContact } from "@/content/site";
import { offres, abonnement } from "@/content/offres";
import { avis } from "@/content/avis";
import { faq } from "@/content/faq";
import { etapes, livrables } from "@/content/etapes";
import { realisations } from "@/content/realisations";
import { Revele } from "@/components/site/Revele";
import { Bouton } from "@/components/site/Bouton";
import { BlocFaq } from "@/components/site/BlocFaq";
import { JsonLd } from "@/components/site/JsonLd";
import { faqPage } from "@/content/donnees-structurees";

export const metadata = {
  title: site.titre,
  description: site.description,
  alternates: { canonical: "/" },
};

// Trois réalisations en avant sur l'accueil : une par offre (outil, boutique,
// vitrine), toutes les trois vérifiées en ligne. Les six restent sur /realisations.
const vedettes = ["terrasigne", "mimosa", "cabinet-merieux"]
  .map((slug) => realisations.find((r) => r.slug === slug))
  .filter(Boolean);

const faits = [
  "6 sites en ligne, 6 métiers",
  "dès 500 €",
  "0 % de commission sur vos ventes",
  "code et domaine à votre nom",
];

export default function Accueil() {
  return (
    <div className="v2">
      {/* FAQPage : reprend mot pour mot les questions affichées plus bas
          (même objet `faq` que le composant BlocFaq). */}
      <JsonLd donnees={faqPage(faq, "/")} />

      {/* ---------------------------------------------------------------- héros */}
      <section className="v2-hero">
        <div className="v2-hero-grid">
          <div className="v2-hero-texte">
            <Revele as="p" className="v2-meta">
              Développeur web indépendant — Guadeloupe
            </Revele>

            <Revele as="h1" delai={80}>
              Des sites qui prennent vos commandes et vos rendez-vous.
            </Revele>

            <Revele as="p" delai={140} className="v2-lead">
              Je conçois et code moi-même des sites pour les artisans, les
              commerçants et les indépendants : vitrine, boutique en ligne,
              prise de rendez-vous. Vous racontez votre métier, je m’occupe du
              reste.
            </Revele>

            <Revele as="p" delai={180} className="v2-nuance">
              Vous n’y connaissez rien en informatique ? C’est normal, c’est mon
              métier. Je vous explique chaque étape simplement, et c’est vous
              qui décidez.
            </Revele>

            <Revele delai={220} className="v2-cta">
              <Bouton href={lienContact("Parler de mon projet")} variante="solid">
                Parler de mon projet
              </Bouton>
              <Bouton href="/realisations" variante="ghost">
                Voir 6 sites en ligne
              </Bouton>
            </Revele>

            <Revele as="p" delai={260} className="v2-wa">
              Ou écrivez-moi sur{" "}
              <a
                href={site.whatsappLien}
                target="_blank"
                rel="noopener"
                data-umami-event="whatsapp-heros"
              >
                WhatsApp
              </a>{" "}
              : pas de formulaire, je réponds moi-même.
            </Revele>
          </div>

          {/* Le bordereau : les trois offres et leurs prix, en clair, dès le
              premier écran. C’est la question n°1 du prospect — elle est
              répondue avant qu’il ait à scroller. */}
          <Revele as="aside" delai={120} className="v2-bordereau" aria-label="Les trois offres et leurs prix">
            <div className="v2-bordereau-head">
              <span>Ce que je construis</span>
              <span>Prix affichés</span>
            </div>
            <ul>
              {offres.map((offre) => (
                <li key={offre.id}>
                  <Link className="v2-ligne" href={offre.href}>
                    <span className="v2-ligne-nom">{offre.nom}</span>
                    <span className="v2-ligne-prix">
                      {offre.prixPrefixe
                        ? `${offre.prixPrefixe} ${offre.prix}`
                        : offre.prix}
                    </span>
                    <span className="v2-ligne-accroche">{offre.court}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="v2-bordereau-pied">
              Hébergement 150 €/an, première année incluse. Le code et le
              domaine restent à vous.
            </p>
          </Revele>
        </div>
      </section>

      <div className="v2-faits">
        <ul>
          {faits.map((fait) => (
            <li key={fait}>{fait}</li>
          ))}
        </ul>
      </div>

      {/* ---------------------------------------------------------- réalisations */}
      <section id="realisations" className="v2-sect">
        <div className="v2-w">
          <Revele className="v2-entete">
            <p className="v2-kicker">Réalisations</p>
            <h2>Six sites en ligne, pas des maquettes.</h2>
            <p className="v2-chapo">
              Chaque adresse s’ouvre : vous voyez ce que le site fait pour son
              propriétaire, pas une capture retouchée. En voici trois — un pour
              chaque offre.
            </p>
          </Revele>

          <div className="v2-sites">
            {vedettes.map((r, i) => (
              <Revele as="article" key={r.slug} delai={i * 70} className="v2-site">
                <a
                  className="v2-fenetre"
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ouvrir le site ${r.nom} dans un nouvel onglet`}
                >
                  <span className="v2-barre" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span className="v2-url">{r.domaine}</span>
                  </span>
                  <img
                    src={r.image}
                    alt={r.alt}
                    width="1280"
                    height="800"
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </a>
                <p className="v2-site-meta">
                  {r.metier} · {r.ville}
                </p>
                <h3>{r.nom}</h3>
                <p className="v2-site-fait">{r.fait}</p>
              </Revele>
            ))}
          </div>

          <p className="v2-suite">
            <Link className="v2-lien" href="/realisations">
              Voir les six sites, un par un
            </Link>
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------------ avis */}
      <section id="avis" className="v2-sect">
        <div className="v2-w">
          <Revele className="v2-entete">
            <p className="v2-kicker">Avis clients</p>
            <h2>Six clients, six métiers.</h2>
          </Revele>
          <div className="v2-avis">
            {avis.map((a, i) => (
              <Revele as="figure" key={a.nom} delai={Math.min(i, 5) * 50} className="v2-avis-item">
                <blockquote>{a.texte}</blockquote>
                <figcaption>
                  <b>{a.nom}</b>
                  {a.contexte}
                </figcaption>
              </Revele>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- offres */}
      <section id="offres" className="v2-sect">
        <div className="v2-w">
          <Revele className="v2-entete">
            <p className="v2-kicker">Offres</p>
            <h2>Trois façons de faire travailler votre site.</h2>
            <p className="v2-chapo">
              Ce sont les prestations de départ. On part de la plus proche de
              votre besoin et on ajuste : chaque site est différent.
            </p>
          </Revele>

          <div className="v2-table">
            {offres.map((offre, i) => (
              <Revele as="article" key={offre.id} delai={i * 60} className="v2-row">
                <span className="v2-row-num" aria-hidden="true">
                  {offre.rang}
                </span>
                <div className="v2-row-titre">
                  <h3>{offre.nom}</h3>
                  <p>{offre.accroche}</p>
                </div>
                <ul>
                  {offre.inclus.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="v2-row-prix">
                  {offre.prixPrefixe && (
                    <span className="v2-prix-prefix">{offre.prixPrefixe}</span>
                  )}
                  <span className="v2-prix">{offre.prix}</span>
                  <Link className="v2-lien" href={offre.href}>
                    Voir le détail
                  </Link>
                </div>
              </Revele>
            ))}
          </div>

          <div className="v2-inclus">
            {livrables.map((item, i) => (
              <Revele as="article" key={item.titre} delai={i * 50}>
                <h3>{item.titre}</h3>
                <p>{item.texte}</p>
              </Revele>
            ))}
          </div>
          <Revele as="p" delai={120} className="v2-abo">
            <b>Hébergement</b>
            <span>
              {abonnement.titre} {abonnement.note}
            </span>
          </Revele>
        </div>
      </section>

      {/* ------------------------------------------------------------ déroulement */}
      <section id="deroulement" className="v2-sect">
        <div className="v2-w">
          <Revele className="v2-entete">
            <p className="v2-kicker">Comment ça se passe</p>
            <h2>Quatre étapes, sans zone d’ombre.</h2>
          </Revele>
          <ol className="v2-steps">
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

      {/* -------------------------------------------------------------- à propos */}
      <section id="apropos" className="v2-sect">
        <div className="v2-w">
          <div className="v2-apropos">
            <div>
              <Revele>
                <p className="v2-kicker">Qui vous répond</p>
                <h2 style={{ fontSize: "var(--titre-2)", lineHeight: 1.02, letterSpacing: "-.035em", maxWidth: "20ch" }}>
                  Une personne, du premier appel à la mise en ligne.
                </h2>
              </Revele>
              <Revele as="p" delai={80} className="body" style={{ marginTop: "18px", color: "var(--encre-2)", maxWidth: "50ch" }}>
                Je m’appelle Killian Lecrut. Je conçois et je code chaque site
                moi-même, depuis la Guadeloupe. Vous n’avez pas d’intermédiaire
                à convaincre : ce que vous demandez, c’est moi qui le fais.
              </Revele>
              <Revele as="p" delai={140} className="v2-suite">
                <Link className="v2-lien" href="/a-propos">
                  En savoir plus sur moi
                </Link>
              </Revele>
            </div>
            <Revele as="aside" delai={100} className="v2-fiche">
              <div className="v2-fiche-tete">
                <img
                  src="/avatars/killian-tete-128.png"
                  alt=""
                  width="56"
                  height="56"
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <b>{site.nom}</b>
                  <span>{site.metier}</span>
                </div>
              </div>
              <dl>
                <dt>Où</dt>
                <dd>{site.lieu}</dd>
                <dt>Écrire</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
                <dt>Appeler</dt>
                <dd>
                  <a href={site.telephoneHref}>{site.telephone}</a>
                </dd>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={site.whatsappLien} target="_blank" rel="noopener noreferrer">
                    {site.whatsappNumero}
                  </a>
                </dd>
              </dl>
            </Revele>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- ti-boutik */}
      <section id="ti-boutik" className="v2-sect">
        <div className="v2-w">
          <Revele className="v2-tib">
            <div>
              <p className="v2-kicker">Mon propre outil</p>
              <h2>Vendre en ligne, sans faire construire un site.</h2>
              <p className="v2-tib-texte">
                Ti-Boutik, c’est mon outil : votre catalogue, vos prix, vos
                créneaux, l’acompte. Le client commande seul, et vous recevez
                sa commande écrite sur WhatsApp, avec sa référence. C’est la
                porte d’entrée si vous n’avez pas le budget d’un site — et si
                un jour vous voulez le vôtre, avec vos règles, on le fait.
              </p>
            </div>
            <div className="v2-tib-side">
              <p className="v2-tib-prix">
                39 €/mois
                <small>sans engagement</small>
              </p>
              <ul>
                <li>Comptoir, rendez-vous ou location : la même page fait les trois.</li>
                <li>0 % de commission sur vos ventes, 0 € pour créer.</li>
                <li>Dix minutes pour la remplir, vous ne payez qu’à la publication.</li>
              </ul>
              <div>
                <Bouton href={site.tiBoutik} variante="ghost">
                  Voir Ti-Boutik
                </Bouton>
              </div>
            </div>
          </Revele>
        </div>
      </section>

      {/* ------------------------------------------------------------------ faq */}
      <section id="faq" className="v2-sect">
        <div className="v2-w">
          <Revele className="v2-entete">
            <p className="v2-kicker">Questions</p>
            <h2>Ce qu’on me demande avant de commencer.</h2>
          </Revele>
          <BlocFaq items={faq} />
        </div>
      </section>

      {/* --------------------------------------------------------------- contact */}
      <section id="contact" className="v2-contact">
        <div className="v2-w">
          <Revele className="v2-contact-panel">
            <p className="v2-kicker">Contact</p>
            <h2>Vous ne savez pas encore ce qu’il vous faut ? C’est normal.</h2>
            <p className="v2-contact-texte">
              Racontez-moi votre activité en deux lignes : ce que vous faites,
              ce qui vous prend du temps, ce que vous voudriez arrêter de faire
              à la main. Je vous réponds ce qui vous servirait, et ce qui ne
              servirait à rien. Un appel de 30 minutes suffit, et il est gratuit.
            </p>
            <div className="v2-cta">
              <Bouton href={lienContact("Parler de mon projet")} variante="solid">
                Parler de mon projet
              </Bouton>
              <Bouton href={site.telephoneHref} variante="ghost">
                Appeler le {site.telephone}
              </Bouton>
            </div>
          </Revele>
        </div>
      </section>
    </div>
  );
}
