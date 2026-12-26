import { site, lienContact } from "@/content/site";
import { Revele } from "@/components/site/Revele";
import { Section } from "@/components/site/Section";
import { Bouton } from "@/components/site/Bouton";
import { JsonLd } from "@/components/site/JsonLd";
import { servicePage, filAriane } from "@/content/donnees-structurees";

export const metadata = {
  title: "Agent IA pour votre entreprise — sur devis",
  description:
    "Un agent IA branché sur votre activité et sur vos outils : il répond sur le site, WhatsApp ou par e-mail, prend les demandes, déplace un rendez-vous, publie une fiche. Ce qu’il a le droit de faire est fixé avec vous, sur devis.",
  alternates: { canonical: "/services/agent-ia/" },
};

const capacites = [
  {
    titre: "Réponses aux questions courantes",
    texte:
      "Horaires, tarifs, prestations, zones desservies : il répond à partir des informations que vous lui donnez. Rien d’inventé.",
  },
  {
    titre: "Prise de rendez-vous et de demandes de devis",
    texte:
      "Il pose les bonnes questions, et la demande vous arrive complète, avec le résumé de l’échange et les coordonnées.",
  },
  {
    titre: "Tri des demandes",
    texte:
      "Une question simple, une urgence, un client déjà connu : il classe et vous prévient seulement quand c’est utile.",
  },
  {
    titre: "Relances automatiques",
    texte:
      "Un devis sans réponse, un rendez-vous à confirmer, une demande oubliée : il reprend la conversation de lui-même.",
  },
  {
    titre: "Vous gardez la main",
    texte:
      "Vous fixez ce qu’il peut dire et faire, et vous voyez toutes les conversations. Dès que le sujet devient délicat, il vous passe la main.",
  },
];

// Ce que ça donne dans la semaine : la phrase reçue, et le geste qui suit.
// Aucune scène ne décrit autre chose que ce que l’espace de gestion sait faire
// quand un agent y est branché (déplacer un rendez-vous, publier après accord,
// ajouter une fermeture, poser un rendez-vous avec confirmation).
const cas = [
  {
    titre: "« Je ne peux plus jeudi, plutôt vendredi ? »",
    texte:
      "Un client écrit sur WhatsApp. L’agent regarde les créneaux libres de votre agenda, déplace le rendez-vous et lui envoie la confirmation. Vous n’avez rien touché.",
  },
  {
    titre: "« Ajoute le nouveau soin sur le site »",
    texte:
      "Vous lui donnez le nom, la durée, le prix. Il prépare la prestation ou l’article, vous montre ce qui va être mis en ligne et attend votre oui pour publier.",
  },
  {
    titre: "« Je suis fermé la semaine prochaine »",
    texte:
      "Il ajoute la fermeture à vos horaires. Les créneaux de ces jours disparaissent du site : plus personne ne réserve dessus.",
  },
  {
    titre: "« Vous avez de la place vendredi matin ? »",
    texte:
      "Un client demande un rendez-vous par message. L’agent propose les créneaux libres, pose le rendez-vous dans l’agenda et envoie la confirmation.",
  },
];

const branche = [
  {
    titre: "Votre site",
    texte: "Le formulaire de contact et les questions fréquentes.",
  },
  {
    titre: "WhatsApp",
    texte:
      "Les clients écrivent comme d’habitude sur votre numéro ; l’agent répond ou prépare la réponse.",
  },
  {
    titre: "Votre boîte e-mail",
    texte: "Il lit les demandes, répond aux simples et vous alerte pour le reste.",
  },
  {
    titre: "Google Agenda",
    texte: "Il propose les créneaux libres, et pose le rendez-vous à la bonne place.",
  },
];

// Les garde-fous de l’accès MCP, vérifiés dans l’espace de gestion : un niveau
// de droits par agent, un historique des écritures, une clé révocable, et
// l’accord demandé dans la conversation avant un geste sensible.
const gardeFous = [
  "Des droits par agent : lecture seule, brouillons, ou accès complet.",
  "Chaque écriture laisse une ligne dans l’historique : la date, le geste, ce qui a changé.",
  "Une clé par agent. Le jour où vous coupez l’accès, la clé ne répond plus.",
  "Avant un geste sensible, l’agent demande votre accord dans la conversation.",
];

const demande = [
  "Vos informations à jour : tarifs, horaires, prestations, réponses types",
  "Un numéro WhatsApp — le vôtre, ou un numéro dédié",
  "L’outil sur lequel l’agent doit agir : votre agenda, votre boîte e-mail, ou l’espace de gestion que je mets en place",
  "Un échange de 30 minutes pour fixer ce qu’il peut dire, et ce qu’il ne dit pas",
];

