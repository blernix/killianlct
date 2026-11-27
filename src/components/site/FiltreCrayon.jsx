// Filtre SVG unique de l'habillage dessiné à la main.
// Il ne s'applique QU'À DES FORMES (ellipse, soulignement, coches, guillemets) :
// sur du texte, feDisplacementMap le rend illisible. Rendu une seule fois, dans
// le layout.
export function FiltreCrayon() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute", pointerEvents: "none" }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id="crayon" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.022 0.028"
            numOctaves="2"
            seed="7"
            result="bruit"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="bruit"
            scale="2.4"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
