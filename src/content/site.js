// Identité, contact, navigation. Une seule source pour tout le site.
// Aucune donnée ici n'est inventée : téléphone et e-mail viennent du site
// actuel (mentions légales) et de la maquette validée.

export const site = {
  nom: "Killian Lecrut",
  metier: "Développeur web indépendant",
  lieu: "Guadeloupe",
  zone: "Guadeloupe et à distance, partout en France",
  email: "killian.lecrut@gmail.com",
  telephone: "06 41 97 03 83",
  telephoneHref: "tel:+33641970383",
  // Même numéro que ci-dessus : aucun second numéro n'existe.
  whatsapp: "https://wa.me/33641970383",
  linkedin: "https://www.linkedin.com/in/killian-lecrut-a80336176/",
  malt: "https://www.malt.fr/profile/killianlecrut",
  tiBoutik: "https://ti-boutik.fr",
  url: "https://killian-lecrut.com",
  titre:
    "Killian Lecrut — développeur web indépendant en Guadeloupe",
  description:
    "Sites vitrines, réservation en ligne et boutiques pour les indépendants et les petites structures. Je conçois et je code moi-même chaque site, depuis la Guadeloupe.",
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
