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
    accroche:
      "Ce que vous faites, où, à quel prix : écrit une fois, lisible par tous.",
    court: "Vos réponses en ligne, trouvables sur Google.",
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
    accroche: "Les commandes arrivent écrites, sur WhatsApp ou depuis le site.",
    court: "Vos produits en ligne, des commandes déjà rédigées.",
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
    id: "outil",
    rang: "03",
    famille: "Outil",
    nom: "Outil en ligne",
    prixPrefixe: null,
    prix: "Sur devis",
    accroche:
      "Rendez-vous pris en ligne, demandes de devis complètes, dossiers consultables par le client.",
    court: "Rendez-vous, devis et dossiers gérés par le site.",
    inclus: [
      "Prise de rendez-vous reliée à votre agenda",
      "Demandes de devis complètes, photos comprises",
      "Espace client : documents et suivi de dossier",
      "Emails automatiques : confirmation, rappel, changement",
    ],
    exemple: "terrasigne.fr",
    href: "/services/outil-en-ligne",
    cta: "En savoir plus",
    sombre: false,
  },
  {
    id: "agent",
    rang: "04",
    famille: "Agent IA",
    nom: "Agent IA",
    prixPrefixe: null,
    prix: "Sur devis",
    accroche:
      "Un agent IA qui répond à vos clients, prend les demandes, relance et agit dans vos outils.",
    court: "Réponses, rendez-vous et relances, à toute heure.",
    inclus: [
      "Réponses aux questions fréquentes, sur le site, WhatsApp ou par e-mail",
      "Prise de rendez-vous ou de demande de devis, transmise avec le résumé",
      "Relances et suivis automatiques",
      "Branché sur vos outils par MCP : il déplace un rendez-vous, publie après votre accord",
      "Ce qu’il peut dire, et ce qu’il laisse : fixé avec vous au départ",
    ],
    exemple: null,
    href: "/services/agent-ia",
    cta: "En savoir plus",
    sombre: true,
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
    /* Le maillage : une page d'offre renvoie vers ce qui la documente. */
    aVoir: [
      {
        href: "/blog/site-vitrine-2026-indispensable-professionnel/",
        libelle: "Un site vitrine, à quoi ça sert vraiment",
      },
      {
        href: "/blog/methode-travail-agence-web-transparence-livrables/",
        libelle: "Comment je travaille, concrètement",
      },
      {
        href: "/blog/sites-web-ia-generateurs-limites-seo-contenu-generique/",
        libelle: "Un site généré par IA : ce qui coûte cher",
      },
      {
        href: "/hebergement/",
        libelle: "Votre site est hébergé chez moi : ce que ça veut dire",
      },
    ],
    minPrice: 500,
    prix: "Dès 500 €",
    chapeau:
      "Ce que vous faites, où, à quel prix, comment vous joindre : des réponses écrites une fois pour toutes, sur un site qui se lit aussi bien sur téléphone que sur ordinateur.",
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
        titre: "Un site répond quand vous êtes occupé",
        texte:
          "Le bouche-à-oreille s’arrête à une personne. Un site continue de répondre le soir, le week-end, pendant que vous travaillez.",
      },
      {
        titre: "Vous répondez moins souvent aux mêmes questions",
        texte:
          "Horaires, tarifs, zone, délais : ce qu’on vous demande vingt fois par semaine est écrit. Chaque question réglée est un appel que vous n’avez pas à prendre.",
      },
      {
        titre: "Les demandes arrivent déjà cadrées",
        texte:
          "Le client qui vous appelle après avoir lu le site connaît déjà vos tarifs et vos horaires. Vous passez moins de temps à expliquer et plus à travailler.",
      },
    ],
    /* Ce qu'on trouve sur le site — pas ce que je fais, ce que le visiteur lit. */
    contenu: [
      {
        titre: "Une phrase qui dit ce que vous faites, pour qui et où",
        texte:
          "En haut de la page : votre métier, votre zone, ce que vous attendez comme clients.",
      },
      {
        titre: "Des photos de votre travail",
        texte:
          "Vos propres photos, prises chez vous ou dans vos réalisations, plutôt que des images achetées que le client retrouve partout.",
      },
      {
        titre: "Le concret : tarifs, horaires, zone, délais",
        texte:
          "Les quatre questions qu’on vous pose au téléphone, écrites une fois pour toutes.",
      },
      {
        titre: "Votre visage, et deux lignes sur vous",
        texte:
          "Vous n’êtes pas une entreprise anonyme : un visage et deux lignes changent la façon dont on vous appelle.",
      },
      {
        titre: "Comment vous joindre tout de suite",
        texte:
          "Téléphone, WhatsApp, formulaire, adresse : visibles d’entrée, sur chaque page.",
      },
    ],
    /* Le prix se raconte : c'est un ordre de grandeur, pas un forfait. */
    orientation: {
      texte: "Vous vendez des produits ? Une boutique va plus loin qu’une vitrine : commandes, paiement, livraison.",
      href: "/services/boutique-en-ligne",
      libelle: "Voir la boutique en ligne",
    },
    prixChapo: "Un prix de départ, ajusté après un premier échange.",
    prixTexte: [
      "500 €, c’est un ordre de grandeur pour un site vitrine. Le prix dépend de ce que le site doit dire et montrer : le nombre de pages, les photos, les textes, ce que vos clients doivent trouver dessus. Il peut descendre pour un site simple, monter pour un projet plus large.",
      "On en décide ensemble lors d’un appel : vos objectifs, vos contraintes, ce que vous voulez mettre en avant. Je vous envoie ensuite un devis détaillé, poste par poste. Le prix du devis est le prix final.",
    ],
    inclus: [
      "Autant de pages que le site en a besoin — le devis les liste une par une",
      "Un site lisible sur téléphone comme sur ordinateur",
      "Bases de référencement local : titres, descriptions, fiche Google, plan du site",
      "Formulaire de contact qui arrive dans votre boîte mail",
      "Mise en ligne, nom de domaine et certificat HTTPS",
      "La première année d’hébergement",
    ],
    cas: {
      client: "Univers Clean",
      contexte:
        "Univers Clean, entreprise de nettoyage en Seine-et-Marne. Il avait fait son site lui-même sur Wix, quelques années plus tôt. Sur son ordinateur, le site passait encore. Sur le téléphone de ses clients, le texte débordait et les boutons se touchaient. Et sur Google, il n’apparaissait pas.",
      avant:
        "Un site fait maison, lisible sur ordinateur, illisible sur téléphone. Et introuvable sur Google.",
      fait:
        "On a repris ensemble l’ordre des pages, les textes, les photos et la version téléphone, avec les bases pour Google : titres, descriptions, fiche.",
      apres:
        "Un site qu’il envoie maintenant à ses clients sans hésiter, qui se lit bien sur téléphone, et qu’il n’a plus à retoucher sans arrêt.",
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
    aVoir: [
      { href: "/ti-boutik/", libelle: "Ti-Boutik, ma boutique à 39 €/mois" },
      {
        href: "/blog/methode-travail-agence-web-transparence-livrables/",
        libelle: "Comment je travaille, concrètement",
      },
      {
        href: "/hebergement/",
        libelle: "Votre site est hébergé chez moi : ce que ça veut dire",
      },
    ],
    minPrice: 800,
    prix: "Dès 800 €",
    chapeau:
      "Vos produits en ligne, avec panier. Vos clients commandent sur WhatsApp ou depuis le site, et la commande arrive déjà rédigée : vous n’avez plus rien à recopier.",
    situation: {
      titre: "Ce qui se passe aujourd’hui",
      texte:
        "Ici, on commande sur WhatsApp : tout le monde l’a dans la poche. Le souci, c’est ce qu’il y a derrière. Vous recopiez la commande, vous confirmez, et il arrive qu’une demande se perde dans la conversation.",
      signes: [
        "Vos commandes arrivent sur WhatsApp et vous les recopiez à la main",
        "Vous envoyez vos prix et vos disponibilités un par un, à chaque personne",
        "Vos produits ne sont que sur WhatsApp Business, et Google ne les voit pas",
      ],
    },
    changementChapo: "Ce qui change, et ce qui ne change pas.",
    changement: [
      {
        titre: "Vos clients commandent comme avant",
        texte:
          "Ils écrivent sur WhatsApp ou commandent en ligne. Dans les deux cas, la commande arrive écrite, avec sa référence et son récapitulatif.",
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
        titre: "WhatsApp ou e-mail : le client choisit",
        texte:
          "La confirmation part sur le canal qu’il a choisi. Vous n’avez pas à deviner où elle est passée.",
      },
      {
        titre: "Un espace commerçant simple",
        texte:
          "Ajouter un produit, changer un prix, retirer ce qui est épuisé : quelques clics, sans formation.",
      },
    ],
    titreContenu: ["Ce que voit votre client,", "sur la boutique."],
    chapoContenu: "Cinq éléments, du produit jusqu’à la commande.",
    orientation: {
      texte: "Si le budget est serré et que des règles simples suffisent, Ti-Boutik, mon propre outil, vous met en ligne pour 39 € par mois, sans engagement. La boutique sur mesure convient quand il vous faut votre propre site, votre adresse et vos règles de commande.",
      href: "https://ti-boutik.fr",
      libelle: "Voir Ti-Boutik",
      variante: "tiboutik",
    },
    prixChapo: "Un prix de départ, ajusté après un premier échange.",
    prixTexte: [
      "800 €, c’est un ordre de grandeur pour une boutique en ligne. Le prix dépend de ce que vous vendez, du nombre de produits, des photos, des moyens de paiement et de livraison. Il peut descendre pour un catalogue simple, monter si vos règles sont particulières : tailles, options, acomptes, retrait selon les produits.",
      "On en décide ensemble lors d’un appel : vos produits, vos contraintes, la façon dont vous voulez encaisser. Je vous envoie ensuite un devis détaillé, poste par poste. Le prix du devis est le prix final.",
    ],
    inclus: [
      "Catalogue avec photos, prix et disponibilités",
      "Panier et commande",
      "Paiement en ligne ou commande par WhatsApp",
      "L’argent des ventes arrive directement sur votre compte, chez le prestataire de paiement que vous choisissez. Je ne prends aucune commission",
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
      "Vous voulez vendre en ligne sans budget de création, pour essayer ? Ti-Boutik, mon propre outil, le permet pour 39 € par mois, sans engagement, et rien à payer pour créer. À la différence d’une boutique sur mesure, Ti-Boutik suit mes règles de boutique à moi. La boutique sur mesure convient quand il vous faut votre identité, vos propres règles de commande et un espace commerçant complet ; le site reste à votre nom.",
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

  outil: {
    id: "outil",
    nom: "Outil en ligne",
    chemin: "/services/outil-en-ligne/",
    aVoir: [
      {
        href: "/blog/methode-travail-agence-web-transparence-livrables/",
        libelle: "Comment je travaille, concrètement",
      },
      {
        href: "/blog/prise-de-rendez-vous-en-ligne-site-ou-logiciel/",
        libelle: "Le cas Terrasigne : les rendez-vous en ligne, concrètement",
      },
      {
        href: "/blog/site-vitrine-2026-indispensable-professionnel/",
        libelle: "Et quand un site vitrine suffit",
      },
      {
        href: "/hebergement/",
        libelle: "Votre site est hébergé chez moi : ce que ça veut dire",
      },
    ],
    // Pas de prix affiché : un outil se chiffre après avoir écrit son périmètre.
    prix: "Sur devis",
    // Le nom de l'offre est une étiquette de menu ; le titre, lui, dit ce que
    // le site fait — c'est cette phrase-là que les gens cherchent.
    heroTitre: [
      "Vos rendez-vous se prennent",
      "sans vous.",
    ],
    description:
      "Prise de rendez-vous reliée à votre agenda, demandes de devis complètes et espace client pour suivre les dossiers : un site construit sur devis après un appel de 30 minutes. Exemple : Terrasigne.",
    chapeau:
      "En plus de présenter votre activité, le site laisse vos clients réserver un créneau, envoyer une demande complète et consulter leur dossier. Trois usages qui reviennent le plus souvent, avec la même idée derrière : le travail répétitif se fait sans vous.",
    situation: {
      titre: "Ce qui se passe aujourd’hui",
      texte:
        "Votre activité tourne, mais c’est vous qui faites le secrétariat. Un message pour un rendez-vous, un autre pour un devis, un troisième pour savoir où en est le dossier. Chaque demande vous interrompt, et le soir il faut recopier ce qui a été dit — dans un cahier, un tableur, ou nulle part.",
      signes: [
        "Vous décrochez en pleine prestation pour donner un créneau ou un tarif",
        "Les demandes arrivent sur WhatsApp, en vrac, et il manque toujours une information",
        "Un client appelle pour savoir où en est son dossier, et vous devez aller chercher",
      ],
    },
    changementChapo: "Ce que le site prend en charge à votre place.",
    changement: [
      {
        titre: "Les tâches répétitives se font sans vous",
        texte:
          "Donner un créneau, confirmer, rappeler, redemander une adresse : c’est le site qui s’en charge. Vous gardez les décisions ; la logistique revient au site.",
      },
      {
        titre: "Les demandes arrivent complètes",
        texte:
          "Le formulaire pose les questions que vous poseriez de toute façon — surface, photos, adresse, disponibilité. Vous rappelez pour travailler, plus pour compléter.",
      },
      {
        titre: "Plus rien à recopier le soir",
        texte:
          "Ce qui est réservé n’est plus proposé, ce qui est envoyé est enregistré. Le soir, il n’y a rien à remettre au propre.",
      },
    ],
    /* Le cœur de la page : trois cas, une même construction. */
    casUsage: {
      chapo:
        "Trois usages reviennent le plus souvent. Si le vôtre est différent, il se construit aussi.",
      cas: [
        {
          titre: "Prendre les rendez-vous",
          texte:
            "Le client voit les vrais créneaux, choisit le sien, reçoit sa confirmation. Il déplace ou annule seul, sans vous appeler.",
          puces: [
            "Les vrais créneaux de votre agenda, lus en direct",
            "Confirmation et rappel qui partent seuls",
            "Acompte possible à la réservation",
          ],
        },
        {
          titre: "Recevoir des demandes complètes",
          texte:
            "Un formulaire qui pose vos questions, photos jointes et adresse comprise. La demande arrive prête à chiffrer.",
          puces: [
            "Questions différentes selon la prestation demandée",
            "Photos ajoutées par le client, pas réclamées par message",
            "Un récapitulatif gardé sur le site, et envoyé par e-mail",
          ],
        },
        {
          titre: "Un espace où le client se connecte",
          texte:
            "Documents, historique, statut du dossier : il regarde lui-même au lieu de vous appeler.",
          puces: [
            "Un accès simple, par email",
            "Documents et factures au même endroit",
            "Le client retrouve ce qu’il a déjà envoyé",
          ],
        },
      ],
      note:
        "Et quand il faut calculer un tarif, suivre des tournées ou tenir un stock, on le construit aussi : c’est le même travail, avec d’autres règles.",
    },
    prixChapo: "Le prix se fixe après avoir écrit ce que le site doit faire.",
    prixTexte: [
      "Le prix dépend de ce que le site doit gérer : combien de pages, quelles règles, et à quoi il se connecte (votre agenda, votre boîte mail, un compte de paiement). Un rendez-vous simple et un espace client avec documents ne demandent pas le même travail.",
      "C’est pour ça qu’aucun prix n’est affiché : chaque outil se chiffre après un échange, sur ce qu’il doit réellement faire.",
      "On le décide ensemble : un appel de 30 minutes, vos règles écrites, un devis ferme poste par poste. Vous ne payez rien avant de l’avoir accepté.",
    ],
    inclus: [
      "Ce que le site fait, et ce qu’il ne fait pas, écrit dans le devis",
      "Les pages dont vous avez besoin, pensées pour le téléphone d’abord",
      "Le branchement à votre agenda et à votre messagerie",
      "Les emails automatiques : confirmation, rappel, changement",
      "Un accès administrateur pour voir tout ce qui est passé",
      "Mise en ligne, nom de domaine et certificat HTTPS",
      "La première année d’hébergement",
    ],
    cas: {
      client: "Terrasigne",
      contexte:
        "Terrasigne, soins holistiques en Guadeloupe. Elle venait de se lancer : pas de site, et chaque rendez-vous passait par un message, une réponse, puis un rappel la veille.",
      avant:
        "Un message pour demander, un pour proposer, un pour confirmer — et un rappel à faire à la main, entre deux clientes.",
      fait:
        "Un site avec la réservation reliée à son agenda, les emails de confirmation et de rappel, et une page où la cliente déplace son rendez-vous elle-même.",
      apres:
        "Les rendez-vous se prennent seuls, l’agenda suit, et elle n’a plus à répondre à « tu as de la place samedi ? ».",
    },
    exemples: ["Terrasigne"],
    pourQui: [
      "Vous passez vos journées à donner des créneaux, des tarifs ou des informations qui ne changent pas",
      "Les demandes arrivent par téléphone ou WhatsApp, et il manque toujours une information",
      "Vos clients vous appellent pour savoir où en est leur dossier",
    ],
    pasPourQui:
      "Vous voulez surtout être trouvé, et répondre aux questions qu’on vous pose déjà ? C’est un site vitrine, et il coûte moins cher. Si vous vendez des produits, c’est la boutique.",
    pasPourQuiLien: {
      href: "/services/site-vitrine",
      libelle: "Voir le site vitrine",
    },
    attendus: [
      "Ce que le site doit faire, raconté comme vous le racontez à vos clients",
      "Vos règles : durées, délais, ce qui est possible et ce qui ne l’est pas",
      "Vos outils du quotidien : agenda, boîte mail, compte de paiement",
    ],
    delai:
      "Le devis fixe les dates. Un outil se découpe en étapes, et chaque étape se valide avant la suivante.",
    faits: [
      "Ce qui est inclus est écrit avant de commencer",
      "Le code et le nom de domaine sont à votre nom",
      "Ce qui a été construit est documenté : quelqu’un d’autre peut reprendre",
    ],
  },
};
