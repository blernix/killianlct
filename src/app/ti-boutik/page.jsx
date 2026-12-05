import { Revele } from "@/components/site/Revele";
import { Section } from "@/components/site/Section";
import { Bouton } from "@/components/site/Bouton";
import { JsonLd } from "@/components/site/JsonLd";
import { site, lienContact } from "@/content/site";
import { filAriane } from "@/content/donnees-structurees";

// Page produit : ce n'est pas une réalisation client, c'est le seul logiciel
// que Killian exploite lui-même. Elle s'adresse à ceux qui construisent un
// produit, pas à ceux qui cherchent un site. Aucune description technique :
// on raconte le problème du commerçant et ce qui en sort, pas la mécanique.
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
            <span className="serif">utilisable le soir même.</span>
          </Revele>
          <Revele as="p" delai={120} className="lead">
            Ti-Boutik n’est pas un site livré à un client : c’est un produit que
            j’ai construit, que j’exploite et que je maintiens. Onze modèles de
            boutique pour les commerçants des Antilles. Voilà d’où il vient, et
            ce qu’il fait.
          </Revele>
        </div>
      </section>

      <Section
        label="01 — Le point de départ"
        titre={
          <>
            La commande arrive <span className="serif">au téléphone.</span>
          </>
        }
      >
        <Revele className="tb-texte">
          <p>
            Un commerçant prend ses commandes à la voix. Il les note sur un
            cahier, ou dans un fil WhatsApp qu’il faut relire le soir pour savoir
            quoi préparer. Le prix se redit à chaque appel, de mémoire.
          </p>
          <p>
            Ce n’est pas un problème de design. C’est un problème de commande :
            la bonne information, au bon endroit, sans rien recopier deux fois.
          </p>
          <p>
            Les outils qui existent déjà demandent une carte bancaire, un
            abonnement en dollars et un catalogue à remplir en anglais. Un
            cuisinier de Sainte-Anne abandonne avant la fin de l’inscription.
            C’est là que Ti-Boutik commence.
          </p>
        </Revele>
      </Section>

      <Section
        label="02 — Ce que ça donne"
        titre={
          <>
            Le client choisit,{" "}
            <span className="serif">la commande part écrite.</span>
          </>
        }
        chapo="La boutique montre la carte, les horaires et les prix. Le client remplit son panier ; le commerçant reçoit la commande rédigée, avec le nom, le contenu et l’heure de retrait. Il n’a rien à recopier."
      >
        <Revele className="tb-fig-duo">
          <figure className="tb-fig">
            <img
              src="/shots/ti-boutik-boutique.webp"
              alt="La boutique de démonstration Ti-Boutik sur ordinateur : la carte du diner, les plats et le panier"
              width="1440"
              height="856"
              loading="lazy"
              decoding="async"
            />
            <figcaption>La boutique, côté client.</figcaption>
          </figure>
          <figure className="tb-fig tb-fig--tel">
            <img
              src="/shots/ti-boutik-mobile.webp"
              alt="Le même commerce sur téléphone : la carte et le bouton panier en haut de l’écran"
              width="780"
              height="1644"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              Le même commerce sur téléphone — c’est là que passent la plupart
              des commandes.
            </figcaption>
          </figure>
        </Revele>
      </Section>

      <Section
        label="03 — Un produit, onze métiers"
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
        </Revele>
        <Revele delai={80} className="tb-large">
          <figure className="tb-fig">
            <img
              src="/shots/ti-boutik-trois.webp"
              alt="Trois des onze modèles de boutique Ti-Boutik côte à côte : diner rétro, terminal néon et bistrot nature"
              width="1206"
              height="798"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              Trois des onze modèles — même produit, même commerçant, trois
              univers.
            </figcaption>
          </figure>
        </Revele>
      </Section>

      <Section
        label="04 — Ce que ça coûte"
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
        label="05 — Ce que je referais autrement"
        titre={
          <>
            Trois choses que j’ai <span className="serif">apprises à la dure.</span>
          </>
        }
      >
        <Revele className="tb-texte">
          <p>
            J’ai passé des semaines sur les modèles avant de comprendre que le
            commerçant se moque du style. Ce qu’il veut, c’est voir arriver la
            commande et savoir ce qu’il a encaissé. Les modèles que j’ajoute
            aujourd’hui mettent la commande au centre et le décor autour.
          </p>
          <p>
            J’ai laissé trop de réglages. Quelqu’un qui hésite entre dix options
            n’en choisit aucune : il ferme l’onglet et rappelle son neveu.
          </p>
          <p>
            Et j’ai appris à écrire un prix une seule fois par page. Trois
            arguments valent moins qu’un chiffre clair.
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
