// Le petit jeu de marques : six signes tracés à la main, réutilisés dans les
// sections. Ils ne disent rien — c'est de l'annotation de carnet. Tracés au
// trait (pathLength=1) pour pouvoir se dessiner à l'arrivée.
export function Marque({ nom = "asterisque" }) {
  const commun = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    className: "marque-svg",
  };

  switch (nom) {
    case "etoile":
      return (
        <svg {...commun}>
          <path
            pathLength="1"
            d="M24 5.5c1.4 8.4 2.2 12.7 4 14.6 1.9 1.9 6.3 2.7 14.5 4-8.2 1.3-12.6 2.1-14.5 4-1.8 1.9-2.6 6.2-4 14.6-1.4-8.4-2.2-12.7-4-14.6-1.9-1.9-6.3-2.7-14.5-4 8.2-1.3 12.6-2.1 14.5-4 1.8-1.9 2.6-6.2 4-14.6Z"
          />
        </svg>
      );
    case "fleche":
      return (
        <svg {...commun}>
          <path pathLength="1" d="M6 33c7-9 14-13 22-13.5" />
          <path pathLength="1" d="M21.5 12.5 29 19.2l-8.6 5.6" />
        </svg>
      );
    case "spirale":
      return (
        <svg {...commun}>
          <path
            pathLength="1"
            d="M25 12c5.5 0 9.5 4 9.5 9.4S30 31 24.3 31c-5 0-8.6-3.5-8.6-8 0-4 2.7-6.6 6.2-6.6 3 0 4.9 2 4.9 4.6 0 2.2-1.5 3.7-3.4 3.7"
          />
        </svg>
      );
    case "croix":
      return (
        <svg {...commun}>
          <path pathLength="1" d="M12 13c8 7.5 16.3 15 24 23M36 13C27.7 20.6 19.6 28.2 11 36" />
        </svg>
      );
    case "point":
      return (
        <svg {...commun}>
          <path pathLength="1" d="M24 17c4 0 7 2.9 7 7s-3 7-7 7-7-2.9-7-7 3-7 7-7Z" />
          <path pathLength="1" d="M24 6.5v4M24 37.5v4M6.5 24h4M37.5 24h4" />
        </svg>
      );
    case "vague":
      return (
        <svg {...commun}>
          <path pathLength="1" d="M5 30c5-8 10-8 15 0s10 8 15 0 6-6 8-4" />
        </svg>
      );
    case "asterisque":
    default:
      return (
        <svg {...commun}>
          <path pathLength="1" d="M24 9v30M11.7 16.5l24.6 15M36.3 16.5l-24.6 15" />
        </svg>
      );
  }
}