export default function Page() {
  return (
    <>
      <JsonLd
        donnees={servicePage({
          chemin: "/services/agent-ia/",
          nom: "Agent IA",
          chapeau: metadata.description,
        })}
      />
      <JsonLd
        donnees={filAriane([
          { nom: "Accueil", chemin: "/" },
          { nom: "Offres", chemin: "/#offres" },
          { nom: "Agent IA", chemin: "/services/agent-ia/" },
        ])}
      />
      <section className="entete-page">
        <div className="wrap">
          <Revele as="p" className="label">
            Offre · Agent IA
          </Revele>
          <Revele as="h1" delai={60}>
            Un agent qui répond{" "}
            <span className="serif">à votre place.</span>
          </Revele>
          <Revele as="p" delai={120} className="lead">
            Un agent IA au service de votre activité : il répond à vos clients
            sur le site, sur WhatsApp ou par e-mail, recueille les demandes et
            vous passe la main dès qu’un humain est nécessaire.
          </Revele>
          <Revele delai={160} className="btn-row entete-actions">
            <Bouton
              href={lienContact("Agent IA — prise de contact")}
              variante="solid"
            >
              Parler de mon projet
            </Bouton>
            <Bouton href={site.telephoneHref} variante="ghost">
              Appeler le {site.telephone}
            </Bouton>
          </Revele>
        </div>
      </section>

      <Section
        id="capacites"
        label="Ce qu’il fait"
        titre={
          <>
            Ce qu’il prend en charge,{" "}
            <span className="serif">et ce qu’il laisse.</span>
          </>
        }
        chapo="Il s’en tient à ce que vous lui avez appris, rien de plus. Cinq rôles, et une limite : il ne décide jamais à votre place."
      >
        <ul className="changements">
          {capacites.map((c) => (
            <li key={c.titre}>
              <h3>{c.titre}</h3>
              <p>{c.texte}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="cas-concrets"
        label="Cas concrets"
        titre={
          <>
            Un client écrit,{" "}
            <span className="serif">l’agent s’en occupe.</span>
          </>
        }
        chapo="Ce qu’on vous écrit, et ce que l’agent fait en retour."
      >
        <ul className="trouve">
          {cas.map((c, i) => (
            <Revele as="li" key={c.titre} delai={i * 50}>
              <h3>{c.titre}</h3>
              <p>{c.texte}</p>
            </Revele>
          ))}
        </ul>
      </Section>

      <Section
        id="branche"
        label="Comment il est branché"
        titre={
          <>
            Là où vos clients <span className="serif">vous écrivent déjà.</span>
          </>
        }
        chapo="Rien à changer à vos habitudes : il se connecte aux outils que vous utilisez déjà."
      >
        <ul className="changements">
          {branche.map((b) => (
            <li key={b.titre}>
              <h3>{b.titre}</h3>
              <p>{b.texte}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="mcp"
        label="Branché sur vos outils"
        titre={
          <>
            Un agent qui agit{" "}
            <span className="serif">dans vos outils.</span>
          </>
        }
        chapo="Pour répondre aux questions, il lui suffit de ce que vous lui donnez. Pour agir, il lui faut un accès à votre logiciel : c’est le rôle de MCP (Model Context Protocol), un standard ouvert qui relie un assistant IA à un outil. Je l’ai branché sur mon propre espace de gestion."
      >
        <ul className="signes">
          {gardeFous.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
        <Revele className="cas" style={{ marginTop: "30px" }}>
          <p className="cas-contexte">
            Mon espace de gestion : il tient les rendez-vous, les prestations,
            les articles et les messages de mon site de prise de rendez-vous.
          </p>
          <dl>
            <div>
              <dt>Avant</dt>
              <dd>
                Chaque modification se faisait écran par écran, à la main : une
                prestation, un article, un rendez-vous, une fermeture.
              </dd>
            </div>
            <div>
              <dt>Ce qui a été fait</dt>
              <dd>
                Un accès MCP ajouté à l’espace. L’agent y lit et y écrit :
                prestations, articles, horaires, rendez-vous, réponses aux
                messages.
              </dd>
            </div>
            <div>
              <dt>Aujourd’hui</dt>
              <dd>
                Un agent branché sur cet accès déplace un rendez-vous, prépare
                ou publie une fiche, répond à un message. Chaque action reste
                dans l’historique.
              </dd>
            </div>
          </dl>
        </Revele>
      </Section>

      <Section
        id="demande"
        label="Ce que ça demande"
        titre={
          <>
            Ce qu’il faut <span className="serif">pour démarrer.</span>
          </>
        }
      >
        <ul className="signes">
          {demande.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <Revele as="p" className="aide" style={{ marginTop: "22px" }}>
          Tarif sur devis, après ce premier échange : tout dépend de ce que
          vous recevez comme messages et de ce que vous voulez cesser de faire
          à la main.
        </Revele>
        <div className="btn-row" style={{ marginTop: "26px" }}>
          <Bouton
            href={lienContact("Agent IA — prise de contact")}
            variante="solid"
          >
            Parler de mon projet
          </Bouton>
          <Bouton href={site.whatsappLien} variante="ghost">
            WhatsApp
          </Bouton>
        </div>
      </Section>
    </>
  );
}
