import { Revele } from "./Revele";
import { FlecheExterne } from "./Bouton";

// Capture d'un site client, en duotone chaud ; la couleur revient au survol
// (règles CSS .work:hover / .work-img img).
export function CaptureRealisation({ realisation, numero = true, numeroAffiche }) {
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
      {numero && (
        <span className="num">{numeroAffiche ?? realisation.numero}</span>
      )}
    </div>
  );
}

// Carte de réalisation pour le rail de l'accueil (compacte).
export function CarteRealisation({ realisation, numeroAffiche, numero = true }) {
  return (
    <li className="work">
      <CaptureRealisation
        realisation={realisation}
        numero={numero}
        numeroAffiche={numeroAffiche}
      />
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

// Bloc complet pour la page /realisations (grille), et pour la mise en avant
// d'une réalisation unique sur une page d'offre — où le titre de la carte doit
// descendre d'un niveau sous le titre de section.
export function BlocRealisation({ realisation, delai = 0, niveau = 2, numero = true }) {
  const Titre = niveau === 3 ? "h3" : "h2";
  return (
    <Revele as="article" delai={delai} className="real">
      <CaptureRealisation realisation={realisation} numero={numero} />
      <div className="real-corps">
        <p className="sector">
          {realisation.numero} · {realisation.metier} · {realisation.ville}
        </p>
        <Titre>{realisation.nom}</Titre>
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
