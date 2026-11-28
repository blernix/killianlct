"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

/* Formulaire de contact.
 *
 * Envoi vers l'API du site : POST /api/contact (Brevo côté serveur). Aucune clé
 * dans le front, aucune variable NEXT_PUBLIC_* : le navigateur ne connaît que
 * l'URL relative. Le site reste un export statique.
 *
 * Codes de l'API (api/README.md) :
 *   201 envoyé · 202 accepté sans envoi (piège ou délai trop court)
 *   400 validation, `fields` par champ · 413 trop gros · 429 trop de messages
 *   502 Brevo en échec
 *
 * États : idle / envoi / succes / erreur. En cas d'échec la saisie reste dans
 * les champs et le repli (email + WhatsApp + appel) est affiché.
 */

const DELAI_TIMEOUT_MS = 12000;

const CHAMPS_VIDES = {
  nom: "",
  email: "",
  entreprise: "",
  message: "",
};

/* Messages du serveur, traduits pour un visiteur. Les erreurs par champ
   arrivent dans `fields` et s'affichent sous le champ concerné. */
const MESSAGES = {
  trop: `Trop de messages envoyés. Réessayez dans quelques minutes ou écrivez directement à ${site.email}`,
  gros: "Votre message est trop long. Raccourcissez-le ou écrivez-moi par email.",
  serveur:
    "Le service d’envoi ne répond pas pour le moment. Votre message est toujours là : réessayez, ou écrivez-moi directement.",
  reseau:
    "La connexion a été interrompue. Votre message est toujours là : réessayez, ou écrivez-moi directement.",
  lente:
    "L’envoi a pris trop de temps et a été interrompu. Votre message est toujours là : réessayez, ou écrivez-moi directement.",
};

function valider(champs, consentement) {
  const erreurs = {};

  if (!champs.nom.trim()) {
    erreurs.nom = "Indiquez votre nom.";
  } else if (champs.nom.trim().length < 2) {
    erreurs.nom = "Deux caractères au moins.";
  }

  const email = champs.email.trim();
  if (!email) {
    erreurs.email = "Indiquez une adresse pour vous répondre.";
  } else if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) {
    erreurs.email = "Cette adresse ne semble pas valide.";
  }

  const message = champs.message.trim();
  if (!message) {
    erreurs.message = "Dites-moi en deux mots ce dont vous avez besoin.";
  } else if (message.length < 20) {
    erreurs.message = "Encore un peu de détail (20 caractères minimum).";
  }

  if (!consentement) {
    erreurs.consentement =
      "J’ai besoin de votre accord pour vous répondre par email.";
  }

  return erreurs;
}

