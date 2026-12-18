import { detailsOffres } from "@/content/offres";
import Link from "next/link";
import { site, lienContact } from "@/content/site";
import { realisations } from "@/content/realisations";
import { Revele } from "@/components/site/Revele";
import { Section } from "@/components/site/Section";
import { Bouton } from "@/components/site/Bouton";
import { LienDiscret } from "@/components/site/PanneauOffre";
import {
  BlocRealisation,
  CarteRealisation,
} from "@/components/site/CarteRealisation";
import { JsonLd } from "@/components/site/JsonLd";
import { servicePage, filAriane } from "@/content/donnees-structurees";

/* Le nombre écrit en lettres, pour que le chapô ne mente pas quand une offre a
   six points et l'autre cinq. */
const NOMBRES = ["zéro", "Une", "Deux", "Trois", "Quatre", "Cinq", "Six", "Sept", "Huit"];

// Gabarit commun aux trois pages d'offre. Une seule mise en page, trois
// contenus : la donnée vient de src/content/offres.js.
//
// Ordre des sections : en-tête, situation, ce que ça change, cas réel,
// ce qui est compris, pour qui / pas pour qui, ce qu'il faut fournir,
// carte de prix et exemples.
export function PageService({ offreId }) {
  const offre = detailsOffres[offreId];
  const exemples = realisations.filter((realisation) =>
    offre.exemples.includes(realisation.nom)
  );
  const unSeulExemple = exemples.length === 1;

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

      {/* 1. En-tête */}
      <section className="entete-page">
        <div className="wrap">
          <Revele as="p" className="label">
            Offre · {offre.nom}
          </Revele>
          <Revele as="h1" delai={60}>
            {offre.heroTitre ? (
              <>
                {offre.heroTitre[0]}{" "}
                <span className="serif">{offre.heroTitre[1]}</span>
              </>
            ) : (
              <>
                {offre.nom},{" "}
                <span className="serif">
                  {offreId === "boutique"
                    ? "à partir de 800 €."
                    : "à partir de 500 €."}
                  {/* Le même geste que le héros de l'accueil : le prix est
                      entouré au crayon, une fois, à l'arrivée. Pas de cercle
                      quand il n'y a pas de prix. */}
                  <svg
                    className="cercle filtre-crayon"
                    viewBox="0 0 300 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <ellipse cx="150" cy="50" rx="145" ry="43" pathLength="1" />
                  </svg>
                </span>
              </>
            )}
          </Revele>
          <Revele as="p" delai={120} className="lead">
            {offre.chapeau}
          </Revele>

          {/* L'action principale dès le premier écran : sur mobile, le devis
              n'apparaissait qu'après quatre écrans de lecture. */}
          <Revele delai={160} className="btn-row entete-actions">
            <Bouton href={lienContact(`${offre.nom} — prise de contact`)} variante="solid">
              Parler de mon projet
            </Bouton>
            <Bouton href={site.telephoneHref} variante="ghost">
              Appeler le {site.telephone}
            </Bouton>
          </Revele>
        </div>
      </section>

      {/* 2. Ce qui se passe aujourd'hui */}
      <Section id="aujourdhui" marque="croix" titre={offre.situation.titre}>
        {/* Pas de carte : le texte se lit à taille de lecture, et la liste des
            signes occupe la colonne de droite au lieu de laisser un vide. */}
        <div className="duo-situation">
          <Revele as="p" className="lead">
            {offre.situation.texte}
          </Revele>
          <Revele delai={80} className="signes-bloc">
            <p className="label">Vous vous reconnaissez ?</p>
            <ul className="signes">
              {offre.situation.signes.map((signe) => (
                <li key={signe}>{signe}</li>
              ))}
            </ul>
          </Revele>
        </div>
      </Section>

      {/* 3. Ce que ça change — remplace l'ancien bloc qui affichait `faits` */}
      <Section
        id="changement"
        marque="etoile"
        titre={
          <>
            Ce que ça change, <span className="serif">pour vous.</span>
          </>
        }
        chapo={
          offre.changementChapo ||
          "Ce que votre site prend en charge une fois en ligne."
        }
      >
        <ul className="changements">
          {offre.changement.map((point) => (
            <li key={point.titre}>
              <h3>{point.titre}</h3>
              <p>{point.texte}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 3 quater. Les cas d'usage — un même outil, plusieurs métiers. Le bloc
          n'apparaît que pour l'offre qui en a un. */}
      {offre.casUsage && (
        <Section
          id="cas-usage"
          marque="fleche"
          titre={
            <>
              Ce que le site fait,{" "}
              <span className="serif">selon votre métier.</span>
            </>
          }
          chapo={offre.casUsage.chapo}
        >
          <ul
            className={
              "trouve" +
              (offre.casUsage.cas.length === 3 ? " trouve--trois" : "")
            }
          >
            {offre.casUsage.cas.map((cas, index) => (
              <Revele as="li" key={cas.titre} delai={index * 50}>
                <h3>{cas.titre}</h3>
                <p>{cas.texte}</p>
                {cas.puces && (
                  <ul className="puces cas-puces">
                    {cas.puces.map((puce) => (
                      <li key={puce}>{puce}</li>
                    ))}
                  </ul>
                )}
              </Revele>
            ))}
          </ul>
          {offre.casUsage.note && (
            <Revele delai={160} className="cas-usage-note">
              <p>{offre.casUsage.note}</p>
            </Revele>
          )}
        </Section>
      )}

      {/* 3 bis. Ce qu'on trouve sur le site — le contenu, pas le catalogue.
          Le bloc n'apparaît que si l'offre a son contenu écrit. */}
      {offre.contenu && (
        <Section
          id="ce-quon-trouve"
          marque="fleche"
          titre={
            <>
              {offre.titreContenu ? offre.titreContenu[0] : "Ce qu’on y trouve,"}{" "}
              <span className="serif">
                {offre.titreContenu ? offre.titreContenu[1] : "en clair."}
              </span>
            </>
          }
          chapo={
            offre.chapoContenu ||
            "Ce que le visiteur doit trouver sur le site, sans le chercher."
          }
        >
          <ul className="trouve">
            {offre.contenu.map((item, index) => (
              <Revele as="li" key={item.titre} delai={index * 50}>
                <h3>{item.titre}</h3>
                <p>{item.texte}</p>
              </Revele>
            ))}
          </ul>
        </Section>
      )}

      {/* 3 ter. Le prix : un ordre de grandeur, pas un forfait. Seul le devis
          fixe les choses — c'est écrit noir sur blanc, et c'est vrai. */}
      {offre.prixTexte && (
        <Section
          id="prix"
        marque="spirale"
          titre={
            <>
              Le prix, <span className="serif">et comment il se décide.</span>
            </>
          }
          chapo={offre.prixChapo}
        >
          <div className="prix-duo">
            <Revele className="prix-texte">
              {offre.prixTexte.map((paragraphe) => (
                <p key={paragraphe}>{paragraphe}</p>
              ))}
            </Revele>

            <Revele delai={80} className="prix-encadre">
              <p className="label">Le devis</p>
              <p>
                Un appel d’abord, puis un devis écrit. Seul ce devis fait foi :
                il fixe le prix, ce qui est compris et les délais. Il ne vous
                engage que le jour où vous l’acceptez.
              </p>
              <Bouton
                href={lienContact(`${offre.nom} — prise de contact`)}
                variante="solid"
                large
              >
                Parler de mon projet
              </Bouton>
            </Revele>
          </div>

          <Revele delai={120} className="prix-socle">
            <h3>Ce qui est compris dans le prix</h3>
            <ul className="puces deux-colonnes">
              {offre.inclus.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            {/* Ni « pour qui », ni exclusion : une orientation, pour celui qui
                vend des produits et se trompe de page. */}
            {offre.orientation && (
              <div className="orientation">
                <p>{offre.orientation.texte}</p>
                <Bouton
                  href={offre.orientation.href}
                  variante={offre.orientation.variante || "ghost"}
                >
                  {offre.orientation.libelle}
                </Bouton>
              </div>
            )}
          </Revele>
        </Section>
      )}

      {/* 4. Un cas réel — encart, pas une citation */}
      <Section
        id="cas"
        marque="point"
        titre={
          <>
            Un cas réel : <span className="serif">{offre.cas.client}.</span>
          </>
        }
        
      >
        <Revele className="cas">
          {offre.cas.contexte && <p className="cas-contexte">{offre.cas.contexte}</p>}
          <dl>
            <div>
              <dt>Avant</dt>
              <dd>{offre.cas.avant}</dd>
            </div>
            <div>
              <dt>Ce qui a été fait</dt>
              <dd>{offre.cas.fait}</dd>
            </div>
            <div>
              <dt>Aujourd’hui</dt>
              <dd>{offre.cas.apres}</dd>
            </div>
          </dl>
        </Revele>
      </Section>

      {/* 4 bis. À lire — deux liens choisis, pas un nuage de tags. */}
      {offre.aVoir && (
        <Section
          id="a-lire"
          marque="point"
          label="Pour aller plus loin"
          titre={
            <>
              À lire, <span className="serif">si vous voulez creuser.</span>
            </>
          }
        >
          <ul className="a-lire">
            {offre.aVoir.map((lien) => (
              <li key={lien.href}>
                <Link href={lien.href}>
                  <span>{lien.libelle}</span>
                  <span className="a-lire-fleche" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* 5 à 7 + carte de prix */}
      <section className="sect">
        <div className="wrap">
          <div className="fiche">
            <div className="corps">
              <Revele delai={30} className="etapes">
                <h2>Comment ça se passe <span className="serif">?</span></h2>
                {/* Le déroulé complet vit sur l'accueil : ici, le résumé et le lien.
                    Recopier les quatre étapes sur chaque page d'offre faisait lire
                    quatre fois la même chose à qui en ouvre deux. */}
                <p className="nuance">
                  Un appel de 30 minutes, un devis écrit, une maquette que vous
                  validez avant que je code, puis la mise en ligne. Comptez trois
                  jours à deux semaines selon vos textes et vos photos.{" "}
                  <LienDiscret href="/#deroulement">Le détail des quatre étapes</LienDiscret>
                </p>
              </Revele>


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
                Parler de mon projet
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

      {/* 8. Exemples */}
      {exemples.length > 0 && (
        <Section
          id="exemples"
          marque="asterisque"
          label="Exemples"
          
          titre={
            <>
              Voici{" "}
              <span className="serif">
                {exemples.length === 1
                  ? "un exemple."
                  : exemples.length === 2
                    ? "deux exemples."
                    : "trois exemples."}
              </span>
            </>
          }
        >
          {unSeulExemple ? (
            /* Une seule réalisation : une carte posée seule dans un rail se lit
               comme un portfolio incomplet. On en fait une mise en avant
               horizontale, centrée. */
            <div className="exemple-large">
              <BlocRealisation realisation={exemples[0]} niveau={3} numero={false} />
            </div>
          ) : (
            <ul className="rail" style={{ paddingLeft: 0, paddingRight: 0 }}>
              {exemples.map((realisation, i) => (
                <CarteRealisation
                  key={realisation.slug}
                  realisation={realisation}
                  numeroAffiche={String(i + 1).padStart(2, "0")}
                />
              ))}
            </ul>
          )}
        </Section>
      )}
    </>
  );
}
