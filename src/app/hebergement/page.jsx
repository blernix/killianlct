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
  title: "Votre site est hébergé chez moi : ce que ça veut dire",
  description:
  "Un serveur administré en France, HTTPS, sauvegardes chiffrées chaque nuit, copie hors site chaque semaine, contrôles automatiques quotidiens et droits RGPD simples.",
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
          Hébergement
          </Revele>
          <Revele as="h1" delai={60}>
          Votre site est hébergé chez moi.{" "}
          <span className="serif">Voici ce que ça veut dire.</span>
          </Revele>
          <Revele as="p" delai={120} className="lead">
          Votre site tourne sur mon propre serveur, en France, et il est
          vérifié chaque jour. Voici ce que ça veut dire concrètement, sans
          jargon et sans donner de détails utiles à quelqu’un qui voudrait y
          entrer.
          </Revele>
        </div>
      </section>

      <Section
        label="01 — L’endroit"
        titre={
          <>
            Un serveur que j’administre,{" "}
            <span className="serif">en France.</span>
          </>
        }
      >
        <Revele className="tb-texte">
          <p>
            Votre site ne partage pas un serveur avec des centaines d’autres,
            comme sur une plateforme anonyme. Il tourne sur le serveur que
            j’administre, chez Hostinger, dont les machines sont en France.
            C’est le même serveur pour tous mes clients : je le connais, je le
            mets à jour, et c’est moi qu’on appelle si quelque chose se passe.
          </p>
          <p>
            Chaque adresse est en HTTPS, avec un certificat qui se renouvelle
            automatiquement avant sa date d’expiration. Le nom de domaine, le code
            du site et son contenu restent à vous : si vous partez, on transfère
            les trois où vous voulez, sans frais de sortie.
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
            <span className="serif">une copie vérifiée et chiffrée.</span>
          </>
        }
      >
        <Revele className="tb-texte">
          <p>
            Chaque nuit, la base de votre site est copiée, compressée puis
            chiffrée. La copie est vérifiée avant d’être conservée. Les archives
            sont gardées quatre-vingt-dix jours, puis effacées : on ne garde pas
            indéfiniment des données que la loi demande de supprimer.
          </p>
          <p>
            Chaque lundi, une copie chiffrée est aussi envoyée hors du serveur :
            si le disque venait à lâcher, il resterait cette copie. Remettre une
            base en place depuis une sauvegarde suit une procédure écrite, rangée
            à côté des archives, et non improvisée le jour où on en a besoin.
          </p>
        </Revele>
      </Section>

      <Section
        label="03 — La veille"
        titre={
          <>
            Ce qui est contrôlé,{" "}
            <span className="serif">et à quelle fréquence.</span>
          </>
        }
        chapo="Un disque qui se remplit, un mail qui ne part plus, une sauvegarde qui manque, un domaine mal réglé : ces problèmes se voient venir, à condition de regarder."
      >
        <Revele>
          <ul className="hb-veille">
            <li>
              <strong>La sauvegarde est passée</strong>
              <span>
              Chaque nuit, l’existence et la date de la sauvegarde sont vérifiées.
              Si la copie manque, une alerte part.
              </span>
            </li>
            <li>
              <strong>Les mails partent</strong>
              <span>
              Toutes les cinq minutes, le nombre de messages en attente est compté.
              Un retard anormal me prévient aussitôt.
              </span>
            </li>
            <li>
              <strong>Le disque tient</strong>
              <span>
              L’espace libre est relevé toutes les quinze minutes. Un disque qui
              se remplit se repère des jours avant la panne.
              </span>
            </li>
            <li>
              <strong>Les domaines sont bien réglés</strong>
              <span>
              Chaque nuit, les réglages d’envoi de vos mails (domaine, signature)
              sont vérifiés. Mal réglé, un domaine fait tomber vos messages en spam
              sans prévenir.
              </span>
            </li>
          </ul>
        </Revele>
        <Revele className="tb-texte" delai={60} style={{ marginTop: "22px" }}>
          <p>
            Une partie de ces vérifications est confiée à un agent que j’ai
            écrit : il relève les compteurs, contrôle les sauvegardes et les
            domaines chaque nuit, et m’alerte sur Telegram dès qu’une valeur sort
            des limites prévues. C’est moi qui interviens ensuite, mais je suis
            prévenu avant mes clients.
          </p>
        </Revele>
      </Section>

      <Section
        label="04 — Vos données"
        titre={
          <>
            Vos données{" "}
            <span className="serif">restent les vôtres.</span>
          </>
        }
      >
        <Revele className="tb-texte">
          <p>
            Les données de votre site servent à le faire fonctionner, et à rien
            d’autre. Elles ne sont ni revendues, ni exploitées, ni croisées
            ailleurs. Ce qui est conservé, et pendant combien de temps, est écrit
            dans la{" "}
            <Link href="/confidentialite/">politique de confidentialité</Link>.
          </p>
          <p>
            Le RGPD vous donne deux droits simples : demander une copie complète
            de ce qui vous concerne, ou sa suppression définitive. Les deux sont
            prévus dans l’outil dès le départ.
          </p>
        </Revele>
      </Section>

      <Section
        label="05 — Ce que ça ne promet pas"
        titre={
          <>
            Ce que ça{" "}
            <span className="serif">ne garantit pas.</span>
          </>
        }
      >
        <Revele className="tb-texte">
          <p>
            Aucun site n’est à l’abri d’une panne, d’une erreur ou d’une attaque.
            Ce que je peux garantir, c’est que les données sont copiées,
            chiffrées, conservées hors du serveur et vérifiées chaque jour, et
            qu’une restauration est prévue si besoin.
          </p>
        </Revele>
      </Section>

      <Section entete={false}>
        <Revele className="tib tib--clair">
          <p className="label">Et votre site ?</p>
          <h2>
            L’hébergement fait partie du travail,{" "}
            <span className="serif">au même titre que le site.</span>
          </h2>
          <p>
            L’hébergement, les sauvegardes et la sécurité font partie de
            l’abonnement annuel qui accompagne chaque site (
            <Link href="/#offres">voir les offres</Link>). On regarde ensemble ce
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
