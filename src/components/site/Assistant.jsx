"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { Avatar } from "./Avatar";
import { umami, useFlottantEtat } from "./use-flottant";

/* Fenêtre de l'assistant.
 *
 * Le serveur fait tout le travail : POST /api/chat rend la réponse, gère les
 * quotas, la mémoire de la conversation, le téléphone facultatif et l'envoi du
 * récapitulatif à Killian. Ici, uniquement l'interface.
 *
 * Deux choses rendent l'échange crédible, et elles sont côté front :
 *  - un temps de réflexion plancher, sinon la réponse arrive plus vite qu'un
 *    humain ne lit (voir DELAI_* plus bas) ;
 *  - une invitation qui vient une seule fois, sur les pages où la question se
 *    pose, et qui se tait ensuite (voir INVITATION_*).
 *
 * Le texte de l'API est rendu en texte ({expression}) et jamais en HTML : pas
 * d'innerHTML, donc pas d'injection possible depuis la réponse du modèle.
 */

const CLE_SESSION = "chat-session";
// Le serveur coupe a 600 caracteres (MAX_CHARS dans api/chat.js) : on aligne
// pour que le refus arrive avant l'envoi, pas apres.
const MESSAGE_MAX = 600;

/* Temps de réflexion simulé. Une réponse d'API arrive souvent en moins d'une
   seconde : c'est ce délai qui donne l'impression de quelqu'un qui lit. */
const DELAI_PLANCHER = 1200;
const DELAI_PREMIER = 1800;
const DELAI_MARGE = 300;
const DELAI_ALEATOIRE = 700;

/* Invitation proactive.
 *
 * Le principe : elle sort de la bulle, elle parle, puis elle rentre et laisse
 * une pastille. Elle ne revient pas tant que la fenêtre n'a pas été ouverte.
 *
 * Trois états, stockés côté navigateur pour survivre au rechargement et au
 * changement de page :
 *   - rien : l'invitation peut encore sortir ;
 *   - pastille : elle est sortie puis rentrée, une notification attend ;
 *   - ouverte : le visiteur a discuté, on ne le sollicite plus (30 jours).
 */
const INVITATION_APRES = 5000; // ms avant que la bulle sorte
const INVITATION_DUREE = 9000; // ms avant qu'elle rentre
const INVITATION_SORTIE = 260; // ms de l'animation de retour
const CLE_OUVERTE = "assistant-ouverte"; // localStorage : date de la première ouverture
const CLE_PASTILLE = "assistant-pastille"; // localStorage : une notification attend
const CLE_PAGE = "assistant-page"; // localStorage : la page qui a invité
/* Le visiteur, pas la session : un identifiant qui reste d'une visite à
   l'autre, avec la date de la première et le nombre de passages. Sert à
   saluer quelqu'un qui revient, et à dire à l'assistant qu'il connaît déjà
   le site. Aucun nom, aucune adresse : juste un compteur. */
const CLE_VISITEUR = "assistant-visiteur";
const TRENTE_JOURS = 30 * 24 * 60 * 60 * 1000;

/* Ce que l'assistant dit selon la page où la bulle sort, et les questions
   qu'il propose. La porte d'entrée change le vocabulaire, pas le discours :
   on parle de panier sur la boutique, de créneaux sur les rendez-vous. */
