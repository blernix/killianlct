import Link from "next/link";
import { Bouton } from "./Bouton";
import { Revele } from "./Revele";

// Panneau d'offre en relief. Toute la donnée vient de src/content/offres.js.
export function PanneauOffre({ offre, delai = 0 }) {
  return (
    <Revele
      as="article"
      delai={delai}
      className={`panel ${offre.sombre ? "panel-dark" : ""}`.trim()}
    >
      <p className="tier">
        <span>{offre.rang}</span>
        <span>{offre.famille}</span>
      </p>
      <h3>{offre.nom}</h3>
      <p className="price">
        {offre.prixPrefixe && <small>{offre.prixPrefixe}</small>}
        {offre.prix === "Sur devis" ? (
          <span className="quoted">{offre.prix}</span>
        ) : (
          <span>{offre.prix}</span>
        )}
      </p>
      <ul>
        {offre.inclus.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {/* L’accroche s’affiche sur les trois cartes : c’était la seule ligne qui
          manquait à la vitrine, et elle explique la carte mieux que les puces. */}
      <p className="ex">{offre.accroche}</p>
      <Bouton
        href={offre.href}
        variante={offre.sombre ? "solid" : "ghost"}
        large
      >
        {offre.cta}
      </Bouton>
    </Revele>
  );
}

// L'abonnement : un bloc d'offre à part entière, pas une note de bas de page.
export function BlocAbonnement({ abonnement, delai = 0 }) {
  return (
    <Revele delai={delai} className="abo">
      <div>
        <p className="abo-kicker">{abonnement.kicker}</p>
        <p className="abo-title">{abonnement.titre}</p>
      </div>
      <ul className="abo-list">
        {abonnement.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <p className="abo-note">{abonnement.note}</p>
    </Revele>
  );
}

// Lien interne discret (utilisé pour « voir toutes les réalisations »).
export function LienDiscret({ href, children }) {
  return (
    <Link className="more" href={href}>
      <span>{children}</span>
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M7 17 17 7M9 7h8v8" />
      </svg>
    </Link>
  );
}
