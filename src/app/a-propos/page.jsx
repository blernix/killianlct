import Link from "next/link";
import { site, lienContact } from "@/content/site";
import { Revele } from "@/components/site/Revele";
import { Section } from "@/components/site/Section";
import { Bouton } from "@/components/site/Bouton";
import { LienDiscret } from "@/components/site/PanneauOffre";
import { JsonLd } from "@/components/site/JsonLd";
import { filAriane } from "@/content/donnees-structurees";

export const metadata = {
  title: "À propos",
  description:
    "Killian Lecrut, développeur web indépendant en Guadeloupe. Un seul interlocuteur, du premier appel à la mise en ligne, et le code à votre nom.",
  alternates: { canonical: "/a-propos/" },
};

/* Parcours rédigé à partir du brief de Killian (28/11) : études de psychologie,
   réorientation post-Covid vers l'informatique, développement web, indépendance,
   Ti-Boutik. Rien sur son installation en Guadeloupe : il ne veut pas que ce
   soit raconté. */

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
            Je m’appelle Killian Lecrut. Je conçois, je dessine et je code
            moi-même chaque site — seul, depuis la Guadeloupe.
          </Revele>
        </div>
      </section>

      <Section entete={false}>
        <Revele className="head">
          <h2>Mon parcours</h2>
        </Revele>

        <div className="about about--portrait">
          <Revele as="figure" className="portrait">
            <img
              src="/avatars/killian-buste-420.webp"
              srcSet="/avatars/killian-buste-420.webp 420w, /avatars/killian-buste-647.webp 647w"
              sizes="(max-width: 760px) 100vw, 420px"
              alt="Killian Lecrut, développeur web indépendant."
              width="647"
              height="479"
              decoding="async"
            />
          </Revele>

          <div className="about-txt">
            <Revele as="p" className="body">
              J&rsquo;ai commencé par des études de psychologie. Ce n&rsquo;est pas un
              détour&nbsp;: c&rsquo;est là que j&rsquo;ai appris à écouter, à reformuler, et à
              entendre ce qu&rsquo;une personne demande vraiment derrière ce qu&rsquo;elle dit.
            </Revele>
            <Revele as="p" delai={40} className="body">
              Le Covid a tout remis à plat. Je me suis réorienté vers
              l&rsquo;informatique, puis spécialisé en développement web — et je n&rsquo;ai
              plus lâché. Aujourd&rsquo;hui je travaille en indépendant.
            </Revele>
            <Revele as="p" delai={80} className="body">
              Les deux se tiennent. Avant d&rsquo;écrire une ligne de code, je passe du
              temps à comprendre le métier, les habitudes et les clients de la
              personne en face. Un site qui ne correspond pas à la façon dont
              quelqu&rsquo;un travaille ne sert à rien, même s&rsquo;il est joli.
            </Revele>
            <Revele as="p" delai={120} className="body">
              C&rsquo;est de là qu&rsquo;est né Ti-Boutik. J&rsquo;ai vu des commerçants qui
              voulaient vendre en ligne sans budget pour un site complet&nbsp;:
              j&rsquo;ai construit l&rsquo;outil plutôt que d&rsquo;attendre qu&rsquo;il existe. Il fait
              aujourd&rsquo;hui tourner des commandes, des réservations et des locations.
            </Revele>
            <Revele as="p" delai={160} className="body">
              Ce qui ne change pas&nbsp;: vous parlez toujours à la même personne.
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
        marque="vague"
        titre={
          <>
            Quatre étapes, <span className="serif">sans zone d’ombre.</span>
          </>
        }
        chapo={
          <>
            La même méthode pour{" "}
            <Link href="/services/site-vitrine/">une vitrine</Link>,{" "}
            <Link href="/services/boutique-en-ligne/">une boutique</Link> ou{" "}
            <Link href="/services/outil-en-ligne/">un site qui exécute</Link>.
          </>
        }
        duo
      >
        <p className="nuance">
          Un appel de 30 minutes, un devis écrit, une maquette que vous validez,
          puis la mise en ligne.{" "}
          <LienDiscret href="/#deroulement">Le détail des quatre étapes</LienDiscret>
        </p>
      </Section>

      <Section
        label="Guadeloupe"
        marque="etoile"
        titre={
          <>
            D’ici, et <span className="serif">partout en France hexagonale.</span>
          </>
        }
        duo
        className="sect-plante"
      >
        <img
          className="deco-plante"
          src="/deco/plante-560.webp"
          srcSet="/deco/plante-320.webp 320w, /deco/plante-560.webp 560w"
          sizes="200px"
          alt=""
          aria-hidden="true"
          width="445"
          height="560"
          loading="lazy"
          decoding="async"
        />
        <Revele as="p" className="lead">
          Je vis et travaille en Guadeloupe. Le décalage horaire n’a jamais
          empêché un projet d’avancer : les échanges se font par message, par
          appel, et sur une adresse de préproduction que vous pouvez ouvrir à
          tout moment. Mes clients sont ici et dans l’Hexagone — Bordeaux, Melun,
          la Savoie : la distance n’a jamais été le sujet. Les six sites sont
          sur la page <Link href="/realisations/">réalisations</Link>.
        </Revele>
      </Section>

      <Section entete={false}>
        <Revele className="tib tib--clair">
          <p className="label">Contact</p>
          <h2>
            Un projet en tête ? <span className="serif">Parlons-en.</span>
          </h2>
          <p>
            Un appel de 30 minutes, gratuit et sans engagement : on regarde ce
            qu’il vous faut et je vous dis honnêtement si je suis la bonne
            personne.
          </p>
          <div className="btn-row">
            <Bouton href={lienContact("Mon site — à propos")} variante="solid">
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
