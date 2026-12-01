import { ILES, CARTE } from "@/content/guadeloupe-paths";

/* L'archipel, tracé d'après le contour réel (GADM 4.1 : Basse-Terre,
   Grande-Terre, Marie-Galante, Les Saintes, La Désirade, Petite-Terre et les
   îlets). Rendu en carte de relief découpée : une tranche brune sous la
   surface, un liseré de sable, et une lumière qui vient du haut-gauche.
   Aucune image : c'est du trait, donc net à toutes les tailles. */
export function CarteGuadeloupe({ className = "" }) {
  return (
    <div className={`carte-guadeloupe ${className}`.trim()} aria-hidden="true">
      <svg viewBox={`0 0 ${CARTE.largeur} ${CARTE.hauteur}`} role="presentation">
        <defs>
          <linearGradient id="verdure" x1="0.1" y1="0" x2="0.85" y2="1">
            <stop offset="0" stopColor="#b9c496" />
            <stop offset="0.45" stopColor="#9aa878" />
            <stop offset="1" stopColor="#7d8c5d" />
          </linearGradient>
          <linearGradient id="tranche" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a6250" />
            <stop offset="1" stopColor="#5a3b30" />
          </linearGradient>
          <filter id="flou-ile" x="-40%" y="-40%" width="180%" height="200%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>

        {/* l'ombre portée : une copie de la silhouette, floue, sous le modèle */}
        <g opacity="0.16" filter="url(#flou-ile)">
          <g transform="translate(0 26)" fill="#291c0e">
            {ILES.map((d, i) => (
              <path key={`o${i}`} d={d} />
            ))}
          </g>
        </g>

        <g>
          {/* L'épaisseur : une seule tranche, franche, comme une découpe de
              bois peint. Deux épaisseurs faisaient des bavures dans les baies. */}
          <g transform="translate(0 11)" fill="#6a4738">
            {ILES.map((d, i) => (
              <path key={`m${i}`} d={d} />
            ))}
          </g>

          {/* La surface : le gradient vient du haut-gauche, comme une lumière
              de studio posée sur la maquette. */}
          <g>
            {ILES.map((d, i) => (
              <path
                key={`t${i}`}
                d={d}
                className="ile"
                style={{ "--i": Math.min(i, 8) }}
                fill="url(#verdure)"
                stroke="rgba(41, 28, 14, 0.32)"
                strokeWidth="1.3"
              />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
