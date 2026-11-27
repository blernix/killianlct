"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

/* Bouton WhatsApp flottant.
 *
 * Trois règles, dans cet ordre :
 *  1. invisible sur le premier écran : le héros garde son CTA principal seul ;
 *  2. il apparaît après ~400 px de défilement ;
 *  3. il s'efface devant tout élément interactif marqué `data-masque-flottant`
 *     (bouton d'envoi du formulaire, pied de page, menu mobile ouvert). Un bouton
 *     fixe qui recouvre « Envoyer » est un bug, pas un détail.
 *
 * `prefers-reduced-motion` : la transition est coupée en CSS, le bouton apparaît
 * d'un coup. Le glyphe est un SVG inline (aucune image ni police d'icônes).
 */

export const GLYPHE_WHATSAPP =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z";

const SEUIL_PX = 400;

export function BoutonWhatsApp() {
  const [defile, setDefile] = useState(false);
  const [masque, setMasque] = useState(false);
  const sousLesYeux = useRef(new Set());

  /* Apparition après le premier écran. */
  useEffect(() => {
    const mesurer = () => setDefile(window.scrollY > SEUIL_PX);
    mesurer();
    window.addEventListener("scroll", mesurer, { passive: true });
    return () => window.removeEventListener("scroll", mesurer);
  }, []);

  /* Effacement devant les éléments marqués. Les cibles apparaissent et
     disparaissent (menu mobile, formulaire remplacé par la confirmation) : on
     réconcilie à chaque changement du DOM ou de l'attribut. */
  useEffect(() => {
    const visibles = new Set();
    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const entree of entrees) {
          if (entree.isIntersecting) visibles.add(entree.target);
          else visibles.delete(entree.target);
        }
        sousLesYeux.current = visibles;
        setMasque(visibles.size > 0);
      },
      { threshold: 0, rootMargin: "0px 0px -4px 0px" }
    );

    const branchees = new Set();
    const reconcilier = () => {
      const cibles = new Set(
        document.querySelectorAll("[data-masque-flottant]")
      );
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
      sousLesYeux.current = visibles;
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

  const visible = defile && !masque;

  return (
    <a
      className="wa-flottant"
      data-visible={visible ? "true" : "false"}
      data-umami-event="whatsapp-flottant"
      href={site.whatsappLien}
      target="_blank"
      rel="noopener"
      aria-label="Écrire sur WhatsApp"
      title="Écrire sur WhatsApp"
      tabIndex={visible ? 0 : -1}
      aria-hidden={visible ? undefined : "true"}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d={GLYPHE_WHATSAPP} fill="currentColor" />
      </svg>
    </a>
  );
}
