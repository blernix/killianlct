import { Revele } from "./Revele";

// Guillemet dessiné (forme seule, le filtre crayon ne touche pas le texte).
function Guillemet() {
  return (
    <svg className="guillemet" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M14 8C8 12 6 17 6 23c0 5 3 9 7 9 3 0 5-2 5-5s-2-5-5-5c-1 0-2 0-2 1 0-4 2-7 5-9zM34 8c-6 4-8 9-8 15 0 5 3 9 7 9 3 0 5-2 5-5s-2-5-5-5c-1 0-2 0-2 1 0-4 2-7 5-9z" />
    </svg>
  );
}

// Carte d'avis. Le texte est celui du brief, mot pour mot : on ne le touche pas.
export function CarteAvis({ avis, delai = 0 }) {
  return (
    <Revele as="figure" delai={delai} className="temoin">
      <Guillemet />
      <blockquote>{avis.texte}</blockquote>
      <figcaption>
        {avis.nom}
        <span>{avis.contexte}</span>
      </figcaption>
    </Revele>
  );
}

export function GrilleAvis({ avis, limite }) {
  const liste = limite ? avis.slice(0, limite) : avis;
  return (
    <div className="temoins">
      {liste.map((item, index) => (
        <CarteAvis key={item.nom} avis={item} delai={Math.min(index, 5) * 40} />
      ))}
    </div>
  );
}
