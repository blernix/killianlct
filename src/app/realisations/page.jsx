import Link from "next/link";
import { realisations } from "@/content/realisations";
import { site, lienContact } from "@/content/site";
import { Revele } from "@/components/site/Revele";
import { Section } from "@/components/site/Section";
import { BlocRealisation } from "@/components/site/CarteRealisation";
import { Pile } from "@/components/site/Pile";
import { Bouton } from "@/components/site/Bouton";
import { JsonLd } from "@/components/site/JsonLd";
import { filAriane } from "@/content/donnees-structurees";

export const metadata = {
  title: "Quelques réalisations",
  description:
    "Prise de rendez-vous, boutique en ligne, site de cabinet, de psychologue, de nettoyage, de palettes : ce que chaque site fait, et où le voir.",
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
            Des sites en ligne,{" "}
            <span className="serif">pas des maquettes.</span>
          </Revele>
          <Revele as="p" delai={120} className="lead">
            Une sélection, non un catalogue : chaque adresse est en ligne,
            ouverte à la visite. Aucune maquette, aucune capture retouchée —
            chacune rend un service précis à son propriétaire.
          </Revele>
        </div>
      </section>

      <Section entete={false}>
        <Pile>
          {realisations.map((realisation) => (
            <BlocRealisation
              key={realisation.slug}
              realisation={realisation}
              delai={0}
            />
          ))}
        </Pile>
        <Revele
          as="p"
          className="aide"
          style={{ marginTop: "22px", maxWidth: "60ch" }}
        >
          Une adresse morte est retirée de cette page : elle ne s’invente pas. Si
          un lien ne répond pas, dites-le-moi.
        </Revele>

        {/* Une septième entrée, mais pas un site client : le seul logiciel
            que Killian exploite lui-même. Sa place est ici — c'est une
            réalisation — mais il ne se mélange pas aux autres. */}
        <Revele className="tb-produit">
          <p className="label">Produit · Logiciel</p>
          <h2>
            Ti-Boutik, <span className="serif">mon propre produit.</span>
          </h2>
          <p>
            Onze modèles de boutique en ligne pour les commerçants des Antilles :
            39 € par mois, aucune commission, une dizaine de minutes pour la
            mettre en route. Ce n’est pas un site livré à un client — je
            l’exploite et je le maintiens.
          </p>
          <div className="btn-row">
            <Bouton href="/ti-boutik" variante="solid">
              Comment il est né
            </Bouton>
          </div>
        </Revele>

        {/* Second produit maison : l'espace de gestion qui tourne derrière
            les sites à rendez-vous. Même bloc que Ti-Boutik, sans mélanger
            les deux produits. */}
        <Revele className="tb-produit">
          <p className="label">Produit · Espace de gestion</p>
          <h2>
            L’envers du décor :{" "}
            <span className="serif">un espace par site.</span>
          </h2>
          <p>
            Prestations et articles modifiables sans développeur, planning des
            rendez-vous relié à l’agenda Google, confirmations et rappels
            envoyés depuis votre adresse, acompte encaissé sur votre compte
            Stripe : c’est l’outil que j’ai codé et que j’installe derrière
            chaque site qui prend des rendez-vous.
          </p>
          <div className="btn-row">
            <Bouton href="/app-gestion" variante="solid">
              Découvrir l’espace de gestion
            </Bouton>
          </div>
        </Revele>
      </Section>

      <Section entete={false}>
        <Revele className="tib tib--clair">
          <p className="label">Et le vôtre ?</p>
          <h2>
            Votre métier n’est pas dans la liste.{" "}
            <span className="serif">C’est normal.</span>
          </h2>
          <p>
            <Link href="/services/site-vitrine/">Un site vitrine</Link>,{" "}
            <Link href="/services/boutique-en-ligne/">une boutique en ligne</Link>, ou{" "}
            <Link href="/services/outil-en-ligne/">un site qui prend les rendez-vous</Link> :
            dites-moi ce que le site doit faire, je vous dis si c’est dans mes
            cordes et combien ça coûte.
          </p>
          <div className="btn-row">
            <Bouton href={lienContact("Mon projet — réalisations")} variante="solid">
              Parler de mon projet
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
