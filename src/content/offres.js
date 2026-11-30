// Les trois offres, l'abonnement, et le détail des pages /services/*.
// Situations "avant" fournies par Killian le 28/11 — on ne décrit que ce qui a existé.
// Aucune promesse de position, de délai, ni de résultat chiffré.
// `faits` et `delai` restent pour compatibilité avec le gabarit actuel ; les nouveaux
// blocs (situation, changement, cas, pourQui, pasPourQui, attendus) attendent leur rendu.

export const offres = [
  {
    id: "vitrine",
    rang: "01",
    famille: "Vitrine",
    nom: "Site vitrine",
    prixPrefixe: "Dès",
    prix: "500 €",
    accroche: "Pour être trouvé, et répondre avant le premier appel.",
    inclus: [
      "Les pages qu’il faut, écrites avec vous",
      "Lisible et rapide sur téléphone",
      "Vos pages et votre fiche Google prêtes à être trouvées",
      "Formulaire de contact qui arrive dans votre boîte",
    ],
    exemple: null,
    href: "/services/site-vitrine",
    cta: "En savoir plus",
    sombre: false,
  },
  {
    id: "boutique",
    rang: "02",
    famille: "Boutique",
    nom: "Boutique en ligne",
    prixPrefixe: "Dès",
    prix: "800 €",
    accroche: "Les commandes arrivent écrites, pas au téléphone.",
    inclus: [
      "Vos produits, avec photos et disponibilités",
      "Panier et commande",
      "Paiement en ligne ou commande WhatsApp",
      "Acompte possible à la commande",
    ],
    exemple: "mim0sa.fr",
    href: "/services/boutique-en-ligne",
    cta: "En savoir plus",
    sombre: true,
  },
  {
    id: "reservation",
    rang: "03",
    famille: "Agenda",
    nom: "Prise de rendez-vous",
    prixPrefixe: null,
    prix: "Sur devis",
    accroche: "Vos rendez-vous se prennent sans que vous décrochiez.",
    inclus: [
      "Prise de rendez-vous en ligne, autant de créneaux que nécessaire",
      "Agenda synchronisé avec le vôtre",
      "Emails de confirmation, rappel et annulation",
      "Paiement en ligne possible",
    ],
    exemple: "terrasigne.fr",
    href: "/services/prise-de-rendez-vous",
    cta: "En savoir plus",
    sombre: false,
  },
];

