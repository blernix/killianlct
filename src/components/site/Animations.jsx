"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Un seul observateur pour toutes les révélations de la page.
// Si l'utilisateur a demandé moins de mouvement, tout est visible d'emblée.
export function Animations() {
  const chemin = usePathname();

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(".reveal, .sect-fond"));
    const reduire =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduire || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("in"));
      return;
    }

    const observateur = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((entree) => {
          if (entree.isIntersecting) {
            entree.target.classList.add("in");
            observateur.unobserve(entree.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -14% 0px" }
    );

    elements.forEach((element, index) => {
      if (!element.style.getPropertyValue("--d") && index > 0) {
        element.style.setProperty("--d", `${Math.min(index, 5) * 60}ms`);
      }
      observateur.observe(element);
    });

    // Filet de sécurité. L'observateur ne déclenche pas toujours quand on saute
    // directement à une section (lien avec #ancre, retour arrière du navigateur,
    // remontée brutale à la molette) : l'élément est déjà à l'écran, mais reste
    // invisible pour toujours. On révèle donc ce qui est franchement entré dans
    // l'écran — même seuil que l'observateur (14 % du bas), sinon un élément
    // encore à la limite se révélait dès son premier pixel.
    let prevu = false;
    const revelerVisibles = () => {
      prevu = false;
      elements.forEach((element) => {
        if (element.classList.contains("in")) return;
        const cadre = element.getBoundingClientRect();
        if (cadre.top < window.innerHeight * 0.86 && cadre.bottom > 0) {
          element.classList.add("in");
          observateur.unobserve(element);
        }
      });
    };
    const auDefilement = () => {
      if (prevu) return;
      prevu = true;
      requestAnimationFrame(revelerVisibles);
    };

    window.addEventListener("scroll", auDefilement, { passive: true });
    window.addEventListener("resize", auDefilement, { passive: true });
    const minuterie = window.setTimeout(revelerVisibles, 1200);

    return () => {
      observateur.disconnect();
      window.removeEventListener("scroll", auDefilement);
      window.removeEventListener("resize", auDefilement);
      window.clearTimeout(minuterie);
    };
  }, [chemin]);

  return null;
}
