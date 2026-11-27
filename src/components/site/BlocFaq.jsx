import { Revele } from "./Revele";

// FAQ en deux colonnes, en texte simple : pas d'accordéon, une question se lit
// d'un coup d'œil et reste indexable.
export function BlocFaq({ items }) {
  return (
    <div className="faq">
      {items.map((item, index) => (
        <Revele key={item.question} delai={(index % 2) * 60} className="qa">
          <h3>{item.question}</h3>
          <p>{item.reponse}</p>
        </Revele>
      ))}
    </div>
  );
}

// Les quatre étapes du déroulé.
export function Deroulement({ etapes }) {
  return (
    <ol className="steps">
      {etapes.map((etape, index) => (
        <Revele
          as="li"
          key={etape.numero}
          delai={index * 60}
          className="step"
        >
          <span className="n">{etape.numero}</span>
          <h3>{etape.titre}</h3>
          <p>{etape.texte}</p>
        </Revele>
      ))}
    </ol>
  );
}
