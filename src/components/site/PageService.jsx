import { detailsOffres } from "@/content/offres";
import { site, lienContact } from "@/content/site";
import { realisations } from "@/content/realisations";
import { etapes, etapesReservation } from "@/content/etapes";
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

/* Mention à rendre cliquable dans un texte fourni par le contenu.
   Le texte n'est pas réécrit : on ne remplace qu'un nom de produit par un lien
   vers sa page, en gardant les mots exacts. */
const LIENS_CONNUS = [{ nom: "Ti-Boutik", href: "https://ti-boutik.fr" }];

function TexteLie({ texte }) {
  const trouve = LIENS_CONNUS.filter((lien) => texte.includes(lien.nom));
  if (trouve.length === 0) return texte;

  /* Un seul lien connu par phrase aujourd'hui ; le découpage reste générique
     pour que l'ajout d'un deuxième nom ne demande pas de code. */
  let morceaux = [texte];
  for (const lien of trouve) {
    morceaux = morceaux.flatMap((morceau, index) => {
      if (typeof morceau !== "string" || !morceau.includes(lien.nom)) return [morceau];
      const [avant, ...reste] = morceau.split(lien.nom);
      return [
        avant,
        <a
          key={`${lien.nom}-${index}`}
          href={lien.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {lien.nom}
        </a>,
        reste.join(lien.nom),
      ];
    });
  }
  return morceaux;
}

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
  const deroule = offreId === "reservation" ? etapesReservation : etapes;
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
      <Section id="aujourdhui" titre={offre.situation.titre}>
        {/* Pas de carte : le texte se lit à taille de lecture, et la liste des
            signes occupe la colonne de droite au lieu de laisser un vide. */}
        <div className="duo-situation">
          <Revele as="p" className="lead">
            {offre.situation.texte}
          </Revele>
          <Revele delai={80} className="signes-bloc">
            <p className="label">Vous vous reconnaissez ?</p>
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
        titre={
          <>
            Ce que ça change, <span className="serif">pour vous.</span>
          </>
        }
        chapo="Trois choses que votre site fait à votre place, une fois en ligne. Rien de plus."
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

      {/* 3 bis. Ce qu'on trouve sur le site — le contenu, pas le catalogue.
          Le bloc n'apparaît que si l'offre a son contenu écrit. */}
      {offre.contenu && (
        <Section
          id="ce-quon-trouve"
          titre={
            <>
              Ce qu’on y trouve, <span className="serif">en clair.</span>
            </>
          }
          chapo="Cinq choses. Si votre site les dit, il fait son travail — le reste, c’est du décor."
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
          </Revele>
        </Section>
      )}

      {/* 4. Un cas réel — encart, pas une citation */}
      <Section
        id="cas"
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
                  validez avant que je code, puis la mise en ligne — trois jours à
                  deux semaines selon vos textes et vos photos.{" "}
                  <LienDiscret href="/#deroulement">Le détail des quatre étapes</LienDiscret>
                </p>
              </Revele>

              <Revele delai={60} id="pour-qui">
                <h2>Pour qui c’est fait.</h2>
                <ul className="puces">
                  {offre.pourQui.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="nuance">
                  <TexteLie texte={offre.pasPourQui} />
                </p>
                {offre.pasPourQuiLien && (
                  <Bouton href={offre.pasPourQuiLien.href} variante="ghost">
                    {offre.pasPourQuiLien.libelle}
                  </Bouton>
                )}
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
          label="Exemples"
          
          titre={
            <>
              {unSeulExemple ? "Un site qui fait ça," : "Des sites qui font ça,"}{" "}
              <span className="serif">en ligne aujourd’hui.</span>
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