export const abonnement = {
  kicker: "Hébergement",
  titre: "150 € par an, et vous n’avez plus à y penser.",
  points: [
    "Hébergement et nom de domaine",
    "Sécurité et sauvegardes",
    "Petites modifications : vous m’envoyez un message",
  ],
  note: "La première année est incluse. Le code et le domaine restent à vous.",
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
      "Le site qui répond aux questions qu’on vous pose vingt fois par semaine : ce que vous faites, où, combien, et comment vous joindre. Sur un téléphone, sans zoomer.",
    situation: {
      titre: "Ce qui se passe aujourd’hui",
      texte:
        "Vous êtes recommandé de bouche à oreille, et la personne qui vous cherche tombe sur une page Facebook à moitié remplie, sur un site fait il y a huit ans, ou sur rien du tout. Elle appelle pour poser des questions auxquelles une page aurait répondu.",
      signes: [
        "Votre site ne s’affiche pas correctement sur un téléphone",
        "Vous n’apparaissez pas quand on cherche votre métier et votre ville",
        "Vous répétez les mêmes informations au téléphone, chaque jour",
      ],
    },
    changement: [
      {
        titre: "Il est là quand vous ne l’êtes pas",
        texte:
          "Le bouche-à-oreille s’arrête à une personne. Un site continue de répondre le soir, le week-end, pendant que vous travaillez.",
      },
      {
        titre: "Il répond avant qu’on vous appelle",
        texte:
          "Horaires, tarifs, zone, délais : ce qu’on vous demande vingt fois par semaine est écrit. Chaque question réglée est un appel que vous ne décrochez pas.",
      },
      {
        titre: "Il filtre les demandes",
        texte:
          "Celui qui appelle après avoir lu le site sait déjà ce qu’il veut. Vous passez moins de temps à expliquer, plus à travailler.",
      },
    ],
    /* Ce qu'on trouve sur le site — pas ce que je fais, ce que le visiteur lit. */
    contenu: [
      {
        titre: "Une phrase qui dit ce que vous faites, pour qui et où",
        texte: "Si le visiteur doit chercher, il est déjà parti.",
      },
      {
        titre: "Des photos de votre travail, pas de banque d’images",
        texte:
          "C’est la différence entre « il dit qu’il fait ça » et « il le fait ».",
      },
      {
        titre: "Le concret : tarifs, horaires, zone, délais",
        texte:
          "Les quatre questions qu’on vous pose au téléphone, écrites une fois pour toutes.",
      },
      {
        titre: "Votre visage, et deux lignes sur vous",
        texte: "On achète à quelqu’un, pas à une enseigne.",
      },
      {
        titre: "Comment vous joindre, sans réfléchir",
        texte:
          "Téléphone, WhatsApp, formulaire, l’adresse — visibles, tout de suite.",
      },
    ],
    /* Le prix se raconte : c'est un ordre de grandeur, pas un forfait. */
    orientation: {
      texte: "Vous vendez des produits ? Une boutique va plus loin qu’une vitrine : commandes, paiement, livraison.",
      href: "/services/boutique-en-ligne",
      libelle: "Voir la boutique en ligne",
    },
    prixChapo:
      "Ce n’est pas un forfait. C’est un point de départ, discuté avec vous.",
    prixTexte: [
      "500 €, c’est un ordre de grandeur pour un site vitrine. Le prix dépend de votre activité et de ce que le site doit faire : le nombre de pages, les photos, les textes, ce que vos clients doivent pouvoir faire dessus. Il peut descendre, pour un site simple. Il peut monter, pour un projet plus large.",
      "On le décide ensemble : un appel, vos objectifs, vos contraintes, ce que vous voulez dire. Je vous envoie ensuite un devis détaillé, poste par poste — sans surprise au milieu du chantier.",
    ],
    inclus: [
      "Autant de pages que le site en a besoin — le devis les liste une par une",
      "Mise en page pensée pour le téléphone, pas seulement réduite à l’écran",
      "Bases de référencement local : titres, descriptions, fiche Google, plan du site",
      "Formulaire de contact qui arrive dans votre boîte mail",
      "Mise en ligne, nom de domaine et certificat HTTPS",
      "La première année d’hébergement",
    ],
    cas: {
      client: "Univers Clean",
      contexte:
        "Univers Clean, entreprise de nettoyage en Seine-et-Marne. Il avait fait son site lui-même, sur Wix, quelques années plus tôt. Sur son ordinateur, ça tenait debout. Dans la main d’un client, c’était autre chose : le texte débordait, les boutons se touchaient, et sur Google, il n’existait pas.",
      avant:
        "Un site fait maison, joli sur l’écran d’ordinateur, illisible sur un téléphone. Rien de posé pour être trouvé.",
      fait:
        "On a tout repris ensemble : l’ordre des pages, les textes, les photos, la version téléphone. Et les bases propres — titres, descriptions, fiche Google.",
      apres:
        "Un site qu’il envoie maintenant sans hésiter, qui se lit dans la main, et qui tient debout sans être retouché chaque semaine.",
    },
    exemples: ["Univers Clean", "Cabinet Mérieux", "Lea Sgiaravello"],
    pourQui: [
      "Vous démarrez une activité et vous n’avez rien en ligne",
      "Vous reprenez une entreprise et son ancien site",
      "Votre site date et ne se lit pas sur un téléphone",
    ],
    pasPourQui:
      "Vous vendez des produits ? Il vous faut la boutique en ligne, pas une vitrine. Et si votre site actuel est récent et vous convient, une refonte n’a pas d’intérêt.",
    pasPourQuiLien: {
      href: "/services/boutique-en-ligne",
      libelle: "Voir la boutique en ligne",
    },
    attendus: [
      "Vos prestations, vos tarifs, vos horaires",
      "Quelques photos — je vous dis comment les prendre si besoin",
      "Deux ou trois échanges pour valider les textes",
    ],
    delai: "Trois jours à deux semaines, selon vos textes et vos photos. Vous validez la maquette avant que je code.",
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
      "Vos produits en ligne, un panier, et des commandes qui arrivent écrites. WhatsApp reste le canal : c’est la recopie qui s’en va.",
    situation: {
      titre: "Ce qui se passe aujourd’hui",
      texte:
        "Ici, on commande sur WhatsApp. C’est normal : c’est le canal que tout le monde a dans la poche. Le problème n’est pas WhatsApp — c’est qu’il n’y a rien derrière. Vous recopiez, vous confirmez, et une commande finit par se perdre dans le fil.",
      signes: [
        "Vos commandes arrivent sur WhatsApp et vous les recopiez à la main",
        "Vous envoyez vos prix et vos disponibilités un par un, à chaque personne",
        "Vos produits vivent dans WhatsApp Business, que Google ne voit pas",
      ],
    },
    changementChapo: "Trois choses qui changent, sans changer vos habitudes.",
    changement: [
      {
        titre: "WhatsApp reste le canal. Derrière, il y a un site.",
        texte:
          "Vos clients commandent comme ils en ont l’habitude. Sauf que la commande arrive écrite, avec sa référence et son récapitulatif — plus rien à recopier.",
      },
      {
        titre: "Le client a les vraies infos, tout de suite",
        texte:
          "Prix, photos, ce qui reste en stock : il n’attend plus votre réponse pour savoir si c’est disponible. Il peut commander à onze heures du soir, boutique fermée.",
      },
      {
        titre: "Vous existez sur Google",
        texte:
          "Un catalogue WhatsApp Business ne ressort pas dans une recherche. Un site, oui : on vous trouve quand on cherche ce que vous vendez, près de chez vous.",
      },
    ],
    contenu: [
      {
        titre: "Vos produits, avec photos, prix et ce qu’il reste",
        texte: "Mis à jour par vous, quand vous voulez, sans passer par moi.",
      },
      {
        titre: "Un panier, une commande, une référence",
        texte:
          "Le client compose, valide, et reçoit son récapitulatif. Vous, vous recevez la même chose.",
      },
      {
        titre: "La commande arrive par email, déjà rédigée",
        texte:
          "Produits, quantités, prix, retrait ou livraison — rien à recopier, rien à confirmer au téléphone.",
      },
      {
        titre: "WhatsApp ou email : c’est le client qui choisit",
        texte:
          "Il est prévenu là où il regarde. Vous n’avez pas à deviner, et personne ne rate sa commande.",
      },
      {
        titre: "Un espace commerçant simple",
        texte:
          "Ajouter un produit, changer un prix, retirer ce qui est épuisé. Deux minutes, pas une formation.",
      },
    ],
    orientation: {
      texte: "Budget serré et règles simples ? Ti-Boutik, mon propre outil, vous met en vente pour 39 €/mois, sans engagement. Le sur-mesure, c’est quand il vous faut vos propres règles et un site à votre nom.",
      href: "https://ti-boutik.fr",
      libelle: "Voir Ti-Boutik",
      variante: "tiboutik",
    },
    prixChapo:
      "Ce n’est pas un forfait. C’est un point de départ, discuté avec vous.",
    prixTexte: [
      "800 €, c’est un ordre de grandeur pour une boutique en ligne. Le prix dépend de ce que vous vendez, du nombre de produits, des photos, des moyens de paiement et de livraison. Il peut descendre, pour un catalogue simple. Il peut monter, si vos règles sont particulières — tailles, options, acomptes, retrait selon les produits.",
      "On le décide ensemble : un appel, vos produits, vos contraintes, la façon dont vous voulez encaisser. Je vous envoie ensuite un devis détaillé, poste par poste — sans surprise au milieu du chantier.",
    ],
    inclus: [
      "Catalogue avec photos, prix et disponibilités",
      "Panier et commande",
      "Paiement en ligne ou commande par WhatsApp",
      "L’argent des ventes arrive sur votre compte, avec le prestataire de paiement que vous choisissez — 0 % de commission de ma part",
      "Acompte possible à la commande",
      "Retrait sur place ou livraison",
      "Espace commerçant pour ajouter, retirer ou désactiver un produit",
    ],
    cas: {
      client: "Mimosa",
      contexte:
        "Mimosa, bar crêperie à Saint-Claude. Elle n’avait pas de site et n’en voulait pas : ses clients la connaissaient, ils poussaient la porte. Ce qui lui manquait, c’était de prendre les commandes à l’avance, sans décrocher en plein service.",
      avant:
        "Pas de site, et pas l’envie d’en avoir un. Les commandes à emporter se prenaient au téléphone, entre deux tables.",
      fait:
        "Une boutique avec la carte, le panier et l’acompte — et la commande qui part sur WhatsApp déjà rédigée, avec sa référence.",
      apres:
        "Les clients commandent avant de venir, sans appel, et l’acompte est demandé par le site. Elle, elle a la commande écrite, et elle sait ce qu’elle prépare.",
    },
    exemples: ["Mimosa", "Ti-Boutik"],
    pourQui: [
      "Vous vendez des produits à emporter ou sur commande",
      "Vous prenez vos commandes par téléphone et les notez à la main",
      "Vous voulez demander un acompte sans avoir à le réclamer",
    ],
    pasPourQui:
      "Vous voulez vendre en ligne sans budget de création, pour voir si ça marche ? Ti-Boutik, mon propre outil, le fait pour 39 €/mois, sans engagement, 0 € pour créer. Ce n’est pas la même chose : Ti-Boutik vous met en vente vite, avec mes règles de boutique. Le sur-mesure, c’est quand il vous faut votre identité, vos propres règles de commande et un espace commerçant complet — et le site reste à votre nom.",
    attendus: [
      "La liste des produits, avec les prix",
      "Des photos — je vous dis comment les prendre",
      "Vos règles : retrait, livraison, acompte",
    ],
    delai: "Trois jours à deux semaines, selon vos textes et vos photos. Vous validez la maquette avant que je code.",
    faits: [
      "Vous gardez la main sur vos prix et vos disponibilités",
      "Un espace simple pour ajouter, retirer ou désactiver un produit",
      "Les commandes arrivent avec leur récapitulatif, sans recopie",
    ],
  },

  reservation: {
    id: "reservation",
    nom: "Prise de rendez-vous",
    chemin: "/services/prise-de-rendez-vous/",
    // Pas de prix : la prestation est sur devis, on n'invente rien.
    prix: "Sur devis",
    description:
      "Site de prise de rendez-vous en ligne relié à votre agenda : créneaux, emails de confirmation et de rappel, paiement possible. Prix sur devis après un appel de 30 minutes.",
    chapeau:
      "Vos clients prennent rendez-vous quand ils y pensent — vous, vous ne décrochez plus en pleine séance. Votre agenda reste la seule vérité.",
    situation: {
      titre: "Ce qui se passe aujourd’hui",
      texte:
        "Chaque rendez-vous passe par vous. Vous interrompez une séance ou une coupe pour répondre, noter un nom, et rappeler le lendemain pour confirmer. Le soir, il faut recopier ce qui est écrit sur un papier dans l’agenda — quand on y pense.",
      signes: [
        "Vous décrochez en pleine prestation pour donner un créneau",
        "Vos rendez-vous vivent sur deux supports différents",
        "Vous rappelez pour confirmer, puis encore pour rappeler le rendez-vous",
      ],
    },
    changementChapo: "Trois choses qui changent, sans changer votre façon de travailler.",
    changement: [
      {
        titre: "Vos clients réservent quand ils y pensent",
        texte:
          "Le soir, le dimanche, pendant que vous travaillez. Ils voient vos vrais créneaux — pas une plage approximative — et prennent celui qui leur va.",
      },
      {
        titre: "Votre agenda est la seule vérité",
        texte:
          "Ce qui est pris n’est plus proposé. Deux personnes ne peuvent pas tomber sur le même créneau, même à dix secondes d’écart.",
      },
      {
        titre: "Le client gère son rendez-vous",
        texte:
          "Il annule ou déplace lui-même, en autonomie, et vous recevez un mail. Les confirmations et les rappels partent seuls : vous n’appelez plus personne.",
      },
    ],
    prixChapo:
      "Un site de réservation se chiffre toujours sur devis. Rien n’y est standard.",
    prixTexte: [
      "Le prix dépend de votre agenda, du nombre de prestations, des règles de réservation, de l’acompte et des rappels automatiques. Deux activités qui prennent des rendez-vous n’ont jamais le même besoin.",
      "On le décide ensemble : un appel, vos horaires, vos règles, ce que vous voulez automatiser. Je vous envoie ensuite un devis détaillé, poste par poste.",
    ],
    contenu: [
      {
        titre: "Vos prestations, avec leur durée et leur prix",
        texte:
          "Un rendez-vous de trente minutes et un de deux heures ne se calent pas pareil.",
      },
      {
        titre: "Les vrais créneaux, lus dans votre agenda",
        texte: "Ce qui est libre est proposé. Ce qui est pris disparaît.",
      },
      {
        titre: "Confirmation, rappel, annulation",
        texte:
          "Le client annule ou déplace en autonomie, et vous recevez un mail. Personne ne rappelle personne.",
      },
      {
        titre: "Un acompte, si vous en voulez un",
        texte:
          "Facultatif : c’est vous qui décidez. Il retient les rendez-vous qui comptent, sans freiner les autres.",
      },
      {
        titre: "Vos règles, écrites et appliquées",
        texte:
          "Délai minimum avant le rendez-vous, temps mort entre deux, annulation possible jusqu’à telle heure.",
      },
      {
        titre: "Un questionnaire avant, quand c’est utile",
        texte:
          "Santé, coaching, tatouage : le client renseigne, vous arrivez préparé.",
      },
    ],
    orientation: {
      texte: "Des créneaux simples, une seule prestation, l’envie d’aller vite ? Ti-Boutik gère déjà les rendez-vous pour 39 €/mois, sans engagement. Le sur-mesure, c’est quand vos règles sont particulières.",
      href: "https://ti-boutik.fr",
      libelle: "Voir Ti-Boutik",
      variante: "tiboutik",
    },
    inclus: [
      "Choix de la prestation, de la durée et du créneau",
      "Synchronisation avec votre agenda existant",
      "Emails de confirmation, de rappel et d’annulation",
      "La page où votre client déplace ou annule son rendez-vous lui-même",
      "Paiement en ligne ou acompte, selon votre activité",
    ],
    cas: {
      client: "Terrasigne",
      contexte:
        "Terrasigne, soins holistiques en Guadeloupe. Elle venait de se lancer : pas de site, et chaque rendez-vous passait par un message, une réponse, puis un rappel la veille — entre deux clientes, le soir, le dimanche.",
      avant:
        "Pas de site. Un message pour demander, un pour proposer, un pour confirmer — et un rappel à faire à la main.",
      fait:
        "Un site avec la réservation reliée à son agenda, le paiement, et des contenus qu’elle modifie elle-même sans développeur.",
      apres:
        "Les rendez-vous se prennent seuls, l’agenda suit, et elle n’a plus à répondre à « tu as de la place samedi ? ».",
    },
    exemples: ["Terrasigne"],
    pourQui: [
      "Vos rendez-vous se prennent par téléphone et vous interrompent",
      "Vous notez vos rendez-vous à deux endroits différents",
      "Vous voulez demander un acompte à la réservation",
    ],
    pasPourQui:
      "Vos rendez-vous sont simples — une prestation, des créneaux réguliers — et vous n’avez pas besoin de synchroniser un agenda existant ? Ti-Boutik, mon propre outil, gère déjà les créneaux pour 39 €/mois, sans engagement et sans frais de création : c’est l’alternative rapide. Le sur-mesure se justifie quand vos règles sont particulières ou que votre agenda doit rester la seule source de vérité.",
    attendus: [
      "Vos prestations, leurs durées, vos tarifs",
      "Vos règles : délai d’annulation, acompte, empêchements",
      "Un accès en lecture à votre agenda actuel",
    ],
    delai: "Tout dépend de votre agenda et de vos règles : on cadre ensemble.",
    faits: [
      "Vous gardez la main : les règles de délai et d’annulation sont les vôtres",
      "Aucun double rendez-vous : la disponibilité est lue dans votre agenda",
      "Un rendez-vous déplacé prévient la personne concernée",
    ],
  },
};
