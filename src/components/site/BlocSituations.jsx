import Link from "next/link";

import { Revele } from "./Revele";
import { Section } from "./Section";

/* Trois situations, trois réponses. Remplace le rail de réalisations sur
   l'accueil : le portfolio vit sur /realisations, pas ici. */
const situations = [
  {
    titre: "Rien en ligne, ou un site qui date",
    texte:
      "On repart de zéro, ou on refait ce qui existe. Cinq pages, lisibles sur un téléphone, prêtes à être trouvées.",
    offre: "Site vitrine",
    prix: "dès 500 €",
    href: "/services/site-vitrine",
  },
  {
    titre: "Vos commandes passent par le téléphone",
    texte:
      "Vos clients composent leur panier, l’acompte est demandé par le site, et la commande arrive déjà écrite.",
    offre: "Boutique en ligne",
    prix: "dès 800 €",
    href: "/services/boutique-en-ligne",
  },
  {
    titre: "Vos rendez-vous vous interrompent",
    texte:
      "Les créneaux se prennent seuls, dans votre agenda, avec les confirmations et les rappels qui partent sans vous.",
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
          Trois cas, <span className="serif">trois réponses.</span>
        </>
      }
      chapo="Dites-moi où vous en êtes : je vous dis ce qui sert, et ce qui ne sert pas."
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
