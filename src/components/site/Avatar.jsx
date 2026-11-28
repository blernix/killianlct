"use client";

import { useState } from "react";

/* Avatar de l'assistant : le visage de Killian.
 *
 * La photo n'est pas encore fournie. Déposer le fichier dans
 * `public/avatar-killian.jpg` suffit : rien d'autre à changer, le composant
 * bascule tout seul dessus. Tant qu'elle manque (erreur de chargement), les
 * initiales « KL » tiennent l'emplacement, à la même taille, sans décaler la
 * mise en page.
 *
 * Décoratif : le nom est déjà porté par le titre de la fenêtre, donc
 * `aria-hidden` sur l'ensemble et `alt=""` sur l'image. Le point « en ligne »
 * est lui aussi décoratif (le sous-titre dit « Réponses automatiques »).
 */

const PHOTO = "/avatar-killian.jpg";

export function Avatar({ taille = 40 }) {
  const [photoCasse, setPhotoCasse] = useState(false);

  return (
    <span
      className="asst-avatar"
      aria-hidden="true"
      style={{ "--avatar-taille": `${taille}px` }}
    >
      {/* Les initiales restent dessous : tant que la photo n'existe pas (404,
          chargement en cours), le cercle n'est jamais vide. */}
      <span className="asst-avatar-initiales">KL</span>
      {!photoCasse && (
        <img
          className="asst-avatar-photo"
          src={PHOTO}
          alt=""
          width={taille}
          height={taille}
          decoding="async"
          onError={() => setPhotoCasse(true)}
        />
      )}
      <span className="asst-en-ligne" />
    </span>
  );
}