const INVITATIONS = {
  accueil: {
    texteRetour:
      "Content de vous revoir. On avait commencé à parler de votre projet — on continue ?",
    texte:
      "Hey, je suis l’assistant de Killian. Je suis là pour répondre à vos questions, ou vous mettre en relation rapidement avec lui.",
    relance:
      "Vous êtes revenu à l’accueil. On reprend où on en était ?",
    suggestions: [
      "Je ne sais pas quel site il me faut",
      "Mon site actuel est daté",
      "Je veux être trouvé sur Google",
    ],
  },
  vitrine: {
    texteRetour:
      "Content de vous revoir. Vous étiez sur l’offre site vitrine : vous avez pu y voir plus clair ?",
    texte:
      "Vous regardez l’offre site vitrine. Le 500 € affiché est un point de départ, pas un forfait : dites-moi ce que vous faites, et je vous raconte à quoi ça ressemblerait.",
    relance:
      "Je vois que vous êtes passé à l’offre site vitrine. Vous hésitez encore, ou vous regardez juste à quoi ça ressemble ?",
    suggestions: [
      "Pourquoi ce n’est pas un prix fixe ?",
      "Je ne sais pas combien de pages il me faut",
      "Je peux avoir un devis ?",
    ],
  },
  boutique: {
    texteRetour:
      "Content de vous revoir. Vous regardiez la boutique en ligne — c’est toujours d’actualité ?",
    texte:
      "Vous regardez la boutique en ligne. Le 800 € affiché est un ordre de grandeur : tout dépend de ce que vous vendez. Vous vendez quoi, aujourd’hui ?",
    relance:
      "Vous regardez maintenant la boutique en ligne. C’est vendre en ligne qui vous intéresse, ou vous comparez encore ?",
    suggestions: [
      "Je vends déjà via WhatsApp",
      "J’ai peu de produits",
      "Comment je suis payé ?",
    ],
  },
  rdv: {
    texteRetour:
      "Content de vous revoir. Vous vous renseigniez sur la prise de rendez-vous — on reprend ?",
    texte:
      "Vous regardez la prise de rendez-vous. Vous gérez vos rendez-vous à la main en ce moment ?",
    relance:
      "Je vois que vous êtes sur la prise de rendez-vous. Vous avez beaucoup de demandes à gérer vous-même ?",
    suggestions: [
      "Je gère tout par téléphone",
      "Je perds des rendez-vous",
      "Ça se branche sur mon agenda ?",
    ],
  },
  outil: {
    texteRetour:
      "Content de vous revoir. Vous vous renseigniez sur l’outil en ligne — on reprend ?",
    texte:
      "Vous regardez l’outil en ligne. Qu’est-ce qui vous prend le plus de temps aujourd’hui : les rendez-vous, les demandes, ou le suivi des dossiers ?",
    relance:
      "Je vois que vous êtes sur la page outil. C’est plutôt les rendez-vous, les demandes de devis, ou le suivi client qui vous pèse ?",
    suggestions: [
      "Je gère tout par téléphone",
      "Je perds des demandes",
      "Ça peut se brancher sur mon agenda ?",
    ],
  },
  realisations: {
    texteRetour:
      "Content de vous revoir. Vous étiez sur les réalisations — quelque chose vous a plu ?",
    texte:
      "Ces sites, c’est le travail de Killian. Vous cherchez un style, ou vous voulez voir ce que ça donne dans votre métier ?",
    relance:
      "Vous êtes passé aux réalisations. Vous cherchez un style, ou vous voulez voir ce que ça donne dans votre métier ?",
    suggestions: [
      "Je veux un site dans cet esprit",
      "Vous travaillez hors Guadeloupe ?",
      "Combien de temps pour un site ?",
    ],
  },
  apropos: {
    texteRetour:
      "Content de vous revoir. Vous vouliez en savoir plus sur Killian — je peux répondre.",
    texte:
      "Vous voulez en savoir plus sur Killian ? Une question sur sa façon de travailler, ou vous préférez qu’on parle de votre projet ?",
    relance:
      "Vous êtes sur la page à propos. Une question sur la façon dont Killian travaille ?",
    suggestions: [
      "Il travaille seul ?",
      "Comment se passe un projet ?",
      "Je veux qu’il me rappelle",
    ],
  },
};

/* Sur quelles pages la bulle sort, et avec quel discours. Ailleurs (contact,
   pages légales), on ne sollicite pas : le visiteur y est déjà en démarche. */
function contexteDePage(chemin) {
  if (chemin === "/services/site-vitrine") return "vitrine";
  if (chemin === "/services/boutique-en-ligne") return "boutique";
  if (chemin === "/services/outil-en-ligne") return "outil";
  if (chemin === "/realisations") return "realisations";
  if (chemin === "/a-propos") return "apropos";
  if (chemin === "/") return "accueil";
  return null;
}

