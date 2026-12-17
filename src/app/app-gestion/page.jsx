import Link from "next/link";
import { Revele } from "@/components/site/Revele";
import { Section } from "@/components/site/Section";
import { Bouton } from "@/components/site/Bouton";
import { JsonLd } from "@/components/site/JsonLd";
import { site, lienContact } from "@/content/site";
import { filAriane } from "@/content/donnees-structurees";

// Page produit : l'espace de gestion que Killian a codé pour ses sites (et
// qui sert aussi de socle à l'offre « outil en ligne »). Les captures sont
// celles de l'application elle-même, avec un jeu de démonstration. On ne
// nomme jamais le projet par son nom interne, et on ne promet que ce que
// l'app fait.
export const metadata = {
  title: "L’espace de gestion derrière chaque site",
  description:
    "Prestations, articles, rendez-vous, rappels par e-mail et paiements : l’espace de gestion que j’ai codé, offert quand le site est hébergé chez moi, branché sur vos propres comptes Brevo, Stripe et Google Agenda.",
  alternates: { canonical: "/app-gestion/" },
};

const CAPTURES = {
  prestations: {
    src: "/app-gestion/prestations.webp",
    largeur: 1424,
    hauteur: 900,
    alt: "Écran « Prestations » de l’espace : liste des prestations avec durée, prix et statut publié ou brouillon",
  },
  articles: {
    src: "/app-gestion/articles.webp",
    largeur: 1424,
    hauteur: 900,
    alt: "Écran « Articles » de l’espace : un article publié, son adresse sur le site et les catégories",
  },
  planning: {
    src: "/app-gestion/planning.webp",
    largeur: 1424,
    hauteur: 900,
    alt: "Écran « Planning » en vue semaine : les rendez-vous de chaque jour, avec le compte de rendez-vous et le montant prévu",
  },
  rdv: {
    src: "/app-gestion/rdv.webp",
    largeur: 1424,
    hauteur: 900,
    alt: "Écran « Rendez-vous » de l’espace : la liste par jour, avec le statut et le montant restant à régler",
  },
  messages: {
    src: "/app-gestion/messages.webp",
    largeur: 1424,
    hauteur: 900,
    alt: "Écran « Messages » de l’espace : la boîte de réception des messages envoyés depuis le site",
  },
  espace: {
    src: "/app-gestion/espace.webp",
    largeur: 1424,
    hauteur: 900,
    alt: "Accueil de l’espace : les rendez-vous du jour, les compteurs de la semaine et le montant encaissé dans le mois",
  },
  mobile: {
    src: "/app-gestion/rdv-mobile.webp",
    largeur: 780,
    hauteur: 1688,
    alt: "Le même écran « Rendez-vous » sur téléphone, avec la barre de navigation en bas",
  },
};

