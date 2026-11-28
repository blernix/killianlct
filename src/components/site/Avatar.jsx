"use client";

/* Avatar de l'assistant, deux visuels selon l'endroit :
 * - la marque « kl » (`public/avatar.svg`, tracés purs, palette du site) dans
 *   les bulles de conversation ;
 * - la tête de Killian (`public/avatars/killian-tete-128.png`, déjà ronde et
 *   détourée) dans l'en-tête de la fenêtre et la bulle d'invitation.
 * Le détourage fait le rond : la variante `tete` retire la pastille moka et le
 * `border-radius`, qui rognerait le bord du visage.
 *
 * Décoratif : le nom est déjà porté par le titre de la fenêtre, donc
 * `aria-hidden` sur l'ensemble et `alt=""` sur l'image. Le point « en ligne »
 * est lui aussi décoratif (le sous-titre dit « Réponses automatiques »).
 */

const MARQUE = "/avatar.svg";
const TETE = "/avatars/killian-tete-128.png";

export function Avatar({ taille = 40, tete = false }) {
  return (
    <span
      className={`asst-avatar${tete ? " asst-avatar--tete" : ""}`}
      aria-hidden="true"
      style={{ "--avatar-taille": `${taille}px` }}
    >
      <img
        className="asst-avatar-photo"
        src={tete ? TETE : MARQUE}
        alt=""
        width={taille}
        height={taille}
        decoding="async"
      />
      <span className="asst-en-ligne" />
    </span>
  );
}