export function ContactForm() {
  const [champs, setChamps] = useState(CHAMPS_VIDES);
  const [consentement, setConsentement] = useState(false);
  const [erreurs, setErreurs] = useState({});
  const [touches, setTouches] = useState({});
  const [etat, setEtat] = useState("idle"); // idle | envoi | succes | erreur
  const [messageEchec, setMessageEchec] = useState("");
  const debut = useRef(0);
  const piege = useRef(null);
  const [sujet, setSujet] = useState("");

  /* Le sujet peut arriver par l'URL (?sujet=…), posé par les liens des offres.
     Lu après le montage : l'export statique n'a pas de serveur pour le faire, et
     l'état ne peut pas dépendre de window au premier rendu (hydratation).
     Il ne part pas dans la requête (l'API n'a pas de champ sujet) : il sert de
     sujet au message de repli si l'envoi échoue. */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sujetUrl = params.get("sujet");
    /* eslint-disable-next-line react-hooks/set-state-in-effect -- valeur lue
       dans l'URL au montage, pas de dérivation possible pendant le rendu */
    if (sujetUrl) setSujet(sujetUrl.slice(0, 120));
    debut.current = Date.now();
  }, []);

  const modifier = (nom) => (evenement) => {
    setChamps((actuel) => ({ ...actuel, [nom]: evenement.target.value }));
    if (touches[nom]) {
      setErreurs((actuels) => {
        const suivant = { ...actuels };
        delete suivant[nom];
        return suivant;
      });
    }
  };

  const sortir = (nom) => () => setTouches((actuel) => ({ ...actuel, [nom]: true }));

  /* Le focus ne peut pas etre pose dans le gestionnaire de submit : React n'a
     pas encore peint les messages d'erreur a cet instant. On leve un drapeau,
     et l'effet ci-dessous vise le premier champ fautif une fois le rendu fait. */
  const aFocaliser = useRef(false);

  useEffect(() => {
    if (!aFocaliser.current) return;
    aFocaliser.current = false;
    const premier = document.querySelector('#contact [aria-invalid="true"]');
    if (premier) premier.focus();
  }, [erreurs, etat]);

  const envoyer = async (evenement) => {
    evenement.preventDefault();
    if (etat === "envoi") return;

    const erreursTrouvees = valider(champs, consentement);
    setErreurs(erreursTrouvees);
    setTouches({ nom: true, email: true, message: true, consentement: true });
    setMessageEchec("");

    if (Object.keys(erreursTrouvees).length > 0) {
      setEtat("idle");
      aFocaliser.current = true;
      return;
    }

    setEtat("envoi");
    const controleur = new AbortController();
    const minuterie = setTimeout(() => controleur.abort(), DELAI_TIMEOUT_MS);

    try {
      const reponse = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        signal: controleur.signal,
        body: JSON.stringify({
          nom: champs.nom.trim(),
          email: champs.email.trim(),
          entreprise: champs.entreprise.trim(),
          message: champs.message.trim(),
          consentement,
          /* Champ piège : vide pour un humain (il est hors écran et hors Tab).
             Rempli par un robot, il part quand même et l'API répond 202 sans
             rien envoyer. */
          site_web: piege.current ? piege.current.value : "",
          elapsed: Date.now() - debut.current,
        }),
      });

      /* 201 = envoyé. 202 = accepté sans envoi (piège, ou message arrivé trop
         vite pour un humain) : même retour au visiteur, rien à lui expliquer. */
      if (reponse.status === 201 || reponse.status === 202) {
        setChamps(CHAMPS_VIDES);
        setConsentement(false);
        setErreurs({});
        setTouches({});
        setEtat("succes");
        return;
      }

      if (reponse.status === 400) {
        const donnees = await reponse.json().catch(() => null);
        const parChamp = donnees && donnees.fields ? donnees.fields : {};
        setErreurs(parChamp);
        setTouches({
          nom: true,
          email: true,
          entreprise: true,
          message: true,
          consentement: true,
        });
        setEtat("idle");
        aFocaliser.current = true;
        return;
      }

      if (reponse.status === 429) {
        setMessageEchec(MESSAGES.trop);
        setEtat("erreur");
        return;
      }

      if (reponse.status === 413) {
        setMessageEchec(MESSAGES.gros);
        setEtat("erreur");
        return;
      }

      setMessageEchec(MESSAGES.serveur);
      setEtat("erreur");
    } catch (erreur) {
      const interrompu = erreur && erreur.name === "AbortError";
      setMessageEchec(interrompu ? MESSAGES.lente : MESSAGES.reseau);
      setEtat("erreur");
    } finally {
      clearTimeout(minuterie);
    }
  };

  if (etat === "succes") {
    return (
      <div className="retour retour--succes" role="status">
        <div>
          <strong>Message envoyé.</strong>
          Je réponds moi-même, du lundi au vendredi. Si c’est plus simple pour
          vous, écrivez-moi sur{" "}
          <a href={site.whatsappLien} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>{" "}
          ou appelez le <a href={site.telephoneHref}>{site.telephone}</a>.
        </div>
      </div>
    );
  }

  const champErreur = (nom) => touches[nom] && erreurs[nom];

  return (
    <form id="contact" className="formulaire" onSubmit={envoyer} noValidate>
      {etat === "erreur" && messageEchec && (
        <div className="retour retour--erreur" role="alert">
          <div>
            <strong>L’envoi n’a pas abouti.</strong>
            {messageEchec}{" "}
            <br />
            Email :{" "}
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(sujet || "Mon site — prise de contact")}`}
            >
              {site.email}
            </a>
            <br />
            WhatsApp :{" "}
            <a href={site.whatsappLien} target="_blank" rel="noopener noreferrer">
              {site.whatsappNumero}
            </a>{" "}
            — Appel :{" "}
            <a href={site.telephoneHref}>{site.telephone}</a>
          </div>
        </div>
      )}

      <div className="form-bloc">
        <p className="form-etape">
          <span className="form-num">01</span> Vous
        </p>
        <div className="form-duo">
          <div className="champ">
            <label htmlFor="nom">
          Votre nom <span className="obligatoire">obligatoire</span>
        </label>
        <input
          id="nom"
          name="nom"
          type="text"
          autoComplete="name"
          value={champs.nom}
          onChange={modifier("nom")}
          onBlur={sortir("nom")}
          aria-invalid={champErreur("nom") ? "true" : undefined}
          aria-describedby={champErreur("nom") ? "erreur-nom" : undefined}
          required
        />
        {champErreur("nom") && (
          <p className="erreur" id="erreur-nom">
            {erreurs.nom}
          </p>
        )}
      </div>

      <div className="champ">
        <label htmlFor="email">
          Votre email <span className="obligatoire">obligatoire</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={champs.email}
          onChange={modifier("email")}
          onBlur={sortir("email")}
          aria-invalid={champErreur("email") ? "true" : undefined}
          aria-describedby={champErreur("email") ? "erreur-email" : "aide-email"}
          required
        />
        {champErreur("email") ? (
          <p className="erreur" id="erreur-email">
            {erreurs.email}
          </p>
        ) : (
          <p className="aide" id="aide-email">
            Elle sert uniquement à vous répondre.
          </p>
        )}
      </div>

        </div>
        <div className="champ">
          <label htmlFor="entreprise">Votre activité (facultatif)</label>
        <input
          id="entreprise"
          name="entreprise"
          type="text"
          autoComplete="organization"
          maxLength={80}
          value={champs.entreprise}
          onChange={modifier("entreprise")}
          aria-invalid={champErreur("entreprise") ? "true" : undefined}
          aria-describedby={
            champErreur("entreprise") ? "erreur-entreprise" : undefined
          }
        />
        {champErreur("entreprise") && (
          <p className="erreur" id="erreur-entreprise">
            {erreurs.entreprise}
          </p>
        )}
      </div>

      </div>

      <div className="form-bloc">
        <p className="form-etape">
          <span className="form-num">02</span> Votre projet
        </p>
        <div className="champ">
          <label htmlFor="message">
            Votre message <span className="obligatoire">obligatoire</span>
          </label>
        <textarea
          id="message"
          name="message"
          value={champs.message}
          onChange={modifier("message")}
          onBlur={sortir("message")}
          aria-invalid={champErreur("message") ? "true" : undefined}
          aria-describedby={champErreur("message") ? "erreur-message" : undefined}
          placeholder="Ce que vous faites, ce que vous attendez d’un site, et pour quand."
          required
        />
        {champErreur("message") && (
          <p className="erreur" id="erreur-message">
            {erreurs.message}
          </p>
        )}
      </div>

      </div>

      {/* Champ piège : hors écran, hors Tab, masqué aux lecteurs d'écran.
          Un humain ne le voit ni ne le remplit ; un robot le remplit. */}
      <div className="piege" aria-hidden="true">
        <label htmlFor="site_web">Ne remplissez pas ce champ</label>
        <input
          id="site_web"
          name="site_web"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          ref={piege}
        />
      </div>

      <div className="form-fin">
        <div className={`consentement ${champErreur("consentement") ? "erreur-champ" : ""}`.trim()}>
        <input
          id="consentement"
          name="consentement"
          type="checkbox"
          checked={consentement}
          onChange={(evenement) => {
            setConsentement(evenement.target.checked);
            setErreurs((actuels) => {
              const suivant = { ...actuels };
              delete suivant.consentement;
              return suivant;
            });
          }}
          aria-invalid={champErreur("consentement") ? "true" : undefined}
          aria-describedby={
            champErreur("consentement") ? "erreur-consentement" : undefined
          }
          required
        />
        <label htmlFor="consentement">
          J’accepte que mes informations servent à me répondre.{" "}
          <a href="/confidentialite">Politique de confidentialité</a>
          {champErreur("consentement") && (
            <span className="erreur" id="erreur-consentement" style={{ display: "block" }}>
              {erreurs.consentement}
            </span>
          )}
        </label>
      </div>

      <button
        type="submit"
        className="btn btn-solid btn--wide"
        data-masque-flottant="envoi"
        disabled={etat === "envoi"}
        aria-busy={etat === "envoi"}
      >
        {etat === "envoi" ? "Envoi…" : "Envoyer le message"}
      </button>

        <p className="form-note">
          Vous recevez une copie de votre message par email.
        </p>

      <p className="aide">
        Pas envie d’un formulaire ? Écrivez-moi à{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> ou sur{" "}
        <a href={site.whatsappLien} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
        .
        </p>
      </div>
    </form>
  );
}
