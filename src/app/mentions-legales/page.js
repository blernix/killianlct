import { site } from "@/content/site";
import { Revele } from "@/components/site/Revele";
import { Section } from "@/components/site/Section";
import { JsonLd } from "@/components/site/JsonLd";
import { filAriane } from "@/content/donnees-structurees";

export const metadata = {
  title: "Mentions légales",
  description:
    "Éditeur, hébergeur et informations légales du site killian-lecrut.com.",
  alternates: { canonical: "/mentions-legales/" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        donnees={filAriane([
          { nom: "Accueil", chemin: "/" },
          { nom: "Mentions légales", chemin: "/mentions-legales/" },
        ])}
      />
      <section className="entete-page">
        <div className="wrap">
          <Revele as="p" className="label">
            Informations légales
          </Revele>
          <Revele as="h1" delai={60}>
            Mentions <span className="serif">légales</span>
          </Revele>
        </div>
      </section>

      <Section entete={false} serre>
        <div className="legal">
          <h2>Éditeur du site</h2>
          <p>
            Le site <strong>killian-lecrut.com</strong> est édité par Killian
            Lecrut, entrepreneur individuel.
          </p>
          <ul>
            <li>Raison sociale : KIKIDEV</li>
            <li>Forme juridique : entrepreneur individuel</li>
            <li>SIREN : 922 893 169</li>
            <li>SIRET : 922 893 169 00016</li>
            <li>N° TVA : FR80922893169</li>
            <li>Code APE : 62.01Z — programmation informatique</li>
            <li>
              Adresse d’enregistrement : Cesson, France (l’activité est exercée
              depuis la Guadeloupe)
            </li>
            <li>
              Email : <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              Téléphone (appels) :{" "}
              <a href={site.telephoneHref}>{site.telephone}</a>
            </li>
            <li>
              WhatsApp :{" "}
              <a href={site.whatsappLien} target="_blank" rel="noopener noreferrer">
                {site.whatsappNumero}
              </a>
            </li>
          </ul>

          <h2>Directeur de publication</h2>
          <p>
            Killian Lecrut, en sa qualité d’entrepreneur individuel.
          </p>

          <h2>Hébergement</h2>
          <p>Le site est hébergé par :</p>
          <ul>
            <li>Hébergeur : Hostinger International Ltd.</li>
            <li>
              Adresse : 61 Lordou Vironos Street, 6023 Larnaca, Chypre
            </li>
            <li>Serveur : France</li>
            <li>
              Site web :{" "}
              <a href="https://www.hostinger.fr" target="_blank" rel="noopener noreferrer">
                www.hostinger.fr
              </a>
            </li>
          </ul>

          <h2>Propriété intellectuelle</h2>
          <p>
            Les textes, les illustrations et le code de ce site sont la propriété
            de Killian Lecrut, sauf mention contraire. Les captures d’écran des
            sites présentés restent la propriété de leurs propriétaires
            respectifs : elles sont montrées ici en tant que réalisations.
          </p>

          <h2>Responsabilité</h2>
          <p>
            Les informations publiées sur ce site sont données de bonne foi et
            peuvent évoluer. Les prix indiqués sont des prix de départ : chaque
            projet fait l’objet d’un devis qui les précise. Ce site contient des
            liens vers des sites tiers, dont le contenu n’est pas sous ma
            responsabilité.
          </p>

          <h2>Données personnelles</h2>
          <p>
            Le traitement des données est décrit dans la{" "}
            <a href="/confidentialite">politique de confidentialité</a>.
          </p>

          <h2>Sous-traitants</h2>
          <ul>
            <li>
              <strong>Hostinger International Ltd.</strong> — hébergement du site
              et du serveur, données dans l’Union européenne.
            </li>
            <li>
              <strong>Brevo (Sendinblue SAS)</strong> — acheminement des emails
              du formulaire de contact, hébergement dans l’Union européenne.
            </li>
            <li>
              <strong>Umami</strong> — mesure d’audience auto-hébergée sur mon
              serveur, sans cookie.
            </li>
          </ul>

          <p className="maj">Dernière mise à jour : novembre 2026.</p>
        </div>
      </Section>
    </>
  );
}
