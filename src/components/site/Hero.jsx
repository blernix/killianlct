import { Bouton } from "./Bouton";

/* Héros « nuit » (Digital Serenity + Murmur) : fond bleu nuit en dégradé,
   grille de 60 px, lignes de repère qui se tracent, coins, halo qui suit la
   souris, et le mot de la seconde ligne — la promesse — tenu par un essaim
   de particules (SwarmPage, canvas global). Le titre reste du texte net : la première ligne
   est du texte, la ligne cible porte son texte réel (lecture, SEO) et n'est
   masquée que quand le canvas est prêt. Sans JS, en mouvement réduit ou sans
   WebGL2, le mot s'affiche en texte normal (dégradé .sc-fin). */
export function Hero({ eyebrow, lignes, sousTitre, primaire, secondaire, indice = "Défiler" }) {
  return (
    <section className="hv" aria-label="Killian Lecrut, développeur web en Guadeloupe">
      <div className="hv-fond" aria-hidden="true">
        <span className="hv-grille" />
        <span className="hv-trace hv-trace--h" style={{ top: "21%", "--t": "500ms" }} />
        <span className="hv-trace hv-trace--h" style={{ top: "79%", "--t": "900ms" }} />
        <span className="hv-trace hv-trace--v" style={{ left: "20%", "--t": "700ms" }} />
        <span className="hv-trace hv-trace--v" style={{ left: "80%", "--t": "1100ms" }} />
        <i className="hv-point" style={{ top: "21%", left: "20%", "--t": "1.2s" }} />
        <i className="hv-point" style={{ top: "21%", left: "80%", "--t": "1.5s" }} />
        <i className="hv-point" style={{ top: "79%", left: "20%", "--t": "1.8s" }} />
        <i className="hv-point" style={{ top: "79%", left: "80%", "--t": "2.1s" }} />
      </div>

      <span className="hv-coin hv-coin--hg" aria-hidden="true" />
      <span className="hv-coin hv-coin--hd" aria-hidden="true" />
      <span className="hv-coin hv-coin--bg" aria-hidden="true" />
      <span className="hv-coin hv-coin--bd" aria-hidden="true" />

      <div className="hv-in">
        <p className="hv-sur">{eyebrow}</p>

        <h1 className="hv-titre">
          {lignes.map((l, i) => (
            <span
              className={`hv-ligne${l.fin ? " hv-ligne--particules" : ""}`}
              key={i}
              style={{ "--i": i }}
              data-fig={l.fin ? "" : undefined}
            >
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
