"use client";

import { useEffect, useState } from "react";

/* Visibilité commune aux contrôles flottants (WhatsApp, assistant).
 *
 * Deux règles, les mêmes pour les deux :
 *  - invisibles sur le premier écran : le héros garde son CTA principal seul ;
 *  - effacés devant tout élément marqué `data-masque-flottant` (bouton d'envoi du
 *    formulaire, pied de page, menu mobile ouvert, fenêtre de l'assistant).
 *
 * Un seul observateur pour les deux boutons : ils apparaissent et disparaissent
 * ensemble, jamais l'un sans l'autre.
 */
const SEUIL_PX = 400;

export function useFlottantEtat() {
  const [defile, setDefile] = useState(false);
  const [masque, setMasque] = useState(false);

  useEffect(() => {
    const mesurer = () => setDefile(window.scrollY > SEUIL_PX);
    mesurer();
    window.addEventListener("scroll", mesurer, { passive: true });
    return () => window.removeEventListener("scroll", mesurer);
  }, []);

  useEffect(() => {
    const visibles = new Set();
    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const entree of entrees) {
          if (entree.isIntersecting) visibles.add(entree.target);
          else visibles.delete(entree.target);
        }
        setMasque(visibles.size > 0);
      },
      { threshold: 0, rootMargin: "0px 0px -4px 0px" }
    );

    const branchees = new Set();
    const reconcilier = () => {
      const cibles = new Set(document.querySelectorAll("[data-masque-flottant]"));
      for (const cible of cibles) {
        if (!branchees.has(cible)) {
          branchees.add(cible);
          observateur.observe(cible);
        }
      }
      for (const cible of [...branchees]) {
        if (!cibles.has(cible)) {
          branchees.delete(cible);
          observateur.unobserve(cible);
          visibles.delete(cible);
        }
      }
      setMasque(visibles.size > 0);
    };

    reconcilier();
    const veille = new MutationObserver(reconcilier);
    veille.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-masque-flottant"],
    });

    return () => {
      observateur.disconnect();
      veille.disconnect();
    };
  }, []);

  return { defile, masque };
}

/* Le cas courant : le contrôle est-il visible ? (après le seuil, et non masqué) */
export function useFlottantVisible() {
  const { defile, masque } = useFlottantEtat();
  return defile && !masque;
}

/* Umami : no-op si le script n'est pas chargé (bloqué, hors ligne). */
export function umami(evenement) {
  try {
    window.umami?.track?.(evenement);
  } catch {
    /* la mesure ne doit jamais casser l'interface */
  }
}
