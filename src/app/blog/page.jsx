import Link from "next/link";
import { getAllArticles } from "@/app/lib/articles";
import { Revele } from "@/components/site/Revele";
import { Section } from "@/components/site/Section";
import { JsonLd } from "@/components/site/JsonLd";
import { filAriane } from "@/content/donnees-structurees";

export const metadata = {
  title: "Journal",
  description:
    "Les questions qu’on me pose vraiment : à quoi sert un site vitrine, comment se passent les rendez-vous en ligne, comment je travaille, ce qu’un site généré par IA ne fait pas.",
  alternates: { canonical: "/blog/" },
};

function formatDate(iso) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

export default function Page() {
  const articles = getAllArticles();

  return (
    <>
      <JsonLd
        donnees={filAriane([
          { nom: "Accueil", chemin: "/" },
          { nom: "Journal", chemin: "/blog/" },
        ])}
      />
      <section className="entete-page">
        <div className="wrap">
          <Revele as="p" className="label">
            Journal
          </Revele>
          <Revele as="h1" delai={60}>
            Les questions qu’on me pose, <span className="serif">et mes réponses.</span>
          </Revele>
          <Revele as="p" delai={120} className="lead">
            Pas d’actualité, pas de veille : des textes qui répondent aux
            questions qu’on me pose vraiment, et des cas concrets.
          </Revele>
        </div>
      </section>

      <Section entete={false}>
        <div className="liste-articles">
          {articles.map((article, index) => (
            <Revele
              as="article"
              key={article.slug}
              delai={index * 60}
              className="article-carte"
            >
              <p className="meta">
                {formatDate(article.date)} · {article.readingTime || "5 min"}
              </p>
              <h2>
                <Link href={`/blog/${article.slug}`}>{article.title}</Link>
              </h2>
              <p>{article.excerpt}</p>
              <Link className="lien-fleche" href={`/blog/${article.slug}`}>
                <span>Lire</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </Link>
            </Revele>
          ))}
        </div>
      </Section>
    </>
  );
}
