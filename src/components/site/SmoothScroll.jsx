"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/* Défilement lissé, comme sur killian-lecrut.com.
   Lenis ne change rien à la position de la page : il interpole seulement le
   mouvement entre la molette et le scroll réel. Les écouteurs « scroll »
   continuent donc de fonctionner (nav qui se masque, révélations).
   Sur tactile, il est laissé au natif : le doigt est déjà fluide. */
export function SmoothScroll() {
  const chemin = usePathname();

  useEffect(() => {
    const reduire = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduire) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let raf;
    const boucle = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(boucle);
    };
    raf = requestAnimationFrame(boucle);

    // Les ancres internes gardent leur défilement doux, avec la marge de l'en-tête.
    const auClic = (e) => {
      const lien = e.target.closest('a[href*="#"]');
      if (!lien) return;
      const href = lien.getAttribute("href");
      const i = href.indexOf("#");
      if (i === -1) return;
      const cheminLien = href.slice(0, i);
      const hash = href.slice(i + 1);
      if (!hash) return;
      if (cheminLien && cheminLien !== window.location.pathname) return;
      const cible = document.getElementById(decodeURIComponent(hash));
      if (!cible) return;
      e.preventDefault();
      lenis.scrollTo(cible, { offset: -80, duration: 1.4 });
    };
    document.addEventListener("click", auClic);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", auClic);
      lenis.destroy();
    };
  }, [chemin]);

  return null;
}
