"use client";

import { useState } from "react";

/* Le même produit, côté rendez-vous : on choisit une prestation, un créneau,
   et le rendez-vous se confirme. C'est ce que voit une cliente de salon. */

const PRESTATIONS = [
  { id: "coupe", nom: "Coupe", duree: "30 min", prix: 25 },
  { id: "barbe", nom: "Barbe", duree: "20 min", prix: 18 },
  { id: "duo", nom: "Coupe + barbe", duree: "50 min", prix: 38 },
];

const CRENEAUX = ["09:30", "10:15", "11:00", "14:00", "16:30"];

const euro = (n) => `${n} €`;

export function WidgetRdv() {
  const [prestation, setPrestation] = useState(null);
  const [creneau, setCreneau] = useState(null);
  const [confirme, setConfirme] = useState(false);

  const choisie = PRESTATIONS.find((p) => p.id === prestation);

  return (
    <div className="tw tw-rdv">
      <div className="tw-cadre">
        <p className="tw-entete">
          Atelier Coco <span>Salon · prise de rendez-vous</span>
        </p>

        <div className="tw-corps tw-corps--rdv">
          <div className="tw-colonne">
            <p className="tw-titre">La prestation</p>
            <ul className="tw-prestations">
              {PRESTATIONS.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    className="tw-presta"
                    aria-pressed={prestation === p.id}
                    onClick={() => {
                      setPrestation(p.id);
                      setConfirme(false);
                    }}
                  >
                    <span>
                      {p.nom}
                      <em>{p.duree}</em>
                    </span>
                    <b>{euro(p.prix)}</b>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="tw-colonne">
            {!confirme ? (
              <>
                <p className="tw-titre">Le créneau</p>
                <div className="tw-creneaux" role="group" aria-label="Créneaux disponibles">
                  {CRENEAUX.map((heure) => (
                    <button
                      key={heure}
                      type="button"
                      aria-pressed={creneau === heure}
                      onClick={() => setCreneau(heure)}
                    >
                      {heure}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="tw-bouton"
                  disabled={!choisie || !creneau}
                  onClick={() => setConfirme(true)}
                >
                  Confirmer le rendez-vous
                </button>
                <p className="tw-note">
                  Paiement sur place ou en ligne, au choix du client.
                </p>
              </>
            ) : (
              <>
                <p className="tw-titre tw-titre--vert">Rendez-vous confirmé</p>
                <div className="tw-recap">
                  <strong>
                    {choisie.nom} · {creneau}
                  </strong>
                  <span>Samedi 12 décembre, chez Atelier Coco</span>
                  <span>
                    {choisie.duree} · {euro(choisie.prix)}
                  </span>
                </div>
                <ul className="tw-recus">
                  <li>Email de confirmation à la cliente</li>
                  <li>Le créneau disparaît de l’agenda</li>
                  <li>Le salon est prévenu sur WhatsApp</li>
                </ul>
                <button
                  type="button"
                  className="tw-lien"
                  onClick={() => {
                    setConfirme(false);
                    setCreneau(null);
                  }}
                >
                  Choisir un autre créneau
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      <p className="tw-legende">
        Même produit, autre métier : ici on ne vend pas des plats, on vend du
        temps. La cliente voit les créneaux libres, le salon voit son agenda se
        remplir.
      </p>
    </div>
  );
}