function Cadre({ capture, barre = true }) {
  return (
    <figure className="ag-cadre">
      {barre && (
        <span className="ag-barre" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>votre-espace</span>
        </span>
      )}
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
            Produit · Espace de gestion
          </Revele>
          <Revele as="h1" delai={60}>
            Le site se visite.{" "}
            <span className="serif">L’espace se pilote.</span>
          </Revele>
          <Revele as="p" delai={120} className="lead">
            Derrière un site qui prend des rendez-vous, il y a un espace que
            j’ai codé et que je maintiens : on y change les prestations et les
            articles, on y suit les rendez-vous, les confirmations partent
            d’elles-mêmes et les paiements arrivent sur votre compte. Il est
            offert quand le site est hébergé chez moi — et quand le projet en a
            besoin. Rien à installer, rien à comprendre.
          </Revele>
        </div>
      </section>

      <Section
        label="01 — L’envers du décor"
        titre={
          <>
            Ce que vos clients voient.{" "}
            <span className="serif">Ce que vous tenez.</span>
          </>
        }
      >
        <Revele className="tb-texte">
          <p>
            Un site vitrine présente ; un site qui prend les rendez-vous
            travaille. Entre les deux, il y a le quotidien : un tarif qui bouge,
            un article à publier, une photo à remplacer, un rendez-vous à
            décaler, un message auquel répondre, un acompte à encaisser.
          </p>
          <p>
            Le site, son code, son domaine : c’est à vous, je vous les livre. Le
            moteur qui le fait tourner — cet espace — reste le mien : c’est
            l’outil que je maintiens, que j’améliore pour tous, et que j’active
            pour un client quand son projet en a besoin. Il est offert tant que
            le site est hébergé sur mon serveur — le cas de tous mes clients
            aujourd’hui, et de loin le plus simple. Hébergé ailleurs, on en
            parle au cas par cas : ce n’est pas encore arrêté. Pas de
            commission, en tout cas.
          </p>
          <p>
            Et chacun de vos comptes reste le vôtre : Brevo pour les mails,
            Stripe pour les paiements, Google pour l’agenda. L’espace s’y
            branche — il ne s’interpose pas.
          </p>
          <p>
            Ce qui se règle ici, c’est le contenu et le quotidien. Le design,
            lui, vit dans le code de votre site : c’est mon métier, il ne se
            règle pas depuis un formulaire.
          </p>
        </Revele>
      </Section>

      <Section
        label="02 — Le contenu"
        titre={
          <>
            Vos prestations,{" "}
            <span className="serif">écrites une fois.</span>
          </>
        }
        chapo="Nom, durée, prix, catégorie, description : une ligne. Publiée, la prestation apparaît sur le site ; en brouillon, elle reste à vous. Un prix change la veille ? Vous le changez vous-même, sans appel ni devis."
      >
        <div className="ag-deux">
          <Revele>
            <Cadre capture={CAPTURES.prestations} />
            <p className="ag-legende">
              Les prestations : durée, prix, statut. Les catégories rangent le
              site tout seul.
            </p>
          </Revele>
          <Revele delai={80}>
            <Cadre capture={CAPTURES.articles} />
            <p className="ag-legende">
              Le blog : un article s’écrit, s’illustre et se publie quand vous
              le décidez.
            </p>
          </Revele>
        </div>
      </Section>

      <Section
        label="03 — L’agenda"
        titre={
          <>
            La semaine,{" "}
            <span className="serif">en un regard.</span>
          </>
        }
        chapo="Les rendez-vous pris en ligne comme ceux que vous ajoutez à la main, au téléphone. Un statut clair — en attente, confirmé, terminé, annulé — et une ligne par jour."
      >
        <div className="ag-gal">
          <Revele>
            <Cadre capture={CAPTURES.planning} />
            <p className="ag-legende">
              Le planning en vue semaine : chaque jour, ses rendez-vous, le
              total prévu sur la période.
            </p>
          </Revele>
          <Revele>
            <Cadre capture={CAPTURES.rdv} />
            <p className="ag-legende">
              La liste des rendez-vous : déplacer, annuler, ajouter, demander un
              paiement.
            </p>
          </Revele>
        </div>

        <Revele className="tb-texte" delai={80}>
          <p>
            Votre agenda Google fait la navette dans les deux sens : un
            rendez-vous réservé sur le site s’y inscrit, et une absence que vous
            y posez bloque aussitôt les créneaux du site. Vous ne tenez jamais
            deux calendriers.
          </p>
          <p>
            De son côté, le client reçoit de quoi gérer son rendez-vous seul :
            le déplacer, l’annuler, l’ajouter à son agenda — Google, Apple,
            Outlook. S’il change d’heure, son calendrier suit sans créer un
            second rendez-vous.
          </p>
        </Revele>
      </Section>

      <Section
        label="04 — Les mails et les paiements"
        titre={
          <>
            Ce qui se règle{" "}
            <span className="serif">sans vous.</span>
          </>
        }
      >
        <div className="tb-texte">
          <Revele as="h3" className="ag-soustitre">
            Des mails qui portent votre nom.
          </Revele>
          <Revele as="p">
            Chaque réservation part avec sa confirmation, un rappel suit avant le
            rendez-vous, et un déplacement comme une annulation préviennent le
            client en un clic. Tout part de votre propre adresse —{" "}
            <span className="serif">contact@votre-domaine</span> — avec votre
            nom et vos couleurs, via votre compte Brevo : pas d’une adresse
            inconnue.
          </Revele>
          <Revele as="h3" className="ag-soustitre" delai={60}>
            L’argent arrive sur votre compte.
          </Revele>
          <Revele as="p" delai={60}>
            Vous branchez votre compte Stripe en collant une clé, et l’acompte à
            la réservation est encaissé directement chez vous — je ne touche
            jamais cet argent. Le reste se règle sur place, par virement ou par
            un lien envoyé depuis l’espace ; chaque paiement se pointe, et un
            remboursement s’enregistre plutôt que de se deviner.
          </Revele>
        </div>
      </Section>

      <Section
        label="05 — Les messages"
        titre={
          <>
            La porte d’entrée{" "}
            <span className="serif">ne se perd pas.</span>
          </>
        }
      >
        <div className="ag-deux ag-deux--message">
          <Revele>
            <Cadre capture={CAPTURES.messages} />
          </Revele>
          <Revele className="tb-texte" delai={80}>
            <p>
              Le formulaire de votre site arrive dans la boîte de l’espace, avec
              le nom, l’adresse et le texte repris tel quel. Vous répondez depuis
              le fil : le client reçoit une réponse qui porte votre adresse, et
              l’historique reste rangé, message par message.
            </p>
            <p>
              Le même espace tient la liste de vos contacts : ceux qui ont
              réservé, et ceux qui se sont inscrits à la lettre d’information —
              deux listes distinctes, parce que venir ne vaut pas accord.
            </p>
          </Revele>
        </div>
      </Section>

      <Section
        label="06 — Dans la poche"
        titre={
          <>
            Sur téléphone,{" "}
            <span className="serif">quatre gestes.</span>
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
              Le même espace tient dans un téléphone : accueil, planning,
              rendez-vous, messages dans la barre du bas, le reste derrière
              « Plus ».
            </p>
            <p>
              On ajoute un rendez-vous pris de vive voix, on en décale un,
              on répond à un message — sans ouvrir un ordinateur. Les écrans
              s’écrivent pour une main, pas pour une souris.
            </p>
          </Revele>
        </div>
      </Section>

      <Section
        label="07 — Ce qu’il ne fait pas"
        titre={
          <>
            Autant le dire{" "}
            <span className="serif">tout de suite.</span>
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
              et son style, écrits pour vous ; les couleurs et la mise en page
              ne se changent pas depuis un formulaire — c’est ce qui les rend
              justes.
            </li>
            <li>
              <strong>Ce n’est pas une boutique.</strong> Pour un catalogue, un
              panier et des livraisons, c’est{" "}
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
            Votre activité a sa page.{" "}
            <span className="serif">Il lui manque l’espace.</span>
          </h2>
          <p>
            La prise de rendez-vous, les rappels et l’encaissement font partie
            de l’offre <Link href="/services/outil-en-ligne/">outil en ligne</Link>,
            et l’espace de gestion est offert quand le site est hébergé chez moi,
            s’il en a besoin. On regarde ensemble ce qui vous sert aujourd’hui —
            et ce qui peut attendre.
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
