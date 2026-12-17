import { site } from "@/content/site";
import { Revele } from "@/components/site/Revele";
import { Section } from "@/components/site/Section";
import { JsonLd } from "@/components/site/JsonLd";
import { filAriane } from "@/content/donnees-structurees";

export const metadata = {
  title: "Politique de confidentialité",
  description:
    "Quelles données ce site collecte, pourquoi, combien de temps, et comment faire valoir vos droits : mesure d’audience sans cookie, formulaire de contact.",
  alternates: { canonical: "/confidentialite/" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        donnees={filAriane([
          { nom: "Accueil", chemin: "/" },
          { nom: "Confidentialité", chemin: "/confidentialite/" },
        ])}
      />
      <section className="entete-page">
        <div className="wrap">
          <Revele as="p" className="label">
            Confidentialité
          </Revele>
          <Revele as="h1" delai={60}>
            Vos données, <span className="serif">et rien de plus.</span>
          </Revele>
          <Revele as="p" delai={120} className="lead">
            Ce site ne pose aucun cookie publicitaire, n’utilise aucun outil de
            suivi tiers, et n’enregistre pas votre visite.
          </Revele>
        </div>
      </section>

      <Section entete={false}>
        <div className="legal">
          <h2>Qui est responsable</h2>
          <p>
            Killian Lecrut, entrepreneur individuel (KIKIDEV), Cesson, France.
            Pour toute question sur vos données :{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>

          <h2>Le formulaire de contact</h2>
          <p>
            Les champs nom, email, activité et message servent uniquement à
            répondre à votre demande. Ils sont transmis à mon serveur, qui
            m’envoie un email par l’intermédiaire de <strong>Brevo</strong>
            (Sendinblue SAS, 106 boulevard Haussmann, 75008 Paris, France —
            hébergement dans l’Union européenne). Brevo achemine le message et
            n’en fait rien d’autre. Aucune inscription à une liste, aucune
            revente, aucun profilage, aucune publicité.
          </p>
          <ul>
            <li>Données traitées : nom, email, activité (facultatif), message</li>
            <li>Finalité : répondre à votre demande</li>
            <li>
              Base légale : votre consentement, donné par la case à cocher avant
              l’envoi (article 6.1.a du RGPD)
            </li>
            <li>
              Conservation : le temps de l’échange, puis trois ans après le
              dernier contact, afin de retrouver l’historique d’un projet
            </li>
            <li>
              Destinataires : Killian Lecrut, et Brevo pour l’acheminement du
              courriel
            </li>
            <li>
              Transfert hors Union européenne : aucun. Le serveur et Brevo sont
              en Europe.
            </li>
          </ul>
          <p>
            Vous pouvez demander la suppression de votre message et de vos
            coordonnées à tout moment : écrivez-moi, c’est fait dans les mêmes
            délais.
          </p>

          <h2>La mesure d’audience</h2>
          <p>
            Le site utilise <strong>Umami</strong>, hébergé sur mon propre serveur
            (analytique.killian-lecrut.com). Cet outil compte les visites de
            façon agrégée : pages vues, provenance, pays, type d’appareil.
          </p>
          <ul>
            <li>Aucun cookie n’est déposé.</li>
            <li>
              Aucune donnée n’est transmise à un tiers, ni revendue, ni croisée
              avec un autre site.
            </li>
            <li>
              Seuls des compteurs agrégés sont conservés : page vue, provenance,
              pays, type d’appareil. Rien qui permette de vous identifier.
            </li>
          </ul>
          <p>
            Cette mesure reste dans le cadre de l’exemption prévue par la CNIL
            pour la mesure d’audience strictement nécessaire : elle ne nécessite
            donc pas de bandeau de consentement.
          </p>

          <h2>La relecture de navigation</h2>
          <p>
            Pour comprendre où une page perd ses lecteurs, une partie des visites
            est enregistrée sous forme de relecture anonyme : le défilement, les
            clics et les mouvements dans la page. Aucune adresse IP n’est
            conservée, le contenu saisi dans un formulaire est masqué, et cet
            enregistrement ne quitte pas mon serveur. Il ne sert à aucune
            publicité et ne permet pas de vous reconnaître d’une visite à
            l’autre.
          </p>

          <h2>L’assistant du site</h2>
          <p>
            La fenêtre « Assistant » envoie vos messages à{" "}
            <strong>DeepSeek</strong> (sous-traitant, serveurs hors Union
            européenne) pour rédiger la réponse. Les coordonnées que vous laissez
            (nom, email, besoin) sont transmises à <strong>Brevo</strong> puis à
            Killian. Finalité : répondre à votre demande. Base légale : votre
            consentement, matérialisé par le fait d’écrire dans la fenêtre.
          </p>
          <p>
            Chaque échange est aussi conservé sur mon serveur, dans un journal :
            la question, la réponse, la page d’où elle vient et l’heure. Cela sert
            à comprendre ce qui est demandé, et à améliorer les réponses. Aucune
            adresse IP n’y est écrite en clair, l’identifiant de conversation ne
            permet pas de remonter jusqu’à vous, et les coordonnées ne sont
            jamais jointes. Conservation : 90 jours, puis suppression
            automatique. Ces échanges ne servent à rien d’autre : pas de
            profilage, pas de revente, pas de publicité.
          </p>
          <p>
            Enfin, votre navigateur garde une fiche locale : un identifiant
            anonyme, la date du premier passage et le nombre de visites. Elle sert
            uniquement à vous saluer si vous revenez, et n’est jamais transmise
            avec une identité. Vous pouvez l’effacer à tout moment en supprimant
            les données du site dans votre navigateur.
          </p>

          <h2>Les polices et les images</h2>
          <p>
            Les polices d’affichage sont servies depuis ce site, pas depuis un
            service externe : votre adresse IP n’est pas transmise à Google pour
            afficher la page. Les captures des sites présentés sont des fichiers
            du site.
          </p>

          <h2>Vos droits</h2>
          <p>
            Conformément au RGPD, vous disposez d’un droit d’accès, de
            rectification, d’effacement, de limitation et d’opposition sur les
            données vous concernant. Écrivez à{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a> : je réponds
            moi-même, du lundi au vendredi.
          </p>
          <p>
            Si la réponse ne vous satisfait pas, vous pouvez saisir la CNIL
            (Commission nationale de l’informatique et des libertés), 3 place de
            Fontenoy, TSA 80715, 75334 Paris Cedex 07 —{" "}
            <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">
              cnil.fr
            </a>
            .
          </p>

          <h2>Sécurité</h2>
          <p>
            Le site est servi en HTTPS. Le serveur est mis à jour
            régulièrement ; les sauvegardes sont chiffrées, gardées quatre-vingt-dix
            jours et copiées hors du serveur chaque semaine. Le détail est sur la
            page{" "}
            <a href="/hebergement/">Hébergement</a>. Aucun
            paiement n’est traité par ce site : les éventuels paiements des sites
            clients passent par leurs propres prestataires.
          </p>

          <p className="maj">Dernière mise à jour : décembre 2026.</p>
        </div>
      </Section>
    </>
  );
}
