import Link from "next/link";
import { site, lienContact } from "@/content/site";
import { offres, abonnement } from "@/content/offres";
import { avis } from "@/content/avis";
import { faq } from "@/content/faq";
import { etapes, livrables } from "@/content/etapes";
import { Section } from "@/components/site/Section";
import { Revele } from "@/components/site/Revele";
import { Bouton, Coche, FlecheExterne } from "@/components/site/Bouton";
import { PanneauOffre, BlocAbonnement, LienDiscret } from "@/components/site/PanneauOffre";
import { GrilleAvis } from "@/components/site/CarteAvis";
import { BlocFaq, Deroulement } from "@/components/site/BlocFaq";
import { BlocSituations } from "@/components/site/BlocSituations";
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
            Killian Lecrut · développeur web indépendant · Guadeloupe
          </Revele>

          <Revele as="h1" delai={120}>
            Votre{" "}
            <span className="serif">
              identité digitale
              <svg
                className="cercle filtre-crayon"
                viewBox="0 0 300 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <ellipse cx="150" cy="50" rx="145" ry="43" pathLength="1" />
              </svg>
            </span>
            {","}
            <br />
            à votre image.
          </Revele>

          <Revele as="p" delai={180} className="lead">
            Je crée des sites internet pour les artisans, les commerçants et les
            indépendants. Un site qui vous ressemble, que l’on trouve, et qui
            répond aux questions de vos clients avant même qu’ils vous appellent.
          </Revele>

          {/* La phrase qui rassure celui qui n’y connaît rien : c’est le
              premier frein de quelqu’un qui n’a jamais fait de site. */}
          <Revele as="p" delai={210} className="hero-nuance">
            Vous n’y connaissez rien en informatique ? C’est normal, c’est mon
            métier. Je vous explique chaque étape simplement, et c’est vous qui
            décidez.
          </Revele>

          <Revele delai={240} className="hero-cta">
            <Bouton href={lienContact("Parler de mon projet")} variante="solid">
              Parler de mon projet
            </Bouton>
            <Bouton href="/realisations" variante="ghost">
              Voir 6 sites en ligne
            </Bouton>
          </Revele>

          <Revele as="p" delai={270} className="hero-wa">
            Ou écrivez-moi sur{" "}
            <a
              href={site.whatsappLien}
              target="_blank"
              rel="noopener"
              data-umami-event="whatsapp-heros"
            >
              WhatsApp
            </a>
            {" "}: pas de formulaire, je réponds moi-même.
          </Revele>

        </div>

        {/* Le tampon : posé de travers, à l'encre verte, comme sur un devis.
            Il ne dit rien de plus que ce que la page promet déjà — le prix est
            écrit avant de commencer, et il ne bouge plus. */}
        <span className="tampon-hero" aria-hidden="true">
          <svg viewBox="0 0 168 168">
            <circle cx="84" cy="84" r="76" fill="none" stroke="currentColor" strokeWidth="2.4" />
            <circle cx="84" cy="84" r="69" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
          </svg>
          <span className="tampon-hero-texte">
            sans
            <br />
            surprise
            <small>prix écrit d’avance</small>
          </span>
        </span>

      </section>


      {/* ---------------------------------------------------------- situations */}
      <BlocSituations />

      {/* -------------------------------------------------------------- offres */}
      <Section
        id="offres"
        marque="etoile"
        label="Offres"
        teinte
        titre={<>Combien je facture<span className="serif"> ?</span></>}
        chapo="Un site internet sert le plus souvent à trois choses : montrer votre activité, permettre à vos clients de commander ce que vous vendez, et prendre des rendez-vous pour une prestation. Ces trois offres suivent ces trois objectifs — et ce ne sont pas des cases : chaque besoin est différent, on part de la plus proche et on l’ajuste au vôtre."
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
        marque="fleche"
        label="Ce que vous recevez"
        titre={
          <>
            Un site livré,{" "}
            <span className="serif">pas un dossier en attente.</span>
          </>
        }
        chapo="Voilà ce qu’il y a dans le prix. Le devis le dit aussi, écrit, avant de commencer."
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
              Je m’appelle Killian Lecrut. Je conçois et je code chaque site
              moi-même, depuis la Guadeloupe. Vous n’avez pas d’intermédiaire à
              convaincre : ce que vous demandez, c’est moi qui le fais.
            </Revele>
            <LienDiscret href="/a-propos">En savoir plus sur moi</LienDiscret>
          </div>
        </div>
      </Section>

      {/* ---------------------------------------------------------- déroulement */}
      <Section
        id="deroulement"
        marque="vague"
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
        marque="point"
        label="Ils ont fait le pas"
        teinte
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
            Vendre en ligne,{" "}
            <span className="serif">sans faire construire un site.</span>
          </h2>
          <p>
            Ti-Boutik, c’est mon outil : votre catalogue, vos prix, vos créneaux,
            l’acompte. Le client commande seul, et vous recevez sa commande écrite sur
            WhatsApp, avec sa référence. C’est la porte d’entrée si vous n’avez pas le
            budget d’un site — et si un jour vous voulez le vôtre, avec vos règles, on le
            fait.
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
        marque="spirale"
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

      {/* ------------------------------------------------------------- bandeau */}
      <div className="bandeau-plantes" aria-hidden="true">
        <img
          src="/plantes/guirlande.webp"
          alt=""
          width="1376"
          height="478"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* ------------------------------------------------------------- contact */}
      <Section id="contact" entete={false} className="sect-feuille">
        <img
          className="deco-feuille"
          src="/deco/feuille-360.webp"
          srcSet="/deco/feuille-180.webp 180w, /deco/feuille-360.webp 360w"
          sizes="(max-width: 900px) 0px, 180px"
          alt=""
          aria-hidden="true"
          width="280"
          height="360"
          loading="lazy"
          decoding="async"
        />
        <Revele className="tib tib--clair">
          <p className="label">Contact</p>
          <h2>
            Vous ne savez pas encore ce qu’il vous faut ?{" "}
            <span className="serif">C’est normal.</span>
          </h2>
          <p>
            Racontez-moi votre activité en deux lignes : ce que vous faites, ce
            qui vous prend du temps, ce que vous voudriez arrêter de faire à la
            main. Je vous réponds ce qui vous servirait, et ce qui ne servirait à
            rien. Un appel de 30 minutes suffit, et il est gratuit.
          </p>
          <div className="btn-row">
            <Bouton href={lienContact("Parler de mon projet")} variante="solid">
              Parler de mon projet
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
