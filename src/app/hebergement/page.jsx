import Link from "next/link";
import { Revele } from "@/components/site/Revele";
import { Section } from "@/components/site/Section";
import { Bouton } from "@/components/site/Bouton";
import { JsonLd } from "@/components/site/JsonLd";
import { site, lienContact } from "@/content/site";
import { filAriane } from "@/content/donnees-structurees";

// Page « Hébergement » : où vit le site, ce qui le protège et ce qui veille.
// Écrite pour un client, pas pour un administrateur : aucune adresse, aucun
// nom d'outil, aucun détail d'exploitation. Chaque affirmation doit pouvoir
// être vérifiée sur le serveur (voir docs/pilotage.md et journal.log).
export const metadata = {
  title: "Où vit votre site, et ce qui veille dessus",
  description:
    "Votre site est installé sur mon propre serveur, en France : HTTPS, sauvegardes chiffrées chaque nuit, copie hors site chaque semaine, contrôles automatiques quotidiens et droits RGPD simples.",
  alternates: { canonical: "/hebergement/" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        donnees={filAriane([
          { nom: "Accueil", chemin: "/" },
          { nom: "Hébergement", chemin: "/hebergement/" },
        ])}
      />

      <section className="entete-page">
        <div className="wrap">
          <Revele as="p" className="label">
            Hébergement · Tranquillité
          </Revele>
          <Revele as="h1" delai={60}>
            Où vit votre site,{" "}
            <span className="serif">et ce qui veille dessus.</span>
          </Revele>
          <Revele as="p" delai={120} className="lead">
            Votre site n’est pas posé sur une place publique : il est installé
            sur mon propre serveur, en France, et contrôlé chaque jour. Voici ce
            que cela veut dire concrètement — sans jargon, et sans mode d’emploi
            pour ceux qui voudraient y entrer.
          </Revele>
        </div>
      </section>

      <Section
        label="01 — L’endroit"
        titre={
          <>
            Un serveur à moi,{" "}
            <span className="serif">en France.</span>
          </>
        }
      >
        <Revele className="tb-texte">
          <p>
            Vos pages ne cohabitent pas avec mille autres sur une plateforme
            anonyme : elles tournent sur le serveur que j’administre, chez un
            hébergeur dont les machines sont en France. Le même pour tous mes
            sites clients — je le connais, je le tiens à jour, je réponds de lui.
          </p>
          <p>
            Chaque adresse est servie en HTTPS, avec un certificat qui se renouvelle
            tout seul avant expiration. Le nom de domaine, le code du site et son
            contenu restent à vous : si vous partez, on transfère les trois où
            vous voulez, sans frais de sortie.
          </p>
        </Revele>

        <Revele className="tb-chiffres" delai={60}>
          <div>
            <strong>France</strong>
            <span>localisation du serveur qui héberge vos pages</span>
          </div>
          <div>
            <strong>HTTPS</strong>
            <span>sur chaque adresse, certificat renouvelé automatiquement</span>
          </div>
          <div>
            <strong>150 €</strong>
            <span>par an, nom de domaine et sauvegardes compris</span>
          </div>
          <div>
            <strong>0 €</strong>
            <span>pour partir : le domaine et le code vous suivent</span>
          </div>
        </Revele>
      </Section>

      <Section
        label="02 — Les sauvegardes"
        titre={
          <>
            Chaque nuit,{" "}
            <span className="serif">une copie relue et chiffrée.</span>
          </>
        }
      >
        <Revele className="tb-texte">
          <p>
            Chaque nuit, la base de votre site est copiée, compressée puis
            chiffrée ; la copie est relue avant d’être gardée, pour être sûr
            qu’elle est entière. Les copies sont conservées quatre-vingt-dix
            jours, puis effacées — une sauvegarde qui reste des années finit par
            garder ce que la loi vous demande d’oublier.
          </p>
          <p>
            Une sauvegarde qui dort sur la même machine que l’original ne
            sauvegarde rien. Chaque lundi, une copie chiffrée part hors du
            serveur. Et remettre une base en place depuis une copie est une
            procédure écrite, rangée à côté des sauvegardes : pas une
            improvisation le jour où ça compte.
          </p>
        </Revele>
      </Section>

      <Section
        label="03 — La veille"
        titre={
          <>
            Les contrôles passent{" "}
            <span className="serif">avant vous.</span>
          </>
        }
        chapo="Un disque qui se remplit, un mail qui ne part plus, une sauvegarde qui manque, un domaine mal réglé : dans chaque cas, le problème s’annonce avant de casser. Encore faut-il regarder."
      >
        <Revele>
          <ul className="hb-veille">
            <li>
              <strong>La sauvegarde est passée</strong>
              <span>
                Chaque nuit contrôle son existence et sa date ; si la copie
                n’est pas là, c’est une alerte, pas un silence.
              </span>
            </li>
            <li>
              <strong>Les mails partent</strong>
              <span>
                Les messages en attente sont comptés toutes les cinq minutes ;
                un retard anormal me parvient tout de suite.
              </span>
            </li>
            <li>
              <strong>Le disque tient</strong>
              <span>
                L’espace libre est relevé toutes les quinze minutes — un disque
                plein s’annonce des jours avant, si on regarde.
              </span>
            </li>
            <li>
              <strong>Les domaines sont bien réglés</strong>
              <span>
                Chaque nuit, les réglages d’envoi de vos mails (le domaine, sa
                signature) sont vérifiés chez le fournisseur DNS : un domaine
                mal réglé envoie en spam sans prévenir.
              </span>
            </li>
          </ul>
        </Revele>
        <Revele className="tb-texte" delai={60} style={{ marginTop: "22px" }}>
          <p>
            Depuis décembre, une partie de cette ronde est tenue par un agent
            que j’ai écrit : il relève les compteurs, vérifie les sauvegardes et
            les domaines chaque nuit, compare avec la veille et m’alerte quand
            un chiffre sort de sa fenêtre. C’est moi qui répare — mais je le sais
            avant le premier client.
          </p>
        </Revele>
      </Section>

      <Section
        label="04 — Vos données"
        titre={
          <>
            À vous,{" "}
            <span className="serif">et vous pouvez partir.</span>
          </>
        }
      >
        <Revele className="tb-texte">
          <p>
            Les données de votre site servent à le faire fonctionner, et à rien
            d’autre : ni revendues, ni exploitées, ni croisées ailleurs. Ce qui
            est conservé, et pendant combien de temps, est écrit noir sur blanc
            dans la{" "}
            <Link href="/confidentialite/">politique de confidentialité</Link>.
          </p>
          <p>
            Le RGPD tient en deux gestes de votre part : demander une copie
            complète de ce qui vous concerne, ou sa suppression définitive. Les
            deux sont prévus dans l’outil — pas bricolés au cas par cas.
          </p>
        </Revele>
      </Section>

      <Section
        label="05 — Ce que ça ne promet pas"
        titre={
          <>
            Pas « jamais »,{" "}
            <span className="serif">mais « prêt ».</span>
          </>
        }
      >
        <Revele className="tb-texte">
          <p>
            Aucun site au monde n’est à l’abri d’une panne, d’une erreur ou d’une
            attaque. Ce que je promets n’est donc pas « cela n’arrivera pas » :
            c’est que tout est copié, chiffré, hors site et surveillé, et qu’on
            sait remettre le site en état. C’est moins vendeur, c’est plus vrai.
          </p>
        </Revele>
      </Section>

      <Section entete={false}>
        <Revele className="tib tib--clair">
          <p className="label">Et votre site ?</p>
          <h2>
            Un site qui dort sur un serveur oublié{" "}
            <span className="serif">n’est pas un site.</span>
          </h2>
          <p>
            L’hébergement, les sauvegardes et la sécurité font partie de
            l’abonnement annuel qui accompagne chaque site —{" "}
            <Link href="/#offres">voir les offres</Link>. On regarde ensemble ce
            dont votre projet a besoin.
          </p>
          <div className="btn-row">
            <Bouton href={lienContact("Hébergement — mon site")} variante="solid">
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
