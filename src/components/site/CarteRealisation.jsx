import { Revele } from "./Revele";
import { FlecheExterne } from "./Bouton";

// Capture d'un site client, en duotone chaud ; la couleur revient au survol
// (règle CSS .work:hover / .avant-plan:hover).
export function CaptureRealisation({ realisation, numero = true }) {
  return (
    <div className="work-img">
      <img
        src={realisation.image}
        alt={realisation.alt}
        width="1280"
        height="800"
        loading="lazy"
        decoding="async"
      />
      {numero && <span className="num">{realisation.numero}</span>}
    </div>
  );
}

// Carte de réalisation pour le rail de l'accueil (compacte).
export function CarteRealisation({ realisation }) {
  return (
    <li className="work">
      <CaptureRealisation realisation={realisation} />
      <div className="work-body">
        <p className="sector">
          {realisation.metier} · {realisation.ville}
        </p>
        <h3>{realisation.nom}</h3>
        <p className="what">{realisation.fait}</p>
        <a
          className="lien-fleche"
          href={realisation.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{realisation.domaine}</span>
          <FlecheExterne />
        </a>
      </div>
    </li>
  );
}

// Bloc complet pour la page /realisations (grille).
export function BlocRealisation({ realisation, delai = 0 }) {
  return (
    <Revele as="article" delai={delai} className="real">
      <CaptureRealisation realisation={realisation} />
      <div className="real-corps">
        <p className="sector">
          {realisation.numero} · {realisation.metier} · {realisation.ville}
        </p>
        <h2>{realisation.nom}</h2>
        <p className="fait">{realisation.fait}</p>
        <ul className="quoi">
          {realisation.quoi.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <a
          className="lien-fleche"
          href={realisation.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{realisation.domaine}</span>
          <FlecheExterne />
        </a>
      </div>
    </Revele>
  );
}