/* localStorage peut être bloqué (navigation privée stricte) : toutes les
   lectures et écritures passent par ici, et un échec ne casse rien. */
function lire(cle) {
  try {
    return window.localStorage.getItem(cle);
  } catch {
    return null;
  }
}
function ecrire(cle, valeur) {
  try {
    window.localStorage.setItem(cle, valeur);
  } catch {
    /* rien : le site fonctionne sans mémoire */
  }
}
function effacer(cle) {
  try {
    window.localStorage.removeItem(cle);
  } catch {
    /* rien */
  }
}

/* Lit la fiche du visiteur, la met à jour, et rend ce qu'il faut savoir :
   est-ce qu'il revient, combien de fois, depuis quand. */
function visiter() {
  const maintenant = Date.now();
  let fiche = null;
  try {
    fiche = JSON.parse(lire(CLE_VISITEUR) || "null");
  } catch {
    fiche = null;
  }
  const neuve =
    fiche && typeof fiche.premiere === "number"
      ? fiche
      : { premiere: maintenant, visites: 0 };
  neuve.visites = Number(neuve.visites || 0) + 1;
  neuve.derniere = maintenant;
  ecrire(CLE_VISITEUR, JSON.stringify(neuve));
  return {
    revient: neuve.visites > 1,
    visites: neuve.visites,
    jours: Math.max(0, Math.floor((maintenant - neuve.premiere) / 86400000)),
  };
}

function dejaOuverte() {
  const quand = Number(lire(CLE_OUVERTE));
  return Number.isFinite(quand) && quand > 0 && Date.now() - quand < TRENTE_JOURS;
}

const cheminCourant = () =>
  (typeof window === "undefined" ? "/" : window.location.pathname).replace(
    /\/+$/,
    ""
  ) || "/";

const ERREURS = {
  quota: {
    texte:
      "Vous avez envoyé beaucoup de messages. Écrivez-moi plutôt sur WhatsApp.",
    liens: "wa",
  },
  termine: {
    texte: "On a fait le tour ici. Le plus simple : WhatsApp ou le téléphone.",
    liens: "deux",
    bloque: true,
  },
  indisponible: {
    texte: `L’assistant est indisponible pour le moment. Écrivez-moi à ${site.email} ou sur WhatsApp.`,
    liens: "deux",
  },
  long: {
    texte: "Votre message est trop long, résumez-le en quelques lignes.",
  },
  expire: {
    texte: "La conversation a expiré, on reprend ?",
  },
};

/* Hors du composant : l'appel et l'attente ne sont pas du rendu, et les
   fonctions impures (horloge, hasard) n'ont rien à y faire. */
async function demanderReponse(session, message, page, retour) {
  const depart = performance.now();
  const reponse = await fetch("/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({ session, message, page, retour }),
  });
  const donnees = await reponse.json().catch(() => null);
  const reel = performance.now() - depart;
  return { statut: reponse.status, ok: reponse.ok, donnees, reel };
}

/* Délai = max(plancher, réponse réelle + 300 ms) + 0 à 700 ms aléatoires.
   Le plancher du premier message est plus haut : on simule la lecture. */
async function attendreReflexion(reel, premier) {
  const plancher = premier ? DELAI_PREMIER : DELAI_PLANCHER;
  const cible =
    Math.max(plancher, reel + DELAI_MARGE) + Math.random() * DELAI_ALEATOIRE;
  await new Promise((suite) => setTimeout(suite, Math.max(0, cible - reel)));
}

function identifiantSession() {
  try {
    const existant = window.sessionStorage.getItem(CLE_SESSION);
    if (existant && existant.length >= 8) return existant;
    const neuf = crypto.randomUUID();
    window.sessionStorage.setItem(CLE_SESSION, neuf);
    return neuf;
  } catch {
    /* sessionStorage bloqué (navigation privée stricte) : session jetable. */
    return crypto.randomUUID();
  }
}

