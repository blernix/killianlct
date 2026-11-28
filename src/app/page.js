import Link from "next/link";
import { site, lienContact } from "@/content/site";
import { offres, abonnement } from "@/content/offres";
import { realisations } from "@/content/realisations";
import { avis } from "@/content/avis";
import { faq } from "@/content/faq";
import { etapes, livrables } from "@/content/etapes";
import { Section } from "@/components/site/Section";
import { Revele } from "@/components/site/Revele";
import { Bouton, Coche, FlecheExterne } from "@/components/site/Bouton";
import { PanneauOffre, BlocAbonnement, LienDiscret } from "@/components/site/PanneauOffre";
import { GrilleAvis } from "@/components/site/CarteAvis";
import { BlocFaq, Deroulement } from "@/components/site/BlocFaq";
import { RailRealisations } from "@/components/site/RailRealisations";
import { JsonLd } from "@/components/site/JsonLd";
import { faqPage } from "@/content/donnees-structurees";

export const metadata = {
  title: site.titre,
  description: site.description,
  alternates: { canonical: "/" },
};

export default function Accueil() {
  return (
    <>
      {/* FAQPage : reprend mot pour mot les questions affichées plus bas
          (même objet `faq` que le composant BlocFaq). */}
      <JsonLd donnees={faqPage(faq, "/")} />
      {/* ---------------------------------------------------------------- héros */}
      <section className="hero">
        <div className="hero-in">
          <Revele as="p" className="label">
            Développeur web indépendant · Guadeloupe
          </Revele>

          <Revele as="p" delai={60} className="wordmark">
            {site.nom}
            <svg
              className="souligne filtre-crayon"
              viewBox="0 0 600 18"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M6 12C90 4 210 3 300 8s210 7 294 1" />
            </svg>
          </Revele>

          <Revele as="h1" delai={120}>
            Je fais des sites qui prennent vos{" "}
            <span className="serif">rendez-vous</span> et vos{" "}
            <span className="serif">
              commandes.
              <svg
                className="cercle filtre-crayon"
                viewBox="0 0 300 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <ellipse cx="150" cy="50" rx="145" ry="43" />
              </svg>
            </span>
          </Revele>

          <Revele as="p" delai={180} className="lead">
            Sites vitrines, réservation en ligne et boutiques pour les
            indépendants et les petites structures. Vous parlez directement à
            celui qui code.
          </Revele>

          <Revele delai={240} className="hero-cta">
            <Bouton href="/realisations" variante="solid">
              Voir mes réalisations
            </Bouton>
            <Bouton href={lienContact("Discuter de mon projet")} variante="ghost">
              Discuter de mon projet
            </Bouton>
          </Revele>

          <Revele as="p" delai={270} className="hero-wa">
            Ou directement sur{" "}
            <a
              href={site.whatsappLien}
              target="_blank"
              rel="noopener"
              data-umami-event="whatsapp-heros"
            >
              WhatsApp
            </a>
          </Revele>

          <Revele as="ul" delai={300} className="proofs">
            <li>6 sites en ligne</li>
            <li>Devis clair avant de commencer</li>
            <li>À partir de 500 €</li>
          </Revele>
        </div>
      </section>

      {/* --------------------------------------------------------- réalisations */}
      <RailRealisations realisations={realisations} />
      <div className="wrap" style={{ marginTop: "-28px", paddingBottom: "8px" }}>
        <Revele>
          <LienDiscret href="/realisations">
            Voir les six projets en détail
          </LienDiscret>
        </Revele>
      </div>

      {/* -------------------------------------------------------------- offres */}
      <Section
        id="offres"
        label="Offres"
        titre={<>Combien coûte un site&nbsp;?</>}
        chapo="Dès 500 € pour une vitrine, dès 800 € pour une boutique, et sur devis pour la prise de rendez-vous. Un devis précise le périmètre, le délai et le prix avant de commencer."
      >
        <div className="offers">
          {offres.map((offre, index) => (
            <PanneauOffre key={offre.id} offre={offre} delai={index * 60} />
          ))}
        </div>
        <BlocAbonnement abonnement={abonnement} delai={180} />
      </Section>

      {/* --------------------------------------------------- ce que vous recevez */}
      <Section
        id="livrables"
        label="Ce que vous recevez"
        titre={
          <>
            Un site livré,{" "}
            <span className="serif">pas un dossier en attente.</span>
          </>
        }
        chapo="Ce qui est compris dans le prix, noir sur blanc. Le reste, c’est ce dont vous n’avez pas besoin."
      >
        <div className="gives">
          {livrables.map((item, index) => (
            <Revele as="article" key={item.titre} delai={index * 60} className="give">
              <Coche />
              <div>
                <h3>{item.titre}</h3>
                <p>{item.texte}</p>
              </div>
            </Revele>
          ))}
        </div>
      </Section>

      {/* ------------------------------------------------------------ à propos */}
      <Section id="apropos" entete={false}>
        <div className="about">
          <Revele className="card-visite">
            <picture className="cv-avatar">
              <source
                type="image/webp"
                srcSet="/avatars/killian-portrait-256.webp 256w, /avatars/killian-portrait-512.webp 512w"
                sizes="180px"
              />
              <img
                src="/avatars/killian-portrait-256.webp"
                alt="Avatar de Killian Lecrut."
                width="256"
                height="315"
                sizes="180px"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <p className="cv-name">{site.nom}</p>
            <p className="cv-role">{site.metier}</p>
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

          <div className="about-txt">
            <Revele delai={60} className="head">
              <p className="label">À propos</p>
              <h2>
                Une personne, du premier appel{" "}
                <span className="serif">à la mise en ligne.</span>
              </h2>
            </Revele>
            <Revele as="p" delai={120} className="body">
              Je m’appelle Killian Lecrut. Je conçois et je code moi-même chaque
              site, seul, depuis la Guadeloupe. Pas d’intermédiaire, pas de
              sous-traitance : le même interlocuteur du premier appel à la mise
              en ligne.
            </Revele>
            <LienDiscret href="/a-propos">En savoir plus sur moi</LienDiscret>
          </div>
        </div>
      </Section>

      {/* ---------------------------------------------------------- déroulement */}
      <Section
        id="deroulement"
        label="Comment ça se passe"
        titre={
          <>
            Quatre étapes, <span className="serif">sans zone d’ombre.</span>
          </>
        }
      >
        <Deroulement etapes={etapes} />
      </Section>

      {/* ---------------------------------------------------------------- avis */}
      <Section
        id="avis"
        label="Ils ont fait le pas"
        titre={
          <>
            Six clients, <span className="serif">six métiers.</span>
          </>
        }
      >
        <GrilleAvis avis={avis} />
      </Section>

      {/* ------------------------------------------------------------ ti-boutik */}
      <Section id="ti-boutik" entete={false}>
        <Revele className="tib">
          <span className="tampon">
            <b>39 €/mois</b>sans engagement
          </span>
          <p className="label">Mon propre outil</p>
          <h2>
            Besoin de vendre en ligne{" "}
            <span className="serif">cette semaine ?</span>
          </h2>
          <p>
            Ti-Boutik, c’est mon outil de vente clé en main : votre catalogue, vos prix,
            vos créneaux, l’acompte — et la commande qui arrive écrite sur WhatsApp,
            avec sa référence.
          </p>
          <ul>
            <li>
              <Coche />
              <span>
                Comptoir, rendez-vous ou location : la même page fait les trois.
              </span>
            </li>
            <li>
              <Coche />
              <span>0 % de commission sur vos ventes, 0 € pour créer.</span>
            </li>
            <li>
              <Coche />
              <span>
                Dix minutes pour la remplir, vous ne payez qu’à la publication.
              </span>
            </li>
          </ul>
          <div className="btn-row">
            <Bouton href={site.tiBoutik} variante="solid">
              Voir Ti-Boutik <FlecheExterne taille={12} />
            </Bouton>
          </div>
        </Revele>
      </Section>

      {/* ----------------------------------------------------------------- faq */}
      <Section
        id="faq"
        label="Questions"
        titre={
          <>
            Ce qu’on me demande{" "}
            <span className="serif">avant de commencer.</span>
          </>
        }
      >
        <BlocFaq items={faq} />
      </Section>

      {/* ------------------------------------------------------------- contact */}
      <Section id="contact" entete={false}>
        <Revele className="tib tib--clair">
          <p className="label">Contact</p>
          <h2>
            Un projet ? <span className="serif">Parlons-en.</span>
          </h2>
          <p>
            Un appel de 30 minutes suffit pour savoir si je suis la bonne
            personne : ce que vous faites, ce qu’il vous manque, et pour quand.
          </p>
          <div className="btn-row">
            <Bouton href={lienContact("Mon site — prise de contact")} variante="solid">
              Écrire un message
            </Bouton>
            <Bouton href={site.telephoneHref} variante="ghost">
              Appeler le {site.telephone}
            </Bouton>
          </div>
        </Revele>
      </Section>
    </>
  );
}
