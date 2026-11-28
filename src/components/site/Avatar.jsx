"use client";

/* Avatar de l'assistant : la marque « kl », disque moka et lettres crème.
 *
 * Le fichier est `public/avatar.svg` (tracés purs, aucune police, palette du
 * site) : il remplace les initiales qui tenaient l'emplacement. Déposer un autre
 * visuel au même chemin suffit à le changer — rien ici ne dépend de son contenu.
 *
 * Décoratif : le nom est déjà porté par le titre de la fenêtre, donc
 * `aria-hidden` sur l'ensemble et `alt=""` sur l'image. Le point « en ligne »
 * est lui aussi décoratif (le sous-titre dit « Réponses automatiques »).
 */

const MARQUE = "/avatar.svg";

export function Avatar({ taille = 40 }) {
  return (
    <span
      className="asst-avatar"
      aria-hidden="true"
      style={{ "--avatar-taille": `${taille}px` }}
    >
      <img
        className="asst-avatar-photo"
        src={MARQUE}
        alt=""
        width={taille}
        height={taille}
        decoding="async"
      />
      <span className="asst-en-ligne" />
    </span>
  );
}
