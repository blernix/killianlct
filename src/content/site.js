// Identité, contact, navigation. Une seule source pour tout le site.
// Aucune donnée ici n'est inventée : téléphone et e-mail viennent du site
// actuel (mentions légales) et de la maquette validée.

export const site = {
  nom: "Killian Lecrut",
  metier: "Développeur web indépendant",
  lieu: "Guadeloupe",
  zone: "Guadeloupe et à distance, partout en France",
  email: "contact@killian-lecrut.com",
  // Deux numéros, deux usages : WhatsApp pour écrire, le fixe guadeloupéen pour
  // appeler. Ne pas les confondre à l'affichage.
  whatsappNumero: "06 41 97 03 83",
  whatsapp: "https://wa.me/33641970383",
  // Lien réellement posé sur les boutons : message prérempli, utile au premier
  // contact (d'où vient la personne et pourquoi elle écrit).
  whatsappLien:
    "https://wa.me/33641970383?text=" +
    encodeURIComponent(
      "Bonjour Killian, je vous contacte depuis killian-lecrut.com : "
    ),
  telephone: "+590 691 24 48 57",
  telephoneHref: "tel:+590691244857",
  // Adresse d'enregistrement de la société (mentions légales). Le
  // positionnement commercial reste la Guadeloupe.
  adresseLegale: "Cesson, France",
  linkedin: "https://www.linkedin.com/in/killian-lecrut-a80336176/",
  malt: "https://www.malt.fr/profile/killianlecrut",
  tiBoutik: "https://ti-boutik.fr",
  tiBoutikModeles: "https://ti-boutik.fr/modeles",
  url: "https://killian-lecrut.com",
  titre:
    "Killian Lecrut — développeur web indépendant en Guadeloupe",
  description:
    "Sites vitrines, boutiques en ligne, prise de rendez-vous et outils sur mesure pour les artisans, les commerçants et les indépendants. Écrits et codés en Guadeloupe.",
};

export const navigation = [
  { href: "/realisations", label: "Réalisations" },
  { href: "/services/site-vitrine", label: "Offres" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

/** Lien de prise de contact, pré-rempli quand on sait d'où vient le clic. */
export function lienContact(sujet = "Mon site — prise de contact") {
  return `/contact?sujet=${encodeURIComponent(sujet)}`;
}
