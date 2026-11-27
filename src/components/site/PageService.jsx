import { detailsOffres } from "@/content/offres";
import { site, lienContact } from "@/content/site";
import { realisations } from "@/content/realisations";
import { etapes, etapesReservation } from "@/content/etapes";
import { Revele } from "@/components/site/Revele";
import { Section } from "@/components/site/Section";
import { Bouton } from "@/components/site/Bouton";
import { Deroulement } from "@/components/site/BlocFaq";
import { CarteRealisation } from "@/components/site/CarteRealisation";
import { JsonLd } from "@/components/site/JsonLd";
import { servicePage, filAriane } from "@/content/donnees-structurees";

// Gabarit commun aux trois pages d'offre. Une seule mise en page, trois
// contenus : la donnée vient de src/content/offres.js.
export function PageService({ offreId }) {
  const offre = detailsOffres[offreId];
  const exemples = realisations.filter((realisation) =>
    offre.exemples.includes(realisation.nom)
  );
  const deroule = offreId === "reservation" ? etapesReservation : etapes;

  return (
    <>
      {/* Service : provider = le Person unique du site ; prix seulement quand un
          prix de départ est affiché (la réservation reste sur devis). */}
      <JsonLd donnees={servicePage(offre)} />
      <JsonLd
        donnees={filAriane([
          { nom: "Accueil", chemin: "/" },
          { nom: "Offres", chemin: "/#offres" },
          { nom: offre.nom, chemin: offre.chemin },
        ])}
      />
      <section className="entete-page">
        <div className="wrap">
          <Revele as="p" className="label">
            Offre · {offre.nom}
          </Revele>
          <Revele as="h1" delai={60}>
            {offre.nom},{" "}
            <span className="serif">
              {offreId === "reservation"
                ? "sur devis."
                : offreId === "boutique"
                  ? "à partir de 800 €."
                  : "à partir de 500 €."}
            </span>
          </Revele>
          <Revele as="p" delai={120} className="lead">
            {offre.chapeau}
          </Revele>
        </div>
      </section>

      <section className="sect" style={{ paddingTop: "18px" }}>
        <div className="wrap">
          <div className="fiche">
            <div className="corps">
              <Revele>
                <h2 style={{ marginTop: 0 }}>Qu’est-ce qui est compris dans le prix ?</h2>
                <ul className="puces">
                  {offre.inclus.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </Revele>

              <Revele delai={60}>
                <h2>Qu’est-ce que ça change pour vous ?</h2>
                <ul className="puces">
                  {offre.faits.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </Revele>

              <Revele delai={120}>
                <h2>Comment ça se passe ?</h2>
              </Revele>
              <Deroulement etapes={deroule} />
            </div>

            <Revele delai={80} className="carte-prix">
              <p className="label">Prix</p>
              <p className="prix">{offre.prix}</p>
              <p className="delai">{offre.delai}</p>
              <Bouton
                href={lienContact(`${offre.nom} — mon projet`)}
                variante="solid"
                large
              >
                Discuter de mon projet
              </Bouton>
              <Bouton href={site.telephoneHref} variante="ghost" large>
                Appeler le {site.telephone}
              </Bouton>
              {exemples.length > 0 && (
                <div className="exemples">
                  <strong>En ligne aujourd’hui</strong>
                  {exemples.map((exemple) => (
                    <a
                      key={exemple.slug}
                      href={exemple.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: "block", minHeight: "32px" }}
                    >
                      {exemple.nom} — {exemple.domaine}
                    </a>
                  ))}
                </div>
              )}
            </Revele>
          </div>
        </div>
      </section>

      {exemples.length > 0 && (
        <Section
          id="exemples"
          label="Exemples"
          titre={
            <>
              Un site qui fait ça,{" "}
              <span className="serif">en ligne aujourd’hui.</span>
            </>
          }
        >
          <ul className="rail" style={{ paddingLeft: 0, paddingRight: 0 }}>
            {exemples.map((realisation) => (
              <CarteRealisation key={realisation.slug} realisation={realisation} />
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
