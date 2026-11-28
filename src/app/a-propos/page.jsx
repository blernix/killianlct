import { site, lienContact } from "@/content/site";
import { etapes } from "@/content/etapes";
import { Revele } from "@/components/site/Revele";
import { Section } from "@/components/site/Section";
import { Bouton } from "@/components/site/Bouton";
import { Deroulement } from "@/components/site/BlocFaq";
import { JsonLd } from "@/components/site/JsonLd";
import { filAriane } from "@/content/donnees-structurees";

export const metadata = {
  title: "À propos",
  description:
    "Killian Lecrut, développeur web indépendant en Guadeloupe. Un seul interlocuteur, du premier appel à la mise en ligne, et le code à votre nom.",
  alternates: { canonical: "/a-propos/" },
};

/* Le brief est clair : le texte de parcours n'existe pas encore et ne doit pas
   être inventé. La structure est posée, les passages à écrire sont marqués.
   Chaque marque est aussi listée dans DOUTES.md. */
const A_COMPLETER = "[À COMPLÉTER PAR KILLIAN]";

export default function Page() {
  return (
    <>
      <JsonLd
        donnees={filAriane([
          { nom: "Accueil", chemin: "/" },
          { nom: "À propos", chemin: "/a-propos/" },
        ])}
      />
      <section className="entete-page">
        <div className="wrap">
          <Revele as="p" className="label">
            À propos
          </Revele>
          <Revele as="h1" delai={60}>
            Une personne, du premier appel{" "}
            <span className="serif">à la mise en ligne.</span>
          </Revele>
          <Revele as="p" delai={120} className="lead">
            Je m’appelle Killian Lecrut. Je conçois et je code moi-même chaque
            site, seul, depuis la Guadeloupe.
          </Revele>
        </div>
      </section>

      <Section entete={false}>
        <Revele className="head">
          <h2>Mon parcours</h2>
        </Revele>

        <div className="about about--portrait">
          <Revele as="figure" className="portrait">
            <picture>
              <source
                type="image/webp"
                srcSet="/avatars/killian-a-propos-720.webp 720w, /avatars/killian-a-propos-1440.webp 1440w"
                sizes="(max-width: 760px) 100vw, 380px"
              />
              <img
                src="/avatars/killian-a-propos-720.webp"
                alt="Killian Lecrut, développeur web indépendant — avatar généré d'après ses photos."
                width="720"
                height="886"
                sizes="(max-width: 760px) 100vw, 380px"
                decoding="async"
              />
            </picture>
            <figcaption className="portrait-legende">
              Avatar généré d&rsquo;après mes photos.
            </figcaption>
          </Revele>

          <div className="about-txt">
            <Revele as="p" className="body">
              {A_COMPLETER}
            </Revele>
            <Revele as="p" delai={60} className="body">
              Ce qui ne change pas, en attendant : je travaille seul, je code
              moi-même, et vous parlez à la même personne du premier message à la
              mise en ligne.
            </Revele>
          </div>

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
                <a href={site.telephoneHref}>Appel — {site.telephone}</a>
                <br />
                <a href={site.whatsappLien} target="_blank" rel="noopener noreferrer">
                  WhatsApp — {site.whatsappNumero}
                </a>
              </dd>
            </dl>
          </Revele>
        </div>
      </Section>

      <Section
        label="Méthode"
        titre={
          <>
            Quatre étapes, <span className="serif">sans zone d’ombre.</span>
          </>
        }
        chapo="La même méthode pour une vitrine, une boutique ou un site de réservation."
      >
        <Deroulement etapes={etapes} />
      </Section>

      <Section
        label="Guadeloupe"
        titre={
          <>
            D’ici, et <span className="serif">partout en France.</span>
          </>
        }
      >
        <Revele as="p" className="lead">
          Je vis et travaille en Guadeloupe. Le décalage horaire n’a jamais
          empêché un projet d’avancer : les échanges se font par message, par
          appel, et sur une adresse de préproduction que vous pouvez ouvrir à
          tout moment. Mes clients sont en Guadeloupe, à Bordeaux, à Melun, en
          Savoie : la distance n’a jamais été le sujet.
        </Revele>
      </Section>

      <Section entete={false}>
        <Revele className="tib tib--clair">
          <p className="label">Contact</p>
          <h2>
            Un projet en tête ? <span className="serif">Parlons-en.</span>
          </h2>
          <p>
            Un appel de 30 minutes, gratuit et sans engagement : on regarde ce
            qu’il vous faut et je vous dis honnêtement si je suis la bonne
            personne.
          </p>
          <div className="btn-row">
            <Bouton href={lienContact("Mon site — à propos")} variante="solid">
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
