import { site } from "@/content/site";
import { Revele } from "@/components/site/Revele";
import { Section } from "@/components/site/Section";
import { ContactForm } from "@/components/site/ContactForm";
import { JsonLd } from "@/components/site/JsonLd";
import { filAriane } from "@/content/donnees-structurees";

export const metadata = {
  title: "Contact",
  description:
    "Un appel de 30 minutes, un message, ou WhatsApp : dites-moi ce qui vous embête aujourd’hui. Réponse par Killian lui-même.",
  alternates: { canonical: "/contact/" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        donnees={filAriane([
          { nom: "Accueil", chemin: "/" },
          { nom: "Contact", chemin: "/contact/" },
        ])}
      />
      <section className="entete-page">
        <div className="wrap">
          <Revele as="p" className="label">
            Contact
          </Revele>
          <Revele as="h1" delai={60}>
            Dites-moi ce qui vous{" "}
            <span className="serif">manque aujourd’hui.</span>
          </Revele>
          <Revele as="p" delai={120} className="lead">
            Réservation, commande, ou simplement une adresse nette et à jour :
            deux phrases suffisent pour commencer.
          </Revele>
        </div>
      </section>

      <Section entete={false}>
        <div className="fiche">
          <div className="corps">
            <Revele>
              <h2 style={{ marginTop: 0 }}>Par message</h2>
              <p>
                Ce formulaire arrive directement dans ma boîte. Vous n’êtes pas
                inscrit à une liste, et vos informations ne servent qu’à vous
                répondre.
              </p>
              <ContactForm />
            </Revele>
          </div>

          <Revele delai={80} className="carte-prix">
            <p className="label">Plus direct</p>
            <div className="coordonnees" style={{ marginTop: "14px" }}>
              <a href={site.whatsappLien} target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M21 12a9 9 0 01-13.4 7.9L3 21l1.2-4.4A9 9 0 1121 12z" />
                </svg>
                WhatsApp — {site.whatsappNumero}
              </a>
              <a href={site.telephoneHref}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M5 4h4l2 5-2.5 1.5a12 12 0 006 6L16 14l5 2v4a2 2 0 01-2 2A16 16 0 014 6a2 2 0 011-2z" />
                </svg>
                Appel — {site.telephone}
              </a>
              <a href={`mailto:${site.email}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M3 6h18v12H3zM3 7l9 6 9-6" />
                </svg>
                {site.email}
              </a>
            </div>

            <p className="delai" style={{ marginTop: "18px" }}>
              {site.lieu}. Je travaille à distance partout en France hexagonale, et je
              réponds moi-même, du lundi au vendredi.
            </p>
          </Revele>
        </div>
      </Section>
    </>
  );
}
