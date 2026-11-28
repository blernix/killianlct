import { Revele } from "./Revele";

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
}) {
  const avecEntete = entete && (label || titre || chapo);
  return (
    <section
      id={id}
      className={`sect${avecEntete ? " sect--entete" : ""}${teinte ? " sect--teinte" : ""} ${className}`.trim()}
    >
      <div className={`wrap${duo ? " duo" : ""}`}>
        {avecEntete && (
          <Revele className="head" style={etroit ? { maxWidth: "640px" } : undefined}>
            {/* le trait de crayon qui ouvre la section */}
            <span className="filet-section" aria-hidden="true">
              <svg viewBox="0 0 1400 12" preserveAspectRatio="none">
                <path d="M2 7C180 3 420 10 700 6s420 5 698 1" />
              </svg>
            </span>
            <span className="sect-num" aria-hidden="true" />
            {label && <p className="label">{label}</p>}
            {titre && <h2>{titre}</h2>}
            {chapo && <p>{chapo}</p>}
          </Revele>
        )}
        {children}
      </div>
    </section>
  );
}
