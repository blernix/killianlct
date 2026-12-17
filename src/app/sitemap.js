// Sitemap régénéré au build. Aucune URL supprimée n'y figure : les anciennes
// adresses partent en 301 (redirects.conf), elles n'ont rien à faire ici.
//
// Les articles sont lus depuis le dossier des articles, pas recopiés à la main :
// un article ajouté sans penser au sitemap y apparaît quand même.
export const dynamic = "force-static";

import { getAllArticleSlugs, getArticleBySlug } from "@/app/lib/articles";

const BASE = "https://killian-lecrut.com";

const PAGES = [
  { url: "/", priority: 1 },
  { url: "/realisations", priority: 0.9 },
  { url: "/services/site-vitrine", priority: 0.9 },
  { url: "/services/boutique-en-ligne", priority: 0.9 },
  { url: "/services/outil-en-ligne", priority: 0.9 },
  { url: "/services/agent-ia", priority: 0.9 },
  { url: "/a-propos", priority: 0.7 },
  { url: "/contact", priority: 0.8 },
  { url: "/blog", priority: 0.6 },
  { url: "/ti-boutik", priority: 0.8 },
  { url: "/app-gestion", priority: 0.8 },
  { url: "/hebergement", priority: 0.7 },
  { url: "/mentions-legales", priority: 0.2 },
  { url: "/confidentialite", priority: 0.2 },
];

/* trailingSlash est activé : une URL sans slash répond en 301. Le sitemap
   annonce donc l'adresse finale, celle qui répond 200. */
const adresse = (url) => `${BASE}${url === "/" ? "/" : `${url}/`}`;

export default function sitemap() {
  const pages = PAGES.map(({ url, priority }) => ({
    url: adresse(url),
    changeFrequency: url === "/" ? "monthly" : "yearly",
    priority,
  }));

  /* lastModified ne se met à jour que si le contenu change vraiment : une date
     qui bouge à chaque déploiement finit par être ignorée par Google. */
  const articles = getAllArticleSlugs()
    .map((slug) => {
      const article = getArticleBySlug(slug);
      if (!article?.date) return null;
      return {
        url: adresse(`/blog/${slug}`),
        lastModified: new Date(article.updated || article.date),
        changeFrequency: "yearly",
        priority: 0.5,
      };
    })
    .filter(Boolean);

  return [...pages, ...articles];
}
