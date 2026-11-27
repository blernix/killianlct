"use client";

import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { site } from "@/content/site";

/* Formulaire de contact.
 *
 * EmailJS côté navigateur (export statique : aucune route serveur).
 * Service, template et noms de variables sont INCHANGÉS par rapport à la version
 * précédente : name, email, subject, message, company, budget, selectedOffer.
 * Les clés viennent de .env.local (NEXT_PUBLIC_EMAILJS_*), jamais du code.
 *
 * Améliorations : validation par champ, aria-invalid/aria-describedby, quatre
 * états (idle / envoi / succès / erreur), saisie conservée en cas d'erreur,
 * repli mailto visible, anti-spam sans captcha (champ piège + délai minimal),
 * consentement explicite.
 */

const DELAI_MINIMAL_MS = 2500;

const CHAMPS_VIDES = {
  nom: "",
  email: "",
  entreprise: "",
  sujet: "",
  message: "",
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
  const [erreurGlobale, setErreurGlobale] = useState("");
  const [sujet, setSujet] = useState("");
  const debut = useRef(0);
  const piege = useRef(null);
  const premierChamp = useRef(null);

  /* Le sujet peut arriver par l'URL (?sujet=…), posé par les liens des offres.
     Lu après le montage : l'export statique n'a pas de serveur pour le faire, et
     l'état ne peut pas dépendre de window au premier rendu (hydratation). */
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

  const envoyer = async (evenement) => {
    evenement.preventDefault();
    if (etat === "envoi") return;

    const erreursTrouvees = valider(champs, consentement);
    setErreurs(erreursTrouvees);
    setTouches({ nom: true, email: true, message: true, consentement: true });
    setErreurGlobale("");

    if (Object.keys(erreursTrouvees).length > 0) {
      const premier = document.querySelector('[aria-invalid="true"]');
      if (premier) premier.focus();
      return;
    }

    /* Anti-spam sans captcha : un champ piège qu'aucun humain ne voit, et un
       délai minimal entre l'arrivée sur la page et l'envoi. */
    const tropRapide = Date.now() - debut.current < DELAI_MINIMAL_MS;
    if (piege.current?.value || tropRapide) {
      setEtat("erreur");
      setErreurGlobale(
        "L’envoi n’a pas abouti. Réessayez dans un instant, ou écrivez-moi directement."
      );
      return;
    }

    setEtat("envoi");
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        {
          name: champs.nom.trim(),
          email: champs.email.trim(),
          company: champs.entreprise.trim() || "Non spécifié",
          subject: sujet || "Contact depuis killian-lecrut.com",
          message: champs.message.trim(),
          budget: "Non spécifié",
          selectedOffer: "Non spécifié",
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      );
      setEtat("succes");
    } catch {
      /* La saisie reste dans le formulaire : rien n'est effacé. */
      setEtat("erreur");
      setErreurGlobale(
        "L’envoi n’a pas abouti. Votre message est toujours là : réessayez, ou écrivez-moi directement."
      );
    }
  };

  if (etat === "succes") {
    return (
      <div className="retour retour--succes" role="status">
        <div>
          <strong>Message envoyé.</strong>
          Je réponds moi-même, du lundi au vendredi. Si c’est urgent, vous pouvez
          aussi m’appeler au {site.telephone}.
        </div>
      </div>
    );
  }

  const champErreur = (nom) => touches[nom] && erreurs[nom];

  return (
    <form className="formulaire" onSubmit={envoyer} noValidate>
      {etat === "erreur" && erreurGlobale && (
        <div className="retour retour--erreur" role="alert">
          <div>
            <strong>L’envoi n’a pas abouti.</strong>
            {erreurGlobale.replace("L’envoi n’a pas abouti. ", "")}{" "}
            <a href={`mailto:${site.email}?subject=${encodeURIComponent(sujet || "Mon site — prise de contact")}`}>
              {site.email}
            </a>
            <br />
            Ou par téléphone : <a href={site.telephoneHref}>{site.telephone}</a>.
          </div>
        </div>
      )}

      <div className="champ">
        <label htmlFor="nom">
          Votre nom <span className="obligatoire">obligatoire</span>
        </label>
        <input
          id="nom"
          name="nom"
          ref={premierChamp}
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

      <div className="champ">
        <label htmlFor="entreprise">Votre activité (facultatif)</label>
        <input
          id="entreprise"
          name="entreprise"
          type="text"
          autoComplete="organization"
          value={champs.entreprise}
          onChange={modifier("entreprise")}
        />
      </div>

      <div className="champ">
        <label htmlFor="message">
          Votre projet <span className="obligatoire">obligatoire</span>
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

      {/* champ piège : invisible pour les humains, ignoré au clavier */}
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
          aria-describedby={champErreur("consentement") ? "erreur-consentement" : undefined}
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
        disabled={etat === "envoi"}
        aria-busy={etat === "envoi"}
      >
        {etat === "envoi" ? "Envoi en cours…" : "Envoyer le message"}
      </button>

      <p className="aide">
        Pas envie d’un formulaire ? Écrivez-moi directement à{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </form>
  );
}
