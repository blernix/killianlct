import Link from "next/link";

import { Revele } from "./Revele";
import { Section } from "./Section";
import { LienDiscret } from "./PanneauOffre";
import { lienContact } from "@/content/site";

/* Trois situations, trois réponses. Remplace le rail de réalisations sur
   l'accueil : le portfolio vit sur /realisations, pas ici. */
const situations = [
  {
    titre: "Vous n’avez rien en ligne, ou un site que personne ne trouve",
    texte:
      "Vos pages disent ce que vous faites, vos horaires, vos tarifs, comment vous joindre. On vous trouve, on comprend en dix secondes, et on vous appelle sans poser dix questions.",
    offre: "Site vitrine",
    prix: "dès 500 €",
    href: "/services/site-vitrine",
  },
  {
    titre: "Vous prenez vos commandes au téléphone, entre deux clients",
    texte:
      "Votre client choisit, voit ce qui reste et envoie sa commande. Elle arrive écrite : les produits, les quantités, son nom, et l’acompte s’il en faut un. Vous ne la recopiez plus.",
    offre: "Boutique",
    prix: "dès 800 €",
    href: "/services/boutique-en-ligne",
  },
  {
    titre: "Vous arrêtez une coupe ou une séance pour noter un rendez-vous",
    texte:
      "Votre client voit vos vrais créneaux et prend le sien : l’agenda se met à jour, les confirmations partent sans vous, et deux personnes ne tombent pas sur le même créneau. Si ce sont des demandes de devis ou des dossiers à suivre, c’est la même construction — le site s’en occupe, vous gardez les décisions.",
    offre: "Outil",
    prix: "sur devis",
    href: "/services/outil-en-ligne",
  },
];

export function BlocSituations() {
  return (
    <Section
      id="situations"
      marque="asterisque"
      label="Votre situation"
      titre={
        <>
          L’une de ces situations <span className="serif">est la vôtre ?</span>
        </>
      }
      chapo="Peu importe où vous en êtes : il y a plusieurs façons de répondre à votre besoin. Racontez-moi votre histoire, et on regarde ensemble ce qu’il vous faut."
    >
      <Revele as="p" className="sect-lien">
        <LienDiscret href={lienContact("Ma situation — racontez-moi")}>
          Écrire un message
        </LienDiscret>
      </Revele>
      <div className="situations">
        {situations.map((s, i) => (
          <Revele as="article" key={s.titre} delai={i * 60} className="situation">
            <h3>{s.titre}</h3>
            <p>{s.texte}</p>
            <Link href={s.href} className="situation-lien">
              {s.offre}{" "}
              <span className="situation-prix">
                · {s.prix} <span className="situation-fleche">→</span>
              </span>
            </Link>
          </Revele>
        ))}
      </div>
    </Section>
  );
}
