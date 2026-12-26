// Données structurées (JSON-LD) du site, en un seul endroit.
//
// Règle : chaque bloc généré ici doit décrire du texte RÉELLEMENT affiché sur la
// page. Une FAQ balisée reprend les questions/réponses de src/content/faq.js,
// mot pour mot — c'est le même objet qui alimente l'affichage et le balisage.
//
// Un seul Person sur tout le site : celui du layout.
import { site } from "./site";

const BASE = site.url;

/** Person — identité unique du site, reprise comme `provider` par les Service. */
export const personne = {
  "@type": "Person",
  "@id": `${BASE}/#personne`,
  name: site.nom,
  jobTitle: site.metier,
  description: site.description,
  url: BASE,
  email: site.email,
  telephone: "+590 691 24 48 57",
  // Siège de l'entreprise (Cesson) ; la zone d'activité est la Guadeloupe et la
  // France, déclarée séparément dans areaServed.
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cesson",
    addressCountry: "FR",
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Guadeloupe" },
    { "@type": "Country", name: "France" },
  ],
  knowsAbout: [
    "Création de site vitrine",
    "E-commerce",
    "Prise de rendez-vous en ligne",
    "Référencement local",
    "Hébergement de sites",
    "Agents IA et intégration MCP",
  ],
  sameAs: [site.linkedin, site.malt],
};

/** Le graphe du layout : un seul @context, une seule Person. */
export function grapheGlobal() {
  return {
    "@context": "https://schema.org",
    "@graph": [personne],
  };
}

/** FAQPage — `items` doit être la liste affichée (mêmes objets). */
export function faqPage(items, urlPage) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${BASE}${urlPage}#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.reponse,
      },
    })),
  };
}

/**
 * Service — une page d'offre.
 * Prix : `minPrice` seulement quand un prix de départ est affiché. La
 * réservation est « sur devis » : aucune offre chiffrée, le devis est écrit
 * dans la description.
 */
export function servicePage(offre) {
  const url = `${BASE}${offre.chemin}`;
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: offre.nom,
    serviceType: offre.nom,
    description: offre.description || offre.chapeau,
    url,
    provider: { "@id": `${BASE}/#personne` },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Guadeloupe" },
      { "@type": "Country", name: "France" },
    ],
  };

  if (offre.minPrice) {
    service.offers = {
      "@type": "Offer",
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: offre.minPrice,
        priceCurrency: "EUR",
        valueAddedTaxIncluded: true,
      },
      url,
    };
  }

  return service;
}

/** BreadcrumbList — fil d'Ariane des pages intérieures. */
export function filAriane(elements) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: elements.map((element, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: element.nom,
      item: `${BASE}${element.chemin}`,
    })),
  };
}

/** BlogPosting — un article, avec sa date de modification réelle. */
export function article(articleData, urlPage) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${BASE}${urlPage}#article`,
    headline: articleData.title,
    description: articleData.excerpt,
    datePublished: articleData.date,
    dateModified: articleData.updated || articleData.date,
    author: { "@id": `${BASE}/#personne` },
    publisher: { "@id": `${BASE}/#personne` },
    mainEntityOfPage: `${BASE}${urlPage}`,
    inLanguage: "fr-FR",
    /* Google demande une image pour un article : sans elle, pas d'aperçu riche.
       On prend celle de l'article, sinon la carte de partage du site. */
    image: articleData.featuredImage
      ? `${BASE}${articleData.featuredImage}`
      : `${BASE}/og-image.jpg`,
    ...(articleData.tags && articleData.tags.length
      ? { keywords: articleData.tags.join(", ") }
      : {}),
  };
}