export function Assistant() {
  const { defile, masque } = useFlottantEtat();
  /* La page décide du vocabulaire de l'invitation et du premier message.
     usePathname est résolu au rendu, côté serveur comme côté client : pas de
     décalage d'hydratation, et le changement de page est suivi. */
  const chemin = (usePathname() || "/").replace(/\/+$/, "") || "/";
  const clePage = contexteDePage(chemin) || "accueil";

  const [ouvert, setOuvert] = useState(false);
  const [messages, setMessages] = useState([]);
  const [saisie, setSaisie] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState(null);
  const [bloque, setBloque] = useState(false);
  const [recap, setRecap] = useState(false);
  const [invitation, setInvitation] = useState(false);
  const [invitationSortie, setInvitationSortie] = useState(false);
  const [pastille, setPastille] = useState(false);
  const [visiteur, setVisiteur] = useState({ revient: false, visites: 1, jours: 0 });

  const session = useRef(null);
  const panneau = useRef(null);
  const champ = useRef(null);
  const bouton = useRef(null);
  const fil = useRef(null);
  const ouvertRef = useRef(false);
  const nbEnvoyes = useRef(0);
  const invitationMontree = useRef(false);
  /* La page d'arrivée : le premier message ne doit pas changer derrière le
     visiteur s'il navigue en cours de discussion. */
  const pageArrivee = useRef(clePage);

  useEffect(() => {
    ouvertRef.current = ouvert;
  }, [ouvert]);

  /* Une seule fois par chargement : on note le passage et on retient s'il
     s'agit d'un habitué. */
  useEffect(() => {
    setVisiteur(visiter());
  }, []);

  /* Le focus va dans le champ à l'ouverture — seulement sur desktop : sur
     mobile, le clavier surgirait par-dessus la feuille. */
  useEffect(() => {
    if (!ouvert) return;
    const desktop = window.matchMedia("(min-width: 701px)").matches;
    if (desktop) {
      const t = setTimeout(() => champ.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [ouvert]);

  /* Le visiteur a changé de page alors qu'il discutait : la conversation ne
     repart pas de zéro, mais une phrase dit où il est arrivé. Sans cela, le
     premier message changeait et la suite restait sur l'ancienne page. */
  const pagePrecedente = useRef(clePage);
  useEffect(() => {
    const avant = pagePrecedente.current;
    pagePrecedente.current = clePage;
    if (avant === clePage || !ouvert || messages.length === 0) return;
    const relance = INVITATIONS[clePage] && INVITATIONS[clePage].relance;
    if (relance) setMessages((actuels) => [...actuels, { role: "assistant", texte: relance }]);
  }, [clePage, ouvert, messages.length]);

  /* Le fil suit la conversation. */
  useEffect(() => {
    if (fil.current) fil.current.scrollTop = fil.current.scrollHeight;
  }, [messages, envoi, erreur, recap]);

  /* La bulle rentre dans le bouton : on joue la sortie, puis on la retire et
     on allume la pastille. La pastille survit au rechargement. */
  const replierInvitation = useCallback(() => {
    invitationMontree.current = false;
    setInvitationSortie(true);
    ecrire(CLE_PASTILLE, "1");
    setTimeout(() => {
      setInvitation(false);
      setInvitationSortie(false);
      setPastille(true);
    }, INVITATION_SORTIE);
  }, []);

  /* Invitation : elle sort après quelques secondes, rentre toute seule, et
     laisse une pastille. Une fois la fenêtre ouverte, on ne sollicite plus.
     Tout passe par localStorage : un rechargement ou un changement de page
     n'efface ni la pastille ni le fait d'avoir déjà discuté. */
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const page = contexteDePage(cheminCourant());
    if (!page || dejaOuverte() || ouvertRef.current) return undefined;

    /* La pastille était restée d'une visite précédente : on la remet tout de
       suite, sans rejouer l'animation. */
    if (lire(CLE_PASTILLE) === "1") {
      setPastille(true);
      return undefined;
    }

    let rentree = null;
    let ecouteDefilement = null;

    /* Sur téléphone, la bulle tomberait pile sur les boutons du héros : elle
       attend que le visiteur ait passé le premier écran. Cacher le bouton qui
       vend pour annoncer un assistant serait une drôle d'idée. */
    const surTelephone = () => window.matchMedia("(max-width: 700px)").matches;
    const premier_Ecran_Passe = () => window.scrollY >= window.innerHeight * 0.85;

    const sortir = () => {
      if (ouvertRef.current) return;
      if (surTelephone() && !premier_Ecran_Passe()) {
        if (!ecouteDefilement) {
          ecouteDefilement = () => {
            if (!premier_Ecran_Passe()) return;
            window.removeEventListener("scroll", ecouteDefilement);
            ecouteDefilement = null;
            sortir();
          };
          window.addEventListener("scroll", ecouteDefilement, { passive: true });
        }
        return;
      }
      ecrire(CLE_PAGE, page);
      invitationMontree.current = true;
      setInvitation(true);
      umami("assistant-invitation-affichee");
      /* Elle se retire d'elle-même, en laissant la notification. */
      rentree = setTimeout(() => replierInvitation(), INVITATION_DUREE);
    };

    const minuterie = setTimeout(sortir, INVITATION_APRES);
    return () => {
      clearTimeout(minuterie);
      if (rentree) clearTimeout(rentree);
      if (ecouteDefilement) window.removeEventListener("scroll", ecouteDefilement);
    };
  }, []);

  const fermer = useCallback(() => {
    setOuvert(false);
    /* Le focus revient au bouton d'ouverture, comme le veut un dialogue.
       Le bouton redevient visible seulement quand l'observateur a retiré la
       fenêtre de ses cibles : un élément en `visibility: hidden` n'accepte pas
       le focus. On réessaie donc quelques fois plutôt que de le perdre. */
    let essais = 0;
    const reprendre = () => {
      const cible = bouton.current;
      if (!cible) return;
      cible.focus();
      if (document.activeElement !== cible && essais < 6) {
        essais += 1;
        setTimeout(reprendre, 70);
      }
    };
    setTimeout(reprendre, 60);
  }, []);

  const ouvrir = () => {
    session.current = session.current || identifiantSession();
    /* Si le visiteur ouvre la fenêtre de lui-même alors que l'invitation est
       affichée, elle a fait son travail : elle disparaît, et ne revient pas. */
    invitationMontree.current = false;
    setInvitation(false);
    setInvitationSortie(false);
    setPastille(false);
    ecrire(CLE_OUVERTE, String(Date.now()));
    effacer(CLE_PASTILLE);
    setOuvert(true);
    umami("assistant-ouvert");
  };

  const fermerInvitation = () => {
    replierInvitation();
  };

  const repondreInvitation = () => {
    fermerInvitation();
    umami("assistant-invitation-clic");
    ouvrir();
  };

  /* Escape ferme ; Tab reste dans la fenêtre. */
  useEffect(() => {
    if (!ouvert) return;
    const surTouche = (evenement) => {
      if (evenement.key === "Escape") {
        evenement.preventDefault();
        fermer();
        return;
      }
      if (evenement.key !== "Tab" || !panneau.current) return;
      const focusables = panneau.current.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const premier = focusables[0];
      const dernier = focusables[focusables.length - 1];
      if (evenement.shiftKey && document.activeElement === premier) {
        evenement.preventDefault();
        dernier.focus();
      } else if (!evenement.shiftKey && document.activeElement === dernier) {
        evenement.preventDefault();
        premier.focus();
      }
    };
    document.addEventListener("keydown", surTouche);
    return () => document.removeEventListener("keydown", surTouche);
  }, [ouvert, fermer]);

  /* Après la réponse, le curseur revient dans le champ — desktop seulement.
     La zone est désactivée pendant l'envoi : on attend qu'elle soit rendue. */
  const rendreFocusChamp = () => {
    if (!window.matchMedia("(min-width: 701px)").matches) return;
    setTimeout(() => champ.current?.focus(), 40);
  };

  const envoyer = async (texteBrut) => {
    const texte = String(texteBrut || "").trim();
    if (!texte || envoi || bloque) return;
    if (texte.length > MESSAGE_MAX) {
      setErreur(ERREURS.long);
      return;
    }

    session.current = session.current || identifiantSession();
    const premier = nbEnvoyes.current === 0;
    nbEnvoyes.current += 1;

    setMessages((actuels) => [...actuels, { role: "visiteur", texte }]);
    setSaisie("");
    setErreur(null);
    setEnvoi(true);
    umami("assistant-message");

    try {
      const { statut, ok, donnees, reel } = await demanderReponse(
        session.current,
        texte,
        clePage,
        visiteur.revient ? { visites: visiteur.visites, jours: visiteur.jours } : null
      );

      if (ok && donnees?.ok && typeof donnees.reply === "string") {
        await attendreReflexion(reel, premier);

        setMessages((actuels) => [
          ...actuels,
          { role: "assistant", texte: donnees.reply },
        ]);
        if (donnees.recapSent) {
          setRecap(true);
          umami("assistant-recap");
        }
        return;
      }

      const code = donnees?.error;

      /* Session expirée (ou liée à une autre adresse IP) : on en ouvre une
         neuve sans rien demander, et on le dit en une ligne. */
      if (statut === 410 || statut === 403) {
        try {
          window.sessionStorage.removeItem(CLE_SESSION);
        } catch {
          /* rien à faire */
        }
        session.current = identifiantSession();
        setMessages((actuels) => [
          ...actuels,
          { role: "assistant", texte: ERREURS.expire.texte },
        ]);
        return;
      }

      if (statut === 413) {
        setErreur(ERREURS.long);
        return;
      }

      if (statut === 429 && code === "conversation_over") {
        setErreur(ERREURS.termine);
        setBloque(true);
        return;
      }

      if (statut === 429) {
        setErreur(ERREURS.quota);
        return;
      }

      setErreur(ERREURS.indisponible);
    } catch {
      setErreur(ERREURS.indisponible);
    } finally {
      setEnvoi(false);
      rendreFocusChamp();
    }
  };

  const surToucheChamp = (evenement) => {
    if (evenement.key === "Enter" && !evenement.shiftKey) {
      evenement.preventDefault();
      envoyer(saisie);
    }
  };

  /* Le premier message suit la page tant que la conversation n'a pas
     commencé ; ensuite il se fige, et le changement de page s'annonce par un
     message ajouté à la fin. */
  const invite = INVITATIONS[messages.length === 0 ? clePage : pageArrivee.current];
  /* Quelqu'un qui revient n'a pas droit au même accueil : il connaît déjà le
     site, et le lui dire évite de repartir de zéro. */
  const accueil = visiteur.revient && invite.texteRetour ? invite.texteRetour : invite.texte;

  return (
    <>
      <button
        type="button"
        ref={bouton}
        className="asst-bouton"
        data-visible={
          defile || ouvert || invitation || pastille ? "true" : "false"
        }
        data-pastille={pastille ? "true" : "false"}
        aria-label={
          pastille
            ? "Ouvrir l’assistant — un message vous attend"
            : "Ouvrir l’assistant"
        }
        aria-expanded={ouvert}
        aria-controls="fenetre-assistant"
        title="Assistant"
        tabIndex={defile || ouvert || invitation || pastille ? 0 : -1}
        onClick={() => (ouvert ? fermer() : ouvrir())}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            d="M4 5.5A1.5 1.5 0 015.5 4h13A1.5 1.5 0 0120 5.5v9a1.5 1.5 0 01-1.5 1.5H10l-4.2 3.4a.6.6 0 01-.97-.47V16H5.5A1.5 1.5 0 014 14.5v-9z"
            fill="currentColor"
          />
        </svg>
      </button>

      {invitation && !masque && (
        <div
          className={`asst-invitation${invitationSortie ? " asst-invitation--rentre" : ""}`}
          role="status"
          onClick={repondreInvitation}
        >
          <Avatar taille={30} tete />
          <p>{invite.texte}</p>
          <button
            type="button"
            className="asst-invitation-fermer"
            aria-label="Masquer l’invitation"
            onClick={(evenement) => {
              evenement.stopPropagation();
              fermerInvitation();
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      )}

      {ouvert && (
        <div
          className="asst-panneau"
          id="fenetre-assistant"
          role="dialog"
          aria-modal="true"
          aria-labelledby="asst-titre"
          ref={panneau}
          data-masque-flottant="assistant"
        >
          <header className="asst-entete">
            <Avatar tete />
            <div className="asst-entete-texte">
              <p className="asst-titre" id="asst-titre">
                Assistant
              </p>
              <p className="asst-sous-titre">
                Réponses automatiques — Killian relit tout
              </p>
            </div>
            <button
              type="button"
              className="asst-fermer"
              aria-label="Fermer l’assistant"
              onClick={fermer}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </header>

          <div
            className="asst-fil"
            role="log"
            aria-live="polite"
            aria-relevant="additions text"
            ref={fil}
          >
            <div className="asst-ligne asst-ligne--assistant">
              <Avatar taille={28} />
              <p className="asst-bulle asst-bulle--assistant">{accueil}</p>
            </div>

            {messages.length === 0 && !erreur && (
              <div className="asst-suggestions">
                {invite.suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    className="asst-suggestion"
                    onClick={() => envoyer(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`asst-ligne asst-ligne--${message.role}`}
              >
                {message.role === "assistant" && <Avatar taille={28} />}
                <p className={`asst-bulle asst-bulle--${message.role}`}>
                  {message.texte}
                </p>
              </div>
            ))}

            {envoi && (
              <div className="asst-ligne asst-ligne--assistant">
                <Avatar taille={28} />
                <p className="asst-attente" aria-label="L’assistant écrit">
                  <span />
                  <span />
                  <span />
                </p>
              </div>
            )}

            {erreur && (
              <div className="asst-erreur" role="status">
                <p>{erreur.texte}</p>
                {erreur.liens === "wa" && (
                  <a href={site.whatsappLien} target="_blank" rel="noopener">
                    Écrire sur WhatsApp
                  </a>
                )}
                {erreur.liens === "deux" && (
                  <>
                    <a href={site.whatsappLien} target="_blank" rel="noopener">
                      WhatsApp
                    </a>
                    <a href={site.telephoneHref}>Appeler le {site.telephone}</a>
                  </>
                )}
              </div>
            )}

            {recap && (
              <div className="asst-recap">
                <p>C’est transmis à Killian.</p>
                <a href={site.whatsappLien} target="_blank" rel="noopener">
                  WhatsApp
                </a>
                <a href={site.telephoneHref}>Appeler le {site.telephone}</a>
              </div>
            )}
          </div>

          <div className="asst-saisie">
            <div className="asst-champ">
              <label htmlFor="asst-message" className="asst-vr">
                Votre message
              </label>
              <textarea
                id="asst-message"
                ref={champ}
                rows={1}
                maxLength={MESSAGE_MAX}
                value={saisie}
                placeholder="Écrivez votre message…"
                disabled={envoi || bloque}
                onChange={(evenement) => setSaisie(evenement.target.value)}
                onKeyDown={surToucheChamp}
              />
              <button
                type="button"
                className="asst-envoyer"
                disabled={envoi || bloque || !saisie.trim()}
                aria-label="Envoyer"
                onClick={() => envoyer(saisie)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M3.4 20.5l17.8-8.5L3.4 3.5 3 10.2l11.4 1.8L3 13.8z" fill="currentColor" stroke="none" />
                </svg>
              </button>
            </div>
            <p className="asst-note">
              Réponses automatiques. Vos coordonnées sont transmises à Killian ·{" "}
              <a href="/confidentialite">Politique de confidentialité</a>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
