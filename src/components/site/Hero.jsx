import { Bouton } from "./Bouton";

/* Héros de l'accueil : décor et mouvement en pur CSS (transform / opacité
   seulement, aucune mesure au défilement) — la ligne d'horizon laisse passer
   une lumière qui tourne lentement, un halo respire derrière le titre, un
   balayage traverse la grille. Entrée au chargement : lignes masquées, filet,
   puis sous-titre et boutons. Pensé pour rester fluide sur téléphone. */
export function Hero({ eyebrow, lignes, sousTitre, primaire, secondaire, indice = "Défiler" }) {
  return (
    <section className="hv" aria-label="Killian Lecrut, développeur web en Guadeloupe">
      <div className="hv-fond" aria-hidden="true">
        <span className="hv-halo" />
        <span className="hv-balayage" />
        <span className="hv-anneau">
          <i />
        </span>
      </div>

      <div className="hv-in">
        <p className="hv-sur">{eyebrow}</p>

        <h1 className="hv-titre">
          {lignes.map((l, i) => (
            <span className="hv-ligne" key={i} style={{ "--i": i }}>
              <span className={`hv-ligne-in${l.fin ? " sc-fin" : ""}`}>
                {l.texte}
              </span>
            </span>
          ))}
        </h1>

        <span className="hv-filet" aria-hidden="true" />

        <p className="hv-sous">{sousTitre}</p>

        <div className="hv-cta">
          <Bouton href={primaire.href} variante="solid">
            {primaire.label}
          </Bouton>
          <Bouton href={secondaire.href} variante="ghost">
            {secondaire.label}
          </Bouton>
        </div>
      </div>

      {indice && (
        <span className="hv-indice" aria-hidden="true">
          {indice}
        </span>
      )}
    </section>
  );
}
