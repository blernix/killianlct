import { Bouton } from "./Bouton";

/* Héros de l'accueil : statique, sans calcul au défilement. Le décor (arc et
   grille fine) est en pur CSS ; seule l'entrée au chargement s'anime, une fois
   — titre par lignes masquées, puis sous-titre et boutons en fondu. Pensé pour
   ne rien coûter sur téléphone : pas de JS, pas de filtre, pas de sticky. */
export function Hero({ eyebrow, lignes, sousTitre, primaire, secondaire, indice = "Défiler" }) {
  return (
    <section className="hero" aria-label="Killian Lecrut, développeur web en Guadeloupe">
      <div className="hero-fond" aria-hidden="true" />

      <div className="hero-in">
        <p className="hero-sur">{eyebrow}</p>

        <h1 className="hero-titre">
          {lignes.map((l, i) => (
            <span className="hero-ligne" key={i} style={{ "--i": i }}>
              <span className={`hero-ligne-in${l.fin ? " sc-fin" : ""}`}>
                {l.texte}
              </span>
            </span>
          ))}
        </h1>

        <p className="hero-sous">{sousTitre}</p>

        <div className="hero-cta">
          <Bouton href={primaire.href} variante="solid">
            {primaire.label}
          </Bouton>
          <Bouton href={secondaire.href} variante="ghost">
            {secondaire.label}
          </Bouton>
        </div>
      </div>

      {indice && (
        <span className="hero-indice" aria-hidden="true">
          {indice}
        </span>
      )}
    </section>
  );
}
