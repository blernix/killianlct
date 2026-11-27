import Link from "next/link";

// Bouton du site. Deux variantes seulement (plein, creux) — la troisième serait
// une style de plus à maintenir.
export function Bouton({
  href,
  children,
  variante = "solid",
  large = false,
  externe = false,
  className = "",
  ...reste
}) {
  const classe = `btn btn-${variante} ${large ? "btn--wide" : ""} ${className}`.trim();

  if (!href) {
    return (
      <button className={classe} {...reste}>
        {children}
      </button>
    );
  }

  if (externe || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    const nouveau = href.startsWith("http");
    return (
      <a
        className={classe}
        href={href}
        {...(nouveau ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...reste}
      >
        {children}
      </a>
    );
  }

  return (
    <Link className={classe} href={href} {...reste}>
      {children}
    </Link>
  );
}

// Petite flèche « ouvrir » utilisée par les liens de réalisation.
export function FlecheExterne({ taille = 13 }) {
  return (
    <svg
      width={taille}
      height={taille}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

// Coche dessinée à la main (le filtre s'applique à la forme, pas au texte).
export function Coche() {
  return (
    <span className="check" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M4 13.5l5 5C11 13 15.5 8 20 5.5" />
      </svg>
    </span>
  );
}
