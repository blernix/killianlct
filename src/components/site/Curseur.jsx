"use client";

import { useEffect, useRef } from "react";

/* Curseur anneau (pointeurs fins uniquement) — un point qui suit le pointeur
   et un anneau qui le rejoint en douceur, avec un arc qui tourne lentement.
   Désactivé sur tactile et en mouvement réduit. Quand il tourne, le curseur
   système est masqué (classe .curseur-perso sur <html>). */
export function Curseur() {
  const anneau = useRef(null);
  const point = useRef(null);

  useEffect(() => {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = anneau.current;
    const pt = point.current;
    if (!el || !pt) return;

    // Le pointeur système disparaît : seul l'anneau reste visible.
    document.documentElement.classList.add("curseur-perso");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let raf = 0;
    let vu = false;

    const boucle = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf =
        Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1
          ? requestAnimationFrame(boucle)
          : 0;
    };

    const bouge = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      pt.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      if (!vu) {
        vu = true;
        el.style.opacity = "1";
        pt.style.opacity = "1";
      }
      if (!raf) raf = requestAnimationFrame(boucle);
    };

    const sort = () => {
      vu = false;
      el.style.opacity = "0";
      pt.style.opacity = "0";
    };

    window.addEventListener("pointermove", bouge, { passive: true });
    document.documentElement.addEventListener("mouseleave", sort);
    return () => {
      window.removeEventListener("pointermove", bouge);
      document.documentElement.removeEventListener("mouseleave", sort);
      document.documentElement.classList.remove("curseur-perso");
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={anneau} className="curseur-anneau" aria-hidden="true" />
      <div ref={point} className="curseur-point" aria-hidden="true" />
    </>
  );
}
