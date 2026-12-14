"use client";

import { useEffect, useRef } from "react";

/* Le fil de progression fixe (bureau) : un trait discret à gauche qui se
   remplit à l'ambre au rythme du défilement. Purement décoratif. */
export function Progression() {
  const barre = useRef(null);

  useEffect(() => {
    const reduire = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduire.matches) return;

    const maj = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      if (barre.current) barre.current.style.transform = `scaleY(${p.toFixed(4)})`;
    };

    let prevu = false;
    const auDefilement = () => {
      if (prevu) return;
      prevu = true;
      requestAnimationFrame(() => {
        prevu = false;
        maj();
      });
    };

    maj();
    window.addEventListener("scroll", auDefilement, { passive: true });
    window.addEventListener("resize", auDefilement);
    return () => {
      window.removeEventListener("scroll", auDefilement);
      window.removeEventListener("resize", auDefilement);
    };
  }, []);

  return (
    <div className="v3-fil" aria-hidden="true">
      <span ref={barre} className="v3-fil-barre" />
    </div>
  );
}
