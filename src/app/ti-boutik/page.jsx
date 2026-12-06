import Link from "next/link";
import { Revele } from "@/components/site/Revele";
import { Section } from "@/components/site/Section";
import { Bouton } from "@/components/site/Bouton";
import { JsonLd } from "@/components/site/JsonLd";
import { WidgetCommande } from "@/components/site/WidgetCommande";
import { WidgetRdv } from "@/components/site/WidgetRdv";
import { site, lienContact } from "@/content/site";
import { filAriane } from "@/content/donnees-structurees";

// Page produit : ce n'est pas une réalisation client, c'est le seul logiciel
// que Killian exploite lui-même. Elle raconte l'origine (une crêperie, un
// panier, un WhatsApp), puis montre le parcours au lieu de le décrire : deux
// widgets cliquables, dans les couleurs de Ti-Boutik. Aucune description
// technique de l'application — Killian ne veut pas exposer sa mécanique.
export const metadata = {
  title: "Ti-Boutik, mon propre produit",
  description:
    "Onze modèles de boutique en ligne pour les commerçants des Antilles : 39 € par mois, aucune commission, une dizaine de minutes pour la mettre en route. L’histoire du produit, par celui qui l’a construit.",
  alternates: { canonical: "/ti-boutik/" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        donnees={filAriane([
          { nom: "Accueil", chemin: "/" },
          { nom: "Ti-Boutik", chemin: "/ti-boutik/" },
        ])}
      />

      <section className="entete-page">
        <div className="wrap">
          <Revele as="p" className="label">
            Produit · Ti-Boutik
          </Revele>
          <Revele as="h1" delai={60}>
            Une boutique en ligne,{" "}
            <span className="serif">accessible en 10 min.</span>
          </Revele>
          <Revele as="p" delai={120} className="lead">
            Ti-Boutik n’est pas un site livré à un client : c’est un produit que
            j’ai construit, que j’exploite et que je maintiens. Il est né d’une
            commande passée chez une crêpière. Aujourd’hui, n’importe quel
            commerçant peut ouvrir la sienne sans moi.
          </Revele>
        </div>
      </section>

      <Section
        label="01 — Le point de départ"
        titre={
          <>
            Tout a commencé <span className="serif">par une crêperie.</span>
          </>
        }
      >
        <div className="tb-recit">
          <Revele className="tb-texte">
            <p>
              Je suis allé démarcher une cliente pour sa crêperie, à Saint-Claude.
              Après une rapide discussion, elle se dit ouverte à un site pour
              promouvoir son activité. On prend rendez-vous quelques jours plus
              tard, pour lui montrer des maquettes.
            </p>
            <p>
              Une des maquettes l’arrête : elle a un panier. On peut commander
              depuis le site, et la commande arrive sur son WhatsApp, déjà
              rédigée.
            </p>
            <p>
              L’idée lui plaît immédiatement. Mais ce n’est plus un site pour
              promouvoir son activité qu’elle veut — c’est un outil pour organiser
              son travail, et un nouveau canal pour trouver des clients : la
              commande en ligne.
            </p>
            <p>
              On discute, on écrit le contrat, et je me mets au travail. Paiement
              en ligne, règles sur les boissons alcoolisées, horaires à respecter,
              recommandations de produits, options de taille, ingrédients
              supplémentaires. Tout ce qu’un vrai commerce exige et qu’une
              maquette ne montre pas.
            </p>
            <p>
              Une fois le site livré, je me suis fixé un objectif : que n’importe
              quel commerçant puisse avoir la même chose, réglée selon son métier,
              prête en dix minutes et sans moi. J’ai repris les exigences de ma
              cliente — ce qui compte pour une professionnelle — et j’en ai fait
              un produit.
            </p>
          </Revele>
          {/* La marque accompagne le récit sur grand écran seulement : sur
              téléphone elle volerait la première ligne au texte. Elle est
              cliquable et mène au site du produit. */}
          <figure className="tb-logo">
            <a
              href={site.tiBoutik}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ti-Boutik — ouvrir ti-boutik.fr"
            >
              <img
                src="/marque/ti-boutik.webp"
                alt="Logo Ti-Boutik : un sac de courses dont le bas devient une bulle de discussion"
                width="512"
                height="512"
                loading="lazy"
                decoding="async"
              />
            </a>
          </figure>
        </div>
      </Section>

      <Section
        label="02 — La commande"
        titre={
          <>
            Le client commande,{" "}
            <span className="serif">la boutique reçoit.</span>
          </>
        }
        chapo="Le principe est celui d’une boutique en ligne classique : on choisit, on ajoute au panier, on renseigne ses informations, son adresse et son heure de retrait, puis on valide en choisissant le paiement — en ligne ou sur place."
      >
        <Revele delai={60}>
          <WidgetCommande />
        </Revele>

        <Revele delai={120} className="tb-suite">
          <ul>
            <li>
              Le client reçoit un <strong>email de confirmation</strong>.
            </li>
            <li>
              Le commerçant est prévenu par email et sur{" "}
              <strong>WhatsApp</strong>.
            </li>
            <li>
              WhatsApp reste le canal que les îles préfèrent ; l’email
              professionnalise la fin du parcours.
            </li>
            <li>
              Produits, commandes et historique se retrouvent dans un{" "}
              <strong>tableau de bord</strong>.
            </li>
          </ul>
        </Revele>
      </Section>

      <Section
        label="03 — Le rendez-vous"
        titre={
          <>
            Et quand on ne vend pas des plats,{" "}
            <span className="serif">mais du temps.</span>
          </>
        }
        chapo="Un salon, un cabinet, un atelier : la même boutique, mais ce sont des créneaux. La cliente choisit sa prestation et son heure, le créneau disparaît de l’agenda."
      >
        <Revele delai={60}>
          <WidgetRdv />
        </Revele>
      </Section>

      <Section
        label="04 — Un produit, onze métiers"
        titre={
          <>
            Un diner ne vend pas{" "}
            <span className="serif">comme un salon de coiffure.</span>
          </>
        }
      >
        <Revele className="tb-texte">
          <p>
            L’un vend des plats avec des horaires, l’autre du temps avec des
            créneaux, un troisième des cageots avec du stock. Le même produit
            doit tenir les trois, sans que le commerçant ait à comprendre
            comment.
          </p>
          <p>
            Onze modèles, chacun avec sa mise en page et sa façon de présenter
            la carte. Le commerçant choisit celui qui ressemble à son métier,
            met ses photos et ses prix depuis son téléphone, et sa boutique est
            ouverte — à son nom, pas au mien.
          </p>
          <p>
            C’est le même travail que je fais pour un client, en plus large :{" "}
            <Link href="/services/boutique-en-ligne/">une boutique en ligne</Link>{" "}
            avec ses propres règles, ou, quand il n’y a rien à vendre,{" "}
            <Link href="/services/outil-en-ligne/">un site qui prend les rendez-vous</Link>.
          </p>
        </Revele>
        <Revele delai={80}>
          <a
            className="tb-modeles"
            href={site.tiBoutikModeles}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="tb-modeles-label">Les onze modèles</span>
            <span className="tb-modeles-titre">
              Ouvrir les onze modèles, un par un
            </span>
            <span className="tb-modeles-fleche" aria-hidden="true">
              →
            </span>
          </a>
        </Revele>
      </Section>

      <Section
        label="05 — Ce que ça coûte"
        titre={
          <>
            39 € par mois,{" "}
            <span className="serif">et rien sur les ventes.</span>
          </>
        }
      >
        <Revele className="tb-chiffres">
          <div>
            <strong>39 €</strong>
            <span>par mois, par boutique</span>
          </div>
          <div>
            <strong>0 %</strong>
            <span>de commission sur les commandes</span>
          </div>
          <div>
            <strong>0 €</strong>
            <span>pour créer la boutique</span>
          </div>
          <div>
            <strong>10 min</strong>
            <span>pour la mettre en route, depuis le téléphone</span>
          </div>
        </Revele>
      </Section>

      <Section
        label="06 — Ce que j’ai appris"
        titre={
          <>
            Le design compte,{" "}
            <span className="serif">mais pas comme je le croyais.</span>
          </>
        }
      >
        <Revele className="tb-texte">
          <p>
            J’ai d’abord cru qu’il fallait tout laisser régler. Des couleurs, des
            tailles de texte, des options partout : chaque commerçant aurait
            « sa » boutique, et personne ne ressemblerait à personne.
          </p>
          <p>
            C’est l’inverse qui s’est produit. Trop de réglages, et Ti-Boutik ne
            ressemble plus à une application qui aide à gérer un commerce : il
            ressemble à un éditeur de sites, avec un catalogue d’options à
            remplir.
          </p>
          <p>
            Ce que j’ai gardé : chaque modèle a une vraie personnalité, et c’est
            ça qui permet à un professionnel de se démarquer. Ce que j’ai
            retiré : les réglages qui ne servent qu’à régler. Un modèle juste,
            deux ou trois choix, et on passe à la commande.
          </p>
        </Revele>
      </Section>

      <Section entete={false}>
        <Revele className="tib tib--clair">
          <p className="label">Et vous ?</p>
          <h2>
            Vous construisez un produit,{" "}
            <span className="serif">pas un site ?</span>
          </h2>
          <p>
            C’est ce que je fais depuis deux ans : un logiciel qu’on met entre
            les mains de gens qui ne sont pas informaticiens. Si vous avez un
            chantier de ce genre — une plateforme, un outil métier, un produit à
            sortir — parlons-en.
          </p>
          <div className="btn-row">
            <Bouton
              href={lienContact("Produit — Ti-Boutik")}
              variante="solid"
            >
              Parlons-en
            </Bouton>
            <Bouton href={site.tiBoutik} variante="ghost">
              Ouvrir Ti-Boutik
            </Bouton>
          </div>
        </Revele>
      </Section>
    </>
  );
}
