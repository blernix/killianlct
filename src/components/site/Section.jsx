import { Revele } from "./Revele";

// Section de page : un titre de section cohérent partout (label + h2 + chapô).
// `etroit` limite la largeur du texte, `serre` réduit l'espacement vertical.
export function Section({
  id,
  label,
  titre,
  chapo,
  children,
  etroit = false,
  serre = false,
  className = "",
  entete = true,
}) {
  return (
    <section id={id} className={`sect ${serre ? "sect--serre" : ""} ${className}`.trim()}>
      <div className="wrap">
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
