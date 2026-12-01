import { Revele } from "./Revele";
import { Marque } from "./Marque";

// Section de page : un titre de section cohérent partout (label + h2 + chapô).
// `etroit` limite la largeur du texte. Le rythme vertical, lui, ne se règle plus
// ici : c'est --rythme-section, une seule valeur pour tout le site.
export function Section({
  id,
  label,
  titre,
  chapo,
  children,
  etroit = false,
  className = "",
  entete = true,
  duo = false,
  teinte = false,
  marque = null,
}) {
  const avecEntete = entete && (label || titre || chapo);
  /* Un lecteur d'écran peut sauter de section en section si chacune porte un
     nom. On l'accroche au titre, quand il y en a un et que la section a un
     identifiant (celles qui se visitent par ancre). */
  const idTitre = id && titre ? `${id}-titre` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={idTitre}
      className={`sect${avecEntete ? " sect--entete" : ""}${teinte ? " sect--teinte" : ""} ${className}`.trim()}
    >
      {/* Le numéro en très grand, en filigrane derrière l'en-tête : il remplit la
          moitié droite, qui était nue, et se remplit d'encre à l'arrivée.
          Il vit AVANT le wrap pour pouvoir sortir de la colonne de texte. */}
      {avecEntete && <span className="sect-fond" aria-hidden="true" />}
      {avecEntete && (
        <span className="sect-marge" aria-hidden="true">
          <span className="sect-marge-in">
            <span className="sect-marge-num" />
            <span className="sect-marge-fil" />
          </span>
        </span>
      )}
      <div className={`wrap${duo ? " duo" : ""}`}>
        {avecEntete && (
          <Revele className="head" style={etroit ? { maxWidth: "640px" } : undefined}>
            {/* le trait de crayon qui ouvre la section */}
            <span className="filet-section" aria-hidden="true">
              <svg viewBox="0 0 1400 12" preserveAspectRatio="none">
                <path d="M2 7C180 3 420 10 700 6s420 5 698 1" pathLength="1" />
              </svg>
            </span>
            <span className="sect-num" aria-hidden="true" />
            {label && <p className="label">{label}</p>}
            {marque && (
              <span className="sect-marque" aria-hidden="true">
                <Marque nom={marque} />
              </span>
            )}
            {titre && <h2 id={idTitre}>{titre}</h2>}
            {chapo && <p>{chapo}</p>}
          </Revele>
        )}
        {children}
      </div>
    </section>
  );
}
