"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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

const ACCUEIL =
  "Bonjour, je suis l’assistant de Killian. Qu’est-ce que vous faites, et qu’est-ce qui vous amène ?";

/* Des amorces ouvertes : elles aident à parler sans ranger le visiteur dans une
   case. Le serveur ne propose plus de catalogue, l'interface non plus. */
const SUGGESTIONS = [
  "Je ne sais pas encore ce qu’il me faut",
  "Mon site est dépassé",
  "Je veux être trouvé sur Google",
];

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

/* Invitation proactive. Solliciter sans harceler : une fois, puis silence. */
const CLE_VUE = "assistant-invitation-vue"; // localStorage : 30 jours
const CLE_VUE_SESSION = "assistant-invitation-vue-session"; // sessionStorage : l'onglet
const TRENTE_JOURS = 30 * 24 * 60 * 60 * 1000;
const INVITATION_TEXTE = "Une question ? Je peux vous aider à y voir plus clair.";
const INVITATION_DELAI_ARTICLE = 70000; // pages où le visiteur lit
const INVITATION_DELAI_ACCUEIL = 100000;
const INVITATION_DEFILE = 0.4; // 40 % de la hauteur défilable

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
async function demanderReponse(session, message) {
  const depart = performance.now();
  const reponse = await fetch("/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({ session, message }),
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

function invitationDejaVue() {
  try {
    const vu = window.localStorage.getItem(CLE_VUE);
    if (vu) {
      const ecoule = Date.now() - Number(vu);
      if (Number.isFinite(ecoule) && ecoule < TRENTE_JOURS) return true;
    }
  } catch {
    /* localStorage bloqué : on s'appuie sur le drapeau de session */
  }
  try {
    if (window.sessionStorage.getItem(CLE_VUE_SESSION)) return true;
  } catch {
    /* rien */
  }
  return false;
}

function marquerInvitationVue() {
  try {
    window.localStorage.setItem(CLE_VUE, String(Date.now()));
  } catch {
    /* rien */
  }
  try {
    window.sessionStorage.setItem(CLE_VUE_SESSION, "1");
  } catch {
    /* rien */
  }
}

/* Sur quelles pages la question se pose ? Ailleurs, on ne sollicite pas. */
function typeDePage(chemin) {
  if (chemin === "/contact") return "aucune";
  if (chemin === "/") return "accueil";
  if (
    chemin === "/realisations" ||
    chemin === "/a-propos" ||
    chemin.startsWith("/services/")
  ) {
    return "lecture";
  }
  return "aucune";
}

function defilementSuffisant() {
  const hauteur = document.documentElement.scrollHeight - window.innerHeight;
  if (hauteur <= 0) return true;
  return window.scrollY / hauteur >= INVITATION_DEFILE;
}

export function Assistant() {
  const { defile, masque } = useFlottantEtat();
  const [ouvert, setOuvert] = useState(false);
  const [messages, setMessages] = useState([]);
  const [saisie, setSaisie] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState(null);
  const [bloque, setBloque] = useState(false);
  const [recap, setRecap] = useState(false);
  const [invitation, setInvitation] = useState(false);

  const session = useRef(null);
  const panneau = useRef(null);
  const champ = useRef(null);
  const bouton = useRef(null);
  const fil = useRef(null);
  const ouvertRef = useRef(false);
  const nbEnvoyes = useRef(0);
  const invitationMontree = useRef(false);

  useEffect(() => {
    ouvertRef.current = ouvert;
  }, [ouvert]);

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

  /* Le fil suit la conversation. */
  useEffect(() => {
    if (fil.current) fil.current.scrollTop = fil.current.scrollHeight;
  }, [messages, envoi, erreur, recap]);

  /* Invitation : un seul essai par chargement de page, une fois par session,
     jamais dans les 30 jours qui suivent une fermeture. */
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const chemin = window.location.pathname.replace(/\/+$/, "") || "/";
    const page = typeDePage(chemin);
    if (page === "aucune" || invitationDejaVue()) return undefined;

    let echeance = false;
    let affichee = false;

    const montrer = () => {
      if (affichee || ouvertRef.current) return;
      affichee = true;
      /* La session retient qu'elle a été vue : même en cas de rechargement,
         pas de seconde invitation dans le même onglet. */
      try {
        window.sessionStorage.setItem(CLE_VUE_SESSION, "1");
      } catch {
        /* rien */
      }
      invitationMontree.current = true;
      setInvitation(true);
      umami("assistant-invitation-affichee");
    };

    const verifier = () => {
      if (!echeance || affichee || ouvertRef.current) return;
      if (page === "lecture" && !defilementSuffisant()) return;
      montrer();
    };

    const minuterie = setTimeout(() => {
      echeance = true;
      verifier();
    }, page === "lecture" ? INVITATION_DELAI_ARTICLE : INVITATION_DELAI_ACCUEIL);

    /* Sur les pages de lecture, il faut aussi 40 % de défilement : on guette
       plutôt que de renoncer, le visiteur peut défiler après l'échéance. */
    if (page === "lecture") {
      window.addEventListener("scroll", verifier, { passive: true });
    }
    return () => {
      clearTimeout(minuterie);
      window.removeEventListener("scroll", verifier);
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
    if (invitationMontree.current) {
      invitationMontree.current = false;
      setInvitation(false);
      marquerInvitationVue();
    }
    setOuvert(true);
    umami("assistant-ouvert");
  };

  const fermerInvitation = () => {
    invitationMontree.current = false;
    setInvitation(false);
    marquerInvitationVue();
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
        texte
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

  return (
    <>
      <button
        type="button"
        ref={bouton}
        className="asst-bouton"
        data-visible={defile || ouvert || invitation ? "true" : "false"}
        aria-label="Ouvrir l’assistant"
        aria-expanded={ouvert}
        aria-controls="fenetre-assistant"
        title="Assistant"
        tabIndex={defile || ouvert || invitation ? 0 : -1}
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
        <div className="asst-invitation" role="status">
          <Avatar taille={32} tete />
          <p>{INVITATION_TEXTE}</p>
          <div className="asst-invitation-actions">
            <button
              type="button"
              className="asst-invitation-discuter"
              onClick={repondreInvitation}
            >
              Discuter
            </button>
            <button
              type="button"
              className="asst-invitation-fermer"
              aria-label="Masquer l’invitation"
              onClick={fermerInvitation}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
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
              <p className="asst-bulle asst-bulle--assistant">{ACCUEIL}</p>
            </div>

            {messages.length === 0 && !erreur && (
              <div className="asst-suggestions">
                {SUGGESTIONS.map((suggestion) => (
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
