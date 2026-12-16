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

export function VisuelBoutique() {
  return (
    <div className="wv wv-boutique" aria-hidden="true">
      <div className="wv-fenetre">
        <div className="wv-barre">
          <span className="wv-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="wv-url">votre-boutique.gp</span>
        </div>
        <div className="wv-page">
          <div className="wv-ent">
            <span className="wv-marque">Boutique</span>
            <span className="wv-panier">
              <span className="wv-panier-ic" />
              <b>
                <span className="wv-p0">0</span>
                <span className="wv-p1">1</span>
              </b>
            </span>
          </div>

          <div className="wv-produits">
            <div className="wv-prod wv-prod-a">
              <span className="wv-prod-img" />
              <span className="wv-prod-l1" />
              <span className="wv-prod-l2" />
            </div>
            <div className="wv-prod wv-prod-b">
              <span className="wv-prod-img" />
              <span className="wv-prod-l1" />
              <span className="wv-prod-l2" />
            </div>
          </div>

          <div className="wv-ajout">
            <span className="wv-bouton">Ajouter au panier</span>
            <span className="wv-bouton-ok">Ajouté ✓</span>
            <span className="wv-tap" />
          </div>

          <div className="wv-toast">
            <i />
            Commande reçue
          </div>
        </div>
      </div>
    </div>
  );
}

export function VisuelOutil() {
  return (
    <div className="wv wv-outil" aria-hidden="true">
      <div className="wv-fenetre">
        <div className="wv-barre">
          <span className="wv-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="wv-url">votre-outil.gp</span>
        </div>
        <div className="wv-page">
          <div className="wv-ent">
            <span className="wv-marque">Rendez-vous</span>
            <span className="wv-appel wv-appel--discret">Cette semaine</span>
          </div>

          <div className="wv-cols">
            <div className="wv-col">
              <span className="wv-col-t">À traiter</span>
              <i />
              <i />
              <i />
            </div>
            <div className="wv-col">
              <span className="wv-col-t">Confirmé</span>
              <i />
              <i />
              <div className="wv-rcarte">
                <span className="wv-rc-l1" />
                <span className="wv-rc-l2" />
                <span className="wv-rc-ok">✓</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function VisuelAgent() {
  return (
    <div className="wv wv-agent" aria-hidden="true">
      <div className="wv-notes">
        <span className="wv-note wv-n1">Vous êtes ouvert samedi ?</span>
        <span className="wv-note wv-n2">Devis toiture</span>
        <span className="wv-note wv-n3">Pointe-à-Pitre</span>
        <span className="wv-note wv-n4">Mme Louis</span>
        <span className="wv-note wv-n5">photos du chantier</span>
        <span className="wv-note wv-n6">samedi 10 h ?</span>
        <span className="wv-note wv-n8">06 90 …</span>
        <span className="wv-etincelle">✦</span>
      </div>

      <div className="wv-fiche">
        <div className="wv-fiche-tete">
          <span className="wv-fiche-spark">✦</span>
          <span>Demande rangée</span>
        </div>
        <ul>
          <li className="wv-r1">
            <b>Qui</b> Mme Louis
          </li>
          <li className="wv-r2">
            <b>Quoi</b> Devis toiture
          </li>
          <li className="wv-r3">
            <b>Quand</b> Samedi 10 h
          </li>
          <li className="wv-r4">
            <b>Où</b> Pointe-à-Pitre
          </li>
        </ul>
        <span className="wv-fiche-pied">Prête à rappeler</span>
      </div>
    </div>
  );
}
