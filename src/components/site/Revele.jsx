// Élément révélé à l'entrée dans l'écran. Le mouvement est joué par
// Animations.jsx (un seul observateur pour toute la page) ; ici on ne pose que
// la classe et le décalage. Le HTML reste complet sans JavaScript.
export function Revele({ as: Balise = "div", delai = 0, className = "", style, children, ...reste }) {
  return (
    <Balise
      className={`reveal ${className}`.trim()}
      style={delai ? { ...style, "--d": `${delai}ms` } : style}
      {...reste}
    >
      {children}
    </Balise>
  );
}
