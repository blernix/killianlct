import { realisations } from "@/content/realisations";
import { site, lienContact } from "@/content/site";
import { avis } from "@/content/avis";
import { Revele } from "@/components/site/Revele";
import { Section } from "@/components/site/Section";
import { BlocRealisation } from "@/components/site/CarteRealisation";
import { GrilleAvis } from "@/components/site/CarteAvis";
import { Bouton } from "@/components/site/Bouton";
import { JsonLd } from "@/components/site/JsonLd";
import { filAriane } from "@/content/donnees-structurees";

export const metadata = {
  title: "Quelques réalisations",
  description:
    "Six sites en ligne : réservation, boutique, cabinet d’avocat, psychologue, nettoyage, palettes. Ce que chaque site fait, et où le voir.",
  alternates: { canonical: "/realisations/" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        donnees={filAriane([
          { nom: "Accueil", chemin: "/" },
          { nom: "Réalisations", chemin: "/realisations/" },
        ])}
      />
      <section className="entete-page">
        <div className="wrap">
          <Revele as="p" className="label">
            Réalisations
          </Revele>
          <Revele as="h1" delai={60}>
            Quelques réalisations{" "}
            <span className="serif">mises en avant.</span>
          </Revele>
          <Revele as="p" delai={120} className="lead">
            Une sélection, pas un catalogue : chaque adresse est en ligne, vous
            pouvez l’ouvrir. Pas de maquette ni de copie d’écran retouchée —
            chacune fait quelque chose de précis pour son propriétaire.
          </Revele>
        </div>
      </section>

      <Section entete={false}>
        <div className="grille-reals">
          {realisations.map((realisation, index) => (
            <BlocRealisation
              key={realisation.slug}
              realisation={realisation}
              delai={(index % 2) * 60}
            />
          ))}
        </div>
        <Revele
          as="p"
          className="aide"
          style={{ marginTop: "22px", maxWidth: "60ch" }}
        >
          Une adresse morte est retirée de cette page : elle ne s’invente pas. Si
          un lien ne répond pas, dites-le moi.
        </Revele>
      </Section>

      <Section
        label="Avis"
        titre={
          <>
            Ce qu’en disent{" "}
            <span className="serif">les propriétaires.</span>
          </>
        }
      >
        <GrilleAvis avis={avis} />
      </Section>

      <Section entete={false}>
        <Revele className="tib tib--clair">
          <p className="label">Et le vôtre ?</p>
          <h2>
            Votre métier n’est pas dans la liste.{" "}
            <span className="serif">C’est normal.</span>
          </h2>
          <p>
            Vitrine, boutique ou prise de rendez-vous : dites-moi ce que le site
            doit faire, je vous dis si c’est dans mes cordes et combien ça coûte.
          </p>
          <div className="btn-row">
            <Bouton href={lienContact("Mon projet — réalisations")} variante="solid">
              Me dire ce qu’il me faut
            </Bouton>
            <Bouton href={site.telephoneHref} variante="ghost">
              Appeler le {site.telephone}
            </Bouton>
          </div>
        </Revele>
      </Section>
    </>
  );
}
