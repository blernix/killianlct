"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/* Le fil : un seul trait de crayon qui descend la page et se remplit au rythme
   du défilement — pas au temps. Il longe la marge gauche, passe derrière les
   numéros de chapitre (qui glissent dessus comme des repères), et s'arrête là
   où la page s'arrête.
   Uniquement sur l'accueil : sur une page courte il n'aurait rien à parcourir. */
export function FilPage() {
  const chemin = usePathname();
  // Le fil court là où la page est longue : accueil, offres, à propos.
  // L'export ajoute un slash final (/a-propos/) : on le retire avant de comparer.
  const page = (chemin || "/").replace(/\/+$/, "") || "/";
  const avecFil =
    page === "/" || page.startsWith("/services") || page === "/a-propos";
  const encre = useRef(null);
  const rail = useRef(null);

  useEffect(() => {
    if (!avecFil) return;
    const reduire = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduire) {
      if (encre.current) encre.current.style.height = "100%";
      return;
    }

    let prevu = false;
    const tracer = () => {
      prevu = false;
      const el = rail.current;
      if (!el) return;
      const cadre = el.getBoundingClientRect();
      const hauteur = cadre.height || 1;
      // Le fil est « écrit » jusqu'au milieu de l'écran : il reste toujours un
      // peu d'avance devant l'œil quand on descend.
      const vu = window.innerHeight * 0.55 - cadre.top;
      const part = Math.max(0, Math.min(1, vu / hauteur));
      if (encre.current) encre.current.style.height = `${(part * 100).toFixed(2)}%`;
    };

    const auDefilement = () => {
      if (prevu) return;
      prevu = true;
      requestAnimationFrame(tracer);
    };

    tracer();
    window.addEventListener("scroll", auDefilement, { passive: true });
    window.addEventListener("resize", auDefilement, { passive: true });
    return () => {
      window.removeEventListener("scroll", auDefilement);
      window.removeEventListener("resize", auDefilement);
    };
  }, [chemin, avecFil]);

  if (!avecFil) return null;

  return (
    <div className="fil-page" ref={rail} aria-hidden="true">
      <span className="fil-page-encre" ref={encre} />
    </div>
  );
}
