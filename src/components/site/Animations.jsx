"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Un seul observateur pour toutes les révélations de la page.
// Si l'utilisateur a demandé moins de mouvement, tout est visible d'emblée.
export function Animations() {
  const chemin = usePathname();

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(".reveal"));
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
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    elements.forEach((element, index) => {
      if (!element.style.getPropertyValue("--d") && index > 0) {
        element.style.setProperty("--d", `${Math.min(index, 5) * 60}ms`);
      }
      observateur.observe(element);
    });

    return () => observateur.disconnect();
  }, [chemin]);

  return null;
}
