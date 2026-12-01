import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllArticleSlugs, getArticleBySlug } from "@/app/lib/articles";
import { Revele } from "@/components/site/Revele";
import { Bouton } from "@/components/site/Bouton";
import { lienContact, site } from "@/content/site";
import { JsonLd } from "@/components/site/JsonLd";
import {
  article as donneesArticle,
  filAriane,
} from "@/content/donnees-structurees";

export function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article introuvable" };
  /* Le titre du haut de page reste long et évocateur ; celui de Google doit
     tenir en une ligne, sinon il est coupé au milieu d'un mot. */
  const titreSeo = article.titreSeo || article.title;
  const description = article.resumeSeo || article.excerpt;
  return {
    title: titreSeo,
    description,
    alternates: { canonical: `/blog/${slug}/` },
    openGraph: {
      title: titreSeo,
      description,
      type: "article",
      publishedTime: article.date,
      url: `${site.url}/blog/${slug}/`,
      siteName: site.nom,
      locale: "fr_FR",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: titreSeo,
      description,
      images: ["/og-image.jpg"],
    },
  };
}

function formatDate(iso) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

export default async function Page({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <>
      {/* BlogPosting : datePublished et dateModified = la date affichée sous le
          titre. Pas de date inventée pour un contenu qui n'a pas bougé. */}
      <JsonLd donnees={donneesArticle(article, `/blog/${slug}/`)} />
      <JsonLd
        donnees={filAriane([
          { nom: "Accueil", chemin: "/" },
          { nom: "Journal", chemin: "/blog/" },
          { nom: article.title, chemin: `/blog/${slug}/` },
        ])}
      />
      <section className="entete-page">
        <div className="wrap">
          <Revele as="p" className="label">
            Journal
          </Revele>
          <Revele as="h1" delai={60}>
            {article.title}
          </Revele>
          <Revele as="p" delai={120} className="lead">
            {article.excerpt}
          </Revele>
          <Revele as="p" delai={160} className="meta aide" style={{ marginTop: "18px" }}>
            {formatDate(article.date)} · {article.readingTime || "5 min"} de
            lecture
          </Revele>
        </div>
      </section>

      <section className="sect" style={{ paddingTop: "10px" }}>
        <div className="wrap">
          <Revele className="article-corps">
            <div dangerouslySetInnerHTML={{ __html: article.content }} />
          </Revele>

          <div
            className="article-corps"
            style={{ marginTop: "44px", borderTop: "1px solid var(--line)", paddingTop: "28px" }}
          >
            <p>
              Une question qui n’est pas dans l’article ? Écrivez-moi, je réponds
              moi-même.
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "18px" }}>
              <Bouton href={lienContact(`Question — ${article.title}`)} variante="solid">
                Poser ma question
              </Bouton>
              <Bouton href="/blog" variante="ghost">
                Retour au journal
              </Bouton>
            </div>
            <p className="aide" style={{ marginTop: "18px" }}>
              <Link href="/realisations">Voir les six sites en ligne</Link> ·{" "}
              <a href={site.telephoneHref}>Appeler le {site.telephone}</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
