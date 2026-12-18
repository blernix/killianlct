import Link from "next/link";
import { Revele } from "@/components/site/Revele";
import { Section } from "@/components/site/Section";
import { Bouton } from "@/components/site/Bouton";
import { JsonLd } from "@/components/site/JsonLd";
import { site, lienContact } from "@/content/site";
import { filAriane } from "@/content/donnees-structurees";
import { logos } from "@/content/logos";

// Page produit : l'espace de gestion que Killian a codé pour ses sites.
// Version courte : l'essentiel en cartes, une grande capture par section,
// les logos des outils du client (Brevo, Stripe, Google Agenda). Les captures
// sont celles de l'application elle-même, avec un jeu de démonstration. On ne
// nomme jamais le projet par son nom interne, et on ne promet que ce que
// l'app fait.
export const metadata = {
  title: "L’espace de gestion de votre site",
  description:
    "Prestations, rendez-vous, messages, rappels par e-mail et paiements : l’espace de gestion que j’ai codé, inclus quand le site est hébergé sur mon serveur et que le projet en a besoin, branché sur vos comptes Brevo, Stripe et Google Agenda.",
  alternates: { canonical: "/app-gestion/" },
};

const CAPTURES = {
  prestations: {
    src: "/app-gestion/prestations.webp",
    largeur: 1424,
    hauteur: 900,
    alt: "Écran « Prestations » de l’espace : liste des prestations avec durée, prix et statut publié ou brouillon",
  },
  planning: {
    src: "/app-gestion/planning.webp",
    largeur: 1424,
    hauteur: 900,
    alt: "Écran « Planning » en vue semaine : les rendez-vous de chaque jour, avec le compte de rendez-vous et le montant prévu",
  },
  messages: {
    src: "/app-gestion/messages.webp",
    largeur: 1424,
    hauteur: 900,
    alt: "Écran « Messages » de l’espace : la boîte de réception des messages envoyés depuis le site",
  },
  mobile: {
    src: "/app-gestion/rdv-mobile.webp",
    largeur: 780,
    hauteur: 1688,
    alt: "Le même écran « Rendez-vous » sur téléphone, avec la barre de navigation en bas",
  },
};

function Cadre({ capture }) {
  return (
    <figure className="ag-cadre">
      <span className="ag-barre" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>votre-espace</span>
      </span>
      <img
        src={capture.src}
        alt={capture.alt}
        width={capture.largeur}
        height={capture.hauteur}
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}

function Logo({ cle }) {
  const logo = logos.find((l) => l.cle === cle);
  if (!logo) return null;
  return (
    <svg
      className="ag-logo"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: logo.inner }}
    />
  );
}

