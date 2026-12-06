"use client";

import { useState } from "react";

/* Mini-boutique cliquable, dans les couleurs de Ti-Boutik : on compose un
   panier, on l'envoie, et on voit le message tel qu'il arrive au commerçant.
   Ce n'est pas une capture d'écran : c'est le geste, rejoué. */

const PLATS = [
  { id: "accras", nom: "Accras de morue", detail: "8 pièces, sauce chien", prix: 6 },
  { id: "colombo", nom: "Colombo de poulet", detail: "Riz, haricots rouges", prix: 14 },
  { id: "jus", nom: "Jus de goyave", detail: "33 cl, pressé du matin", prix: 4.5 },
];

const euro = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

export function WidgetCommande() {
  const [panier, setPanier] = useState({ colombo: 1 });
  const [envoye, setEnvoye] = useState(false);

  const lignes = PLATS.filter((p) => panier[p.id] > 0).map((p) => ({
    ...p,
    quantite: panier[p.id],
    total: panier[p.id] * p.prix,
  }));
  const total = lignes.reduce((somme, l) => somme + l.total, 0);
  const articles = lignes.reduce((somme, l) => somme + l.quantite, 0);

  const ajouter = (id) =>
    setPanier((actuel) => ({ ...actuel, [id]: (actuel[id] || 0) + 1 }));

  const retirer = (id) =>
    setPanier((actuel) => {
      const suivant = { ...actuel };
      if (!suivant[id]) return actuel;
      suivant[id] -= 1;
      if (suivant[id] <= 0) delete suivant[id];
      return suivant;
    });

  const message = [
    "Bonjour, je souhaite commander :",
    ...lignes.map((l) => `• ${l.quantite} × ${l.nom} — ${euro(l.total)}`),
    "",
    `Total : ${euro(total)}`,
    "Retrait à 12h30, au nom de Léa.",
  ].join("\n");

  return (
    <div className="tw tw-commande">
      <div className="tw-cadre">
        <p className="tw-entete">
          La Kaz à Nana <span>Diner rétro · commande en ligne</span>
        </p>

        <div className="tw-corps">
          <ul className="tw-carte">
            {PLATS.map((plat) => (
              <li key={plat.id}>
                <div>
                  <p className="tw-nom">{plat.nom}</p>
                  <p className="tw-detail">{plat.detail}</p>
                </div>
                <div className="tw-prix">
                  <span>{euro(plat.prix)}</span>
                  <div className="tw-compteur">
                    {panier[plat.id] > 0 && (
                      <>
                        <button
                          type="button"
                          onClick={() => retirer(plat.id)}
                          aria-label={`Retirer un ${plat.nom}`}
                        >
                          −
                        </button>
                        <b aria-hidden="true">{panier[plat.id]}</b>
                      </>
                    )}
                    <button
                      type="button"
                      className="tw-plus"
                      onClick={() => ajouter(plat.id)}
                      aria-label={`Ajouter un ${plat.nom} au panier`}
                    >
                      +
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="tw-panneau" data-envoye={envoye ? "true" : "false"}>
            {!envoye ? (
              <>
                <p className="tw-titre">Votre commande</p>
                {lignes.length === 0 ? (
                  <p className="tw-vide">
                    Touchez « + » à gauche pour composer une commande.
                  </p>
                ) : (
                  <ul className="tw-lignes">
                    {lignes.map((l) => (
                      <li key={l.id}>
                        <span>
                          {l.quantite} × {l.nom}
                        </span>
                        <span>{euro(l.total)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="tw-total" aria-live="polite">
                  <span>{articles} article{articles > 1 ? "s" : ""}</span>
                  <strong>{euro(total)}</strong>
                </p>
                <button
                  type="button"
                  className="tw-bouton"
                  disabled={lignes.length === 0}
                  onClick={() => setEnvoye(true)}
                >
                  Envoyer la commande
                </button>
                <p className="tw-note">
                  Paiement en ligne ou sur place, au choix du client.
                </p>
              </>
            ) : (
              <>
                <p className="tw-titre tw-titre--wa">WhatsApp de la boutique</p>
                <div className="tw-fil">
                  <p className="tw-bulle">
                    {message.split("\n").map((ligne, i) => (
                      <span key={i}>
                        {ligne}
                        <br />
                      </span>
                    ))}
                    <em>12:04</em>
                  </p>
                </div>
                <ul className="tw-recus">
                  <li>La commande arrive écrite, rien à recopier</li>
                  <li>Le client reçoit un email de confirmation</li>
                  <li>Elle apparaît dans le tableau des commandes</li>
                </ul>
                <button
                  type="button"
                  className="tw-lien"
                  onClick={() => {
                    setEnvoye(false);
                    setPanier({ colombo: 1 });
                  }}
                >
                  Rejouer la commande
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      <p className="tw-legende">
        Le parcours complet : le client choisit, le panier se remplit, la
        commande part. Essayez — les boutons sont vrais.
      </p>
    </div>
  );
}
