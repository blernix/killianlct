import { site, lienContact } from "@/content/site";
import { Revele } from "@/components/site/Revele";
import { Section } from "@/components/site/Section";
import { Bouton } from "@/components/site/Bouton";

export const metadata = {
  title: "Agent IA pour votre entreprise — sur devis",
  description:
    "Un agent IA branché sur votre activité : il répond à vos clients sur le site, WhatsApp ou par e-mail, prend les demandes, relance. Périmètre défini ensemble, sur devis.",
  alternates: { canonical: "/services/agent-ia/" },
};

const capacites = [
  {
    titre: "Il répond, à toute heure.",
    texte:
      "Horaires, tarifs, prestations, zones desservies : il répond à partir de vos informations — celles que vous lui donnez, pas d’invention.",
  },
  {
    titre: "Il prend les demandes.",
    texte:
      "Rendez-vous ou devis : il pose les bonnes questions, et la demande vous arrive complète, avec le résumé de l’échange et les coordonnées.",
  },
  {
    titre: "Il fait le tri.",
    texte:
      "Une question simple, une urgence, un client déjà connu : il range les demandes et vous prévient seulement quand c’est utile.",
  },
  {
    titre: "Il relance.",
    texte:
      "Un devis sans réponse, un rendez-vous à confirmer, une demande oubliée : il reprend la conversation tout seul.",
  },
  {
    titre: "Vous gardez la main.",
    texte:
      "Vous fixez ce qu’il peut dire et faire. Vous voyez toutes les conversations. Dès que c’est délicat, il passe la main à un humain.",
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

const demande = [
  "Vos informations à jour : tarifs, horaires, prestations, réponses types",
  "Un numéro WhatsApp — le vôtre, ou un numéro dédié",
  "Un échange de 30 minutes pour fixer son périmètre : ce qu’il peut dire, ce qu’il ne dit pas",
];

export default function Page() {
  return (
    <>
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
            Un assistant IA branché sur votre activité : il répond aux questions
            de vos clients sur votre site, WhatsApp ou par e-mail, prend les
            demandes — et vous passe la main quand il faut.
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
        chapo="Il fait ce qu’on lui apprend, rien de plus. Cinq choses concrètes, et une limite : il ne décide jamais à votre place."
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
        id="branche"
        label="Comment il est branché"
        titre={
          <>
            Là où vos clients <span className="serif">vous écrivent déjà.</span>
          </>
        }
        chapo="Pas besoin de tout changer : il se pose sur les outils que vous utilisez déjà."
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
        id="demande"
        label="Ce que ça demande"
        titre={
          <>
            Trois choses, <span className="serif">et c’est parti.</span>
          </>
        }
      >
        <ul className="signes">
          {demande.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <Revele as="p" className="aide" style={{ marginTop: "22px" }}>
          Tarif sur devis, après ce premier échange. Un agent IA ne s’achète
          pas sur étagère : tout dépend de ce que vous recevez comme messages
          et de ce que vous voulez arrêter de faire à la main.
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
