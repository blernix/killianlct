import Link from "next/link";
import { site } from "@/content/site";

// Pied de page : identité, contacts, liens utiles. Le fond sombre ferme la page
// (la maquette fait foi).
export function Footer() {
  return (
    <footer className="foot" data-masque-flottant="pied">
      <div className="foot-in">
        <div className="foot-top">
          <div>
            <p className="foot-name">{site.nom}</p>
            <p className="foot-tag">
              {site.metier}. Des sites qu’on trouve, où l’on réserve et où
              l’on commande.
            </p>
          </div>
          <div className="foot-contact">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.telephoneHref}>Appel — {site.telephone}</a>
            <a href={site.whatsappLien} target="_blank" rel="noopener noreferrer">
              WhatsApp — {site.whatsappNumero}
            </a>
            <span className="lieu">{site.lieu}</span>
          </div>
        </div>

        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} {site.nom}</span>
          <nav aria-label="Liens de pied de page">
            <Link href="/realisations">Réalisations</Link>
            <Link href="/a-propos">À propos</Link>
            <Link href="/blog">Journal</Link>
            <Link href="/ti-boutik">Ti-Boutik</Link>
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/confidentialite">Confidentialité</Link>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={site.malt} target="_blank" rel="noopener noreferrer">
              Malt
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
