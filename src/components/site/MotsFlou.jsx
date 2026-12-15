"use client";

import { useEffect } from "react";

/* Idée reprise de 21st.dev « Blur Reveal » (tom_ui) : les mots d'un titre
   apparaissent un par un, du flou au net. Réécrit en DOM + CSS maison, sans
   dépendance ni Tailwind. Cible : les h1 des pages intérieures (.entete-page).
   Sans JavaScript, ou en mouvement réduit, le titre reste simplement lisible. */
export function MotsFlou() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const titres = Array.from(document.querySelectorAll(".entete-page h1"));
    if (!titres.length) return;

    titres.forEach((titre) => {
      let i = 0;
      const parcourir = (noeud) => {
        Array.from(noeud.childNodes).forEach((n) => {
          if (n.nodeType === 3) {
            const frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach((bout) => {
              if (!bout.trim()) {
                frag.appendChild(document.createTextNode(bout));
                return;
              }
              const span = document.createElement("span");
              span.className = "mf-mot";
              span.style.setProperty("--i", i++);
              span.textContent = bout;
              frag.appendChild(span);
            });
            n.replaceWith(frag);
          } else if (
            n.nodeType === 1 &&
            !n.classList.contains("mf-mot") &&
            n.tagName.toLowerCase() !== "svg"
          ) {
            parcourir(n);
          }
        });
      };
      parcourir(titre);
      titre.classList.add("mf");
    });

    const obs = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("mf-in");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    titres.forEach((t) => obs.observe(t));
    return () => obs.disconnect();
  }, []);

  return null;
}
