// Les trois offres et l'abonnement. Prix et contenus : brief validé du 27/11.
// Rien d'autre n'est annoncé ici.

export const offres = [
  {
    id: "vitrine",
    rang: "01",
    famille: "Vitrine",
    nom: "Site vitrine",
    prixPrefixe: "Dès",
    prix: "500 €",
    accroche: "Pour un métier, un cabinet, un atelier.",
    inclus: [
      "5 pages sur-mesure",
      "Vous êtes trouvé sur Google",
      "Contact direct",
      "Vous modifiez vous-même ? 2 h de formation en option",
    ],
    exemple: null,
    href: "/services/site-vitrine",
    cta: "Voir le détail",
    sombre: false,
  },
  {
    id: "reservation",
    rang: "02",
    famille: "Agenda",
    nom: "Site de réservation",
    prixPrefixe: null,
    prix: "Sur devis",
    accroche: "L’exemple : Terrasigne.",
    inclus: [
      "Prise de rendez-vous en ligne",
      "Agenda synchronisé avec le vôtre",
      "Emails de confirmation et de rappel",
      "Paiement en ligne possible",
    ],
    exemple: "terrasigne.fr",
    href: "/services/site-de-reservation",
    cta: "Voir le détail",
    sombre: true,
  },
  {
    id: "boutique",
    rang: "03",
    famille: "Boutique",
    nom: "Boutique en ligne",
    prixPrefixe: "Dès",
    prix: "800 €",
    accroche: "L’exemple : Mimosa. Acompte à la commande.",
    inclus: [
      "Catalogue",
      "Panier",
      "Paiement en ligne ou commande WhatsApp",
      "Retrait ou livraison",
    ],
    exemple: "mim0sa.fr",
    href: "/services/boutique-en-ligne",
    cta: "Voir le détail",
    sombre: false,
  },
];

export const abonnement = {
  kicker: "L’abonnement",
  titre: "150 € par an, et vous n’avez plus à y penser.",
  points: [
    "Hébergement et nom de domaine",
    "Sécurité et sauvegardes",
    "Petites modifications : vous m’envoyez un message",
  ],
  note: "La première année est incluse dans le prix du site.",
};

/** Détail par offre, pour les pages /services/*. */
export const detailsOffres = {
  vitrine: {
    id: "vitrine",
    nom: "Site vitrine",
    chemin: "/services/site-vitrine/",
    minPrice: 500,
    prix: "Dès 500 €",
    chapeau:
      "Un site clair, rapide, qui répond aux questions qu’on vous pose au téléphone : ce que vous faites, où, combien, et comment vous joindre.",
    inclus: [
      "5 pages : accueil, ce que vous faites, à propos, contact, mentions légales",
      "Mobile d’abord : la majorité des visites viennent du téléphone",
      "Référencement local de base : titres, descriptions, fiche Google, plan du site",
      "Formulaire de contact qui arrive dans votre boîte mail",
      "Mise en ligne, nom de domaine et HTTPS",
      "La première année d’hébergement",
    ],
    delai:
      "On cale une date de livraison ensemble au démarrage du projet.",
    exemples: ["Univers Clean", "Cabinet Mérieux", "Lea Sgiaravello"],
    faits: [
      "Un seul interlocuteur, du premier appel à la mise en ligne",
      "Les textes sont écrits avec vous, à partir de vos informations",
      "Le code et le nom de domaine sont à votre nom",
    ],
  },
  boutique: {
    id: "boutique",
    nom: "Boutique en ligne",
    chemin: "/services/boutique-en-ligne/",
    minPrice: 800,
    prix: "Dès 800 €",
    chapeau:
      "Vos produits en ligne, un panier, et des commandes qui arrivent sans que vous ayez à recopier quoi que ce soit.",
    inclus: [
      "Catalogue avec photos, prix et disponibilités",
      "Panier et commande",
      "Paiement en ligne (Stripe) ou commande envoyée sur WhatsApp",
      "Acompte possible à la commande",
      "Retrait sur place ou livraison",
      "Espace commerçant pour ouvrir et fermer les produits",
    ],
    delai: "On cale une date de livraison ensemble au démarrage du projet.",
    exemples: ["Mimosa", "Ti-Boutik"],
    faits: [
      "Vous gardez la main sur vos prix et vos disponibilités",
      "Un espace simple pour ajouter, retirer ou épuiser un produit",
      "Les commandes arrivent avec leur récapitulatif, sans recopie",
    ],
  },
  reservation: {
    id: "reservation",
    nom: "Site de réservation",
    chemin: "/services/site-de-reservation/",
    // Pas de prix : la prestation est sur devis, on n'invente rien.
    prix: "Sur devis",
    description:
      "Site de prise de rendez-vous en ligne relié à votre agenda : créneaux, emails de confirmation et de rappel, paiement possible. Prix sur devis après un appel de 30 minutes.",
    chapeau:
      "Vos créneaux en ligne, votre agenda à jour, et des rendez-vous qui se prennent sans que vous décrochiez le téléphone.",
    inclus: [
      "Choix de la prestation, de la durée et du créneau",
      "Synchronisation avec votre agenda existant",
      "Emails de confirmation, de rappel, de déplacement et d’annulation",
      "Page praticienne pour déplacer ou annuler un rendez-vous",
      "Paiement en ligne ou acompte, selon votre activité",
    ],
    delai: "À cadrer ensemble : tout dépend de votre agenda et de vos règles.",
    exemples: ["Terrasigne"],
    faits: [
      "Vous gardez la main : les règles de délai et d’annulation sont les vôtres",
      "Aucun double rendez-vous : la disponibilité est lue dans votre agenda",
      "Un rendez-vous déplacé prévient la personne concernée",
    ],
  },
};
