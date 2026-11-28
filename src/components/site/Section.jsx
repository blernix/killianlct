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
}) {
  return (
    <section id={id} className={`sect ${className}`.trim()}>
      <div className={`wrap${duo ? " duo" : ""}`}>
        {entete && (label || titre || chapo) && (
          <Revele className="head" style={etroit ? { maxWidth: "640px" } : undefined}>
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
