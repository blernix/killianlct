/* Visuels animés (100 % code, aucune image) pour le panneau droit des offres.
   Chaque visuel raconte l'idée de l'offre en boucle. Unité --u = 1 % du panneau
   (cQW) borné par la hauteur, pour que tout tienne en desktop comme en mobile. */

export function VisuelVitrine() {
  return (
    <div className="wv wv-vitrine" aria-hidden="true">
      <div className="wv-gs">
        <span className="wv-loupe" />
        <span className="wv-q">votre métier + votre ville</span>
        <span className="wv-caret" />
      </div>

      <div className="wv-fenetre">
        <div className="wv-barre">
          <span className="wv-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="wv-url">votre-activite.gp</span>
        </div>
        <div className="wv-page">
          <div className="wv-ent">
            <span className="wv-marque">Votre nom</span>
            <span className="wv-nav">
              <i />
              <i />
              <i />
            </span>
            <span className="wv-appel">Appeler</span>
          </div>
          <div className="wv-hero">
            <span className="wv-sur">Votre métier · Votre ville</span>
            <span className="wv-titre">
              Ce que vous faites,
              <br />
              <em>en clair, tout de suite.</em>
            </span>
            <span className="wv-sous">
              Vos prestations, vos horaires, votre numéro — dès la première
              page.
            </span>
          </div>
          <div className="wv-cartes">
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    </div>
  );
}
