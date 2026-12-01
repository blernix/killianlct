import Link from "next/link";
import { site } from "@/content/site";

/* Page 404. Elle hérite du layout (barre, pied de page, assistant), donc un
   visiteur égaré garde tous les chemins de retour. Le texte dit ce qui s'est
   passé sans jargon, et propose les trois endroits où aller. */
export const metadata = {
  title: "Cette page n’existe pas",
  description:
    "L’adresse demandée ne correspond à aucune page de ce site. Voici par où continuer.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="entete-page sect" style={{ minHeight: "60vh" }}>
      <div className="wrap" style={{ textAlign: "center" }}>
        <p className="label">Erreur 404</p>
        <h1 style={{ marginTop: 14 }}>
          Cette page <span className="serif">n’existe pas.</span>
        </h1>
        <p className="lead" style={{ margin: "18px auto 0", maxWidth: "46ch" }}>
          L’adresse a peut-être changé, ou il y a une faute dedans. Rien de grave :
          tout le reste est toujours là.
        </p>
        <div
          className="btn-row"
          style={{ justifyContent: "center", marginTop: 26, display: "flex", gap: 12, flexWrap: "wrap" }}
        >
          <Link className="btn btn-solid" href="/">
            Revenir à l’accueil
          </Link>
          <Link className="btn btn-ghost" href="/services/site-vitrine/">
            Voir les offres
          </Link>
          <Link className="btn btn-ghost" href="/contact/">
            M’écrire
          </Link>
        </div>
        <p style={{ marginTop: 30, color: "var(--brown-mid)", fontSize: ".92rem" }}>
          Une adresse précise à retrouver ? Écrivez-moi à{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
    </section>
  );
}
