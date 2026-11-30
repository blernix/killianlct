import Link from "next/link";

import { Revele } from "./Revele";
import { Section } from "./Section";

/* Trois situations, trois réponses. Remplace le rail de réalisations sur
   l'accueil : le portfolio vit sur /realisations, pas ici. */
const situations = [
  {
    titre: "Vous n’avez rien en ligne, ou un site que personne ne trouve",
    texte:
      "Vos pages disent ce que vous faites, vos horaires, vos tarifs, comment vous joindre. On vous trouve, on comprend en dix secondes, et on vous appelle sans poser dix questions.",
    offre: "Site vitrine",
    prix: "dès 500 € · 1re année comprise",
    href: "/services/site-vitrine",
  },
  {
    titre: "Vous prenez vos commandes au téléphone, entre deux clients",
    texte:
      "Votre client choisit, voit ce qui reste et envoie sa commande. Elle arrive écrite : les produits, les quantités, son nom, et l’acompte s’il en faut un. Vous ne la recopiez plus.",
    offre: "Boutique en ligne",
    prix: "dès 800 € · 1re année comprise",
    href: "/services/boutique-en-ligne",
  },
  {
    titre: "Vous arrêtez une coupe ou une séance pour noter un rendez-vous",
    texte:
      "Votre client voit vos vrais créneaux et prend le sien. Votre agenda se met à jour, les confirmations partent sans vous, et deux personnes ne tombent pas sur le même créneau.",
    offre: "Site de réservation",
    prix: "sur devis",
    href: "/services/site-de-reservation",
  },
];

export function BlocSituations() {
  return (
    <Section
      id="situations"
      label="Votre situation"
      titre={
        <>
          Trois situations. <span className="serif">Laquelle est la vôtre ?</span>
        </>
      }
      chapo="Dites-moi où vous en êtes. Je vous réponds ce qui vous aiderait, ce que ça coûte, et ce qui ne servirait à rien."
    >
      <div className="situations">
        {situations.map((s, i) => (
          <Revele as="article" key={s.titre} delai={i * 60} className="situation">
            <h3>{s.titre}</h3>
            <p>{s.texte}</p>
            <Link href={s.href} className="situation-lien">
              {s.offre} <span className="situation-prix">· {s.prix}</span>
            </Link>
          </Revele>
        ))}
      </div>
    </Section>
  );
}