export default function Page() {
  return (
    <>
      <JsonLd
        donnees={filAriane([
          { nom: "Accueil", chemin: "/" },
          { nom: "Espace de gestion", chemin: "/app-gestion/" },
        ])}
      />

      <section className="entete-page">
        <div className="wrap">
          <Revele as="p" className="label">
            Espace de gestion
          </Revele>
          <Revele as="h1" delai={60}>
            Votre site à jour,{" "}
            <span className="serif">sans m’appeler.</span>
          </Revele>
          <Revele as="p" delai={120} className="lead">
            Un espace que j’ai codé et que je maintiens : vos prestations, vos
            rendez-vous, vos messages, vos e-mails et vos paiements. Rien à
            installer. Inclus quand le site est hébergé sur mon serveur et que
            le projet en a besoin.
          </Revele>
        </div>
      </section>

      <Section
        label="01 — Ce que c’est"
        titre={
          <>
            Trois choses à savoir,{" "}
            <span className="serif">le reste suit.</span>
          </>
        }
      >
        <Revele className="tb-texte">
          <p>
            Un site qui prend les rendez-vous travaille pour vous. Le quotidien
            (un tarif à changer, une photo à remplacer, un rendez-vous à
            décaler, un message à lire) se règle ici, sans développeur.
          </p>
        </Revele>

        <Revele delai={80}>
          <ul className="ag-faits">
            <li>
              <strong>Le site est à vous</strong>
              <span>
                Le code, le domaine, les contenus. L’outil qui le fait tourner
                reste le mien : je le maintiens et je l’améliore pour tous.
              </span>
            </li>
            <li>
              <strong>Vos comptes, vos outils</strong>
              <span className="ag-faits-logos">
                <Logo cle="brevo" />
                <Logo cle="stripe" />
                <Logo cle="googlecalendar" />
                Brevo · Stripe · Google Agenda
              </span>
              <span>
                Chacun reste à vous ; l’espace s’y connecte sans s’interposer.
              </span>
            </li>
            <li>
              <strong>Inclus sous deux conditions</strong>
              <span>
                Le site est hébergé sur mon serveur, et le projet en a besoin.
                C’est le cas de tous mes clients aujourd’hui.
              </span>
            </li>
          </ul>
        </Revele>
      </Section>

      <Section
        label="02 — Les prestations"
        titre={
          <>
            Vos prestations,{" "}
            <span className="serif">écrites une fois.</span>
          </>
        }
        chapo="Nom, durée, prix, catégorie : une ligne à remplir. Publiée, la prestation apparaît sur le site ; en brouillon, elle attend votre feu vert."
      >
        <Revele className="ag-vedette">
          <Cadre capture={CAPTURES.prestations} />
        </Revele>
        <Revele delai={60}>
          <ul className="ag-points">
            <li>
              <strong>Prix et durées, par vous</strong>
              <span>Un tarif change la veille ? Vous le modifiez sans m’appeler.</span>
            </li>
            <li>
              <strong>Publié ou en brouillon</strong>
              <span>Vous décidez ce qui apparaît sur le site, et quand.</span>
            </li>
            <li>
              <strong>Des catégories qui classent</strong>
              <span>Le site range les prestations tout seul, par famille.</span>
            </li>
          </ul>
        </Revele>
      </Section>

      <Section
        label="03 — L’agenda"
        titre={
          <>
            La semaine,{" "}
            <span className="serif">en un regard.</span>
          </>
        }
        chapo="Les rendez-vous pris en ligne comme ceux que vous ajoutez au téléphone. Un statut clair (en attente, confirmé, terminé, annulé), une ligne par jour."
      >
        <Revele className="ag-vedette">
          <Cadre capture={CAPTURES.planning} />
        </Revele>
        <Revele delai={60}>
          <ul className="ag-points">
            <li>
              <strong>
                <Logo cle="googlecalendar" />
                Synchronisé avec Google
              </strong>
              <span>
                Réservé sur le site, inscrit dans votre agenda. Bloqué dans
                Google, indisponible sur le site.
              </span>
            </li>
            <li>
              <strong>Le client gère seul</strong>
              <span>
                Déplacer, annuler, ajouter à son agenda (Google, Apple,
                Outlook), sans vous appeler.
              </span>
            </li>
            <li>
              <strong>Tout au même endroit</strong>
              <span>
                Les rendez-vous en ligne et ceux notés à la main, sur une seule
                liste.
              </span>
            </li>
          </ul>
        </Revele>
      </Section>

      <Section
        label="04 — E-mails et paiements"
        titre={
          <>
            Ce qui se règle{" "}
            <span className="serif">sans vous.</span>
          </>
        }
      >
        <Revele>
          <div className="ag-duo">
            <div className="ag-carte">
              <p className="ag-carte-titre">
                <Logo cle="brevo" />
                E-mails — via votre compte Brevo
              </p>
              <p>
                Confirmation à la réservation, rappel avant le rendez-vous,
                avis de déplacement ou d’annulation : tout part seul, depuis
                votre adresse, avec votre nom et vos couleurs.
              </p>
            </div>
            <div className="ag-carte">
              <p className="ag-carte-titre">
                <Logo cle="stripe" />
                Paiements — sur votre compte Stripe
              </p>
              <p>
                L’acompte à la réservation arrive directement chez vous. Le
                reste se règle sur place, par virement ou par un lien envoyé
                depuis l’espace. Chaque paiement est noté, remboursements
                compris.
              </p>
            </div>
          </div>
        </Revele>
      </Section>

      <Section
        label="05 — Les messages"
        titre={
          <>
            Les messages du site,{" "}
            <span className="serif">au même endroit.</span>
          </>
        }
        chapo="Le formulaire du site arrive ici, avec le nom, l’adresse et le texte. Vous répondez depuis le fil ; l’historique reste rangé."
      >
        <Revele className="ag-vedette">
          <Cadre capture={CAPTURES.messages} />
        </Revele>
        <Revele delai={60}>
          <p className="ag-note">
            L’espace tient aussi deux listes de contacts séparées : ceux qui ont
            réservé, et ceux qui se sont inscrits à la lettre d’information.
          </p>
        </Revele>
      </Section>

      <Section
        label="06 — Sur téléphone"
        titre={
          <>
            Sur téléphone{" "}
            <span className="serif">aussi.</span>
          </>
        }
      >
        <div className="ag-tel">
          <Revele>
            <img
              src={CAPTURES.mobile.src}
              alt={CAPTURES.mobile.alt}
              width={CAPTURES.mobile.largeur}
              height={CAPTURES.mobile.hauteur}
              loading="lazy"
              decoding="async"
            />
          </Revele>
          <Revele className="tb-texte" delai={80}>
            <p>
              Accueil, planning, rendez-vous, messages dans la barre du bas.
              Ajouter un rendez-vous, en décaler un, répondre à un message :
              tout se fait sans ouvrir d’ordinateur.
            </p>
          </Revele>
        </div>
      </Section>

      <Section
        label="07 — Ce qu’il ne fait pas"
        titre={
          <>
            Ce qu’il ne fait pas,{" "}
            <span className="serif">dit tout de suite.</span>
          </>
        }
      >
        <Revele>
          <ul className="ag-liste">
            <li>
              <strong>Un compte, un agenda.</strong> Un fauteuil, une salle, une
              collègue : l’espace ne partage pas encore un agenda entre
              plusieurs personnes. Pour un cabinet seul, il est prêt.
            </li>
            <li>
              <strong>Le design ne se règle pas.</strong> Votre site a son code
              et son style, écrits pour vous. Les couleurs et la mise en page
              ne se changent pas depuis un formulaire : elles font partie du
              travail de conception.
            </li>
            <li>
              <strong>Pas de vente en ligne ici.</strong> Pour un catalogue, un
              panier et des livraisons, il faut{" "}
              <Link href="/ti-boutik/">Ti-Boutik</Link> ou une boutique sur
              mesure.
            </li>
          </ul>
        </Revele>
      </Section>

      <Section entete={false}>
        <Revele className="tib tib--clair">
          <p className="label">Et pour votre site ?</p>
          <h2>
            Un espace pour votre site ?{" "}
            <span className="serif">On en parle.</span>
          </h2>
          <p>
            La prise de rendez-vous, les rappels et l’encaissement font partie
            de l’offre{" "}
            <Link href="/services/outil-en-ligne/">outil en ligne</Link>, et
            l’espace de gestion est inclus quand le site est hébergé chez moi et
            que le projet en a besoin. On regarde ensemble ce qui vous est utile
            aujourd’hui, et ce qui peut attendre.
          </p>
          <div className="btn-row">
            <Bouton href={lienContact("Espace de gestion — mon site")} variante="solid">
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
