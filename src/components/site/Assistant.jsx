"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { umami, useFlottantVisible } from "./use-flottant";

/* Fenêtre de l'assistant.
 *
 * Le serveur fait tout le travail : POST /api/chat rend la réponse, gère les
 * quotas, la mémoire de la conversation et l'envoi du récapitulatif à Killian.
 * Ici, uniquement l'interface : accueil, suggestions, fil, attente, erreurs.
 *
 * Le texte de l'API est rendu en texte ({expression}) et jamais en HTML : pas
 * d'innerHTML, donc pas d'injection possible depuis la réponse du modèle.
 */

const ACCUEIL =
  "Bonjour, je suis l’assistant de Killian. Dites-moi ce dont vous avez besoin : un site vitrine, une boutique, ou des rendez-vous en ligne ?";

const SUGGESTIONS = [
  "Un site vitrine",
  "Vendre en ligne",
  "Prendre des rendez-vous",
];

const CLE_SESSION = "chat-session";
// Le serveur coupe a 600 caracteres (MAX_CHARS dans api/chat.js) : on aligne
// pour que le refus arrive avant l'envoi, pas apres.
const MESSAGE_MAX = 600;

/* Le message est un petit objet : type d'affichage, texte, et éventuellement
   les liens de repli à proposer sous la bulle. */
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
  const visible = useFlottantVisible();
  const [ouvert, setOuvert] = useState(false);
  const [messages, setMessages] = useState([]);
  const [saisie, setSaisie] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState(null);
  const [bloque, setBloque] = useState(false);
  const [recap, setRecap] = useState(false);

  const session = useRef(null);
  const panneau = useRef(null);
  const champ = useRef(null);
  const bouton = useRef(null);
  const fil = useRef(null);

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
    setOuvert(true);
    umami("assistant-ouvert");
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

  const envoyer = async (texteBrut) => {
    const texte = String(texteBrut || "").trim();
    if (!texte || envoi || bloque) return;
    if (texte.length > MESSAGE_MAX) {
      setErreur(ERREURS.long);
      return;
    }

    session.current = session.current || identifiantSession();
    setMessages((actuels) => [...actuels, { role: "visiteur", texte }]);
    setSaisie("");
    setErreur(null);
    setEnvoi(true);
    umami("assistant-message");

    try {
      const reponse = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ session: session.current, message: texte }),
      });

      const donnees = await reponse.json().catch(() => null);

      if (reponse.ok && donnees?.ok && typeof donnees.reply === "string") {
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
      if (reponse.status === 410 || reponse.status === 403) {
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

      if (reponse.status === 413) {
        setErreur(ERREURS.long);
        return;
      }

      if (reponse.status === 429 && code === "conversation_over") {
        setErreur(ERREURS.termine);
        setBloque(true);
        return;
      }

      if (reponse.status === 429) {
        setErreur(ERREURS.quota);
        return;
      }

      setErreur(ERREURS.indisponible);
    } catch {
      setErreur(ERREURS.indisponible);
    } finally {
      setEnvoi(false);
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
        data-visible={visible || ouvert ? "true" : "false"}
        aria-label="Ouvrir l’assistant"
        aria-expanded={ouvert}
        aria-controls="fenetre-assistant"
        title="Assistant"
        tabIndex={visible || ouvert ? 0 : -1}
        onClick={() => (ouvert ? fermer() : ouvrir())}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            d="M4 5.5A1.5 1.5 0 015.5 4h13A1.5 1.5 0 0120 5.5v9a1.5 1.5 0 01-1.5 1.5H10l-4.2 3.4a.6.6 0 01-.97-.47V16H5.5A1.5 1.5 0 014 14.5v-9z"
            fill="currentColor"
          />
        </svg>
      </button>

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
            <div>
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
            <p className="asst-bulle asst-bulle--assistant">{ACCUEIL}</p>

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
              <p
                key={`${message.role}-${index}`}
                className={`asst-bulle asst-bulle--${message.role}`}
              >
                {message.texte}
              </p>
            ))}

            {envoi && (
              <p className="asst-attente" aria-label="L’assistant écrit">
                <span />
                <span />
                <span />
              </p>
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
