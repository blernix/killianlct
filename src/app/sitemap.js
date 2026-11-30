// Sitemap régénéré au build. Aucune URL supprimée n'y figure : les anciennes
// adresses partent en 301 (redirects.conf), elles n'ont rien à faire ici.
export const dynamic = "force-static";

const BASE = "https://killian-lecrut.com";

export default function sitemap() {
  const maintenant = new Date();

  const pages = [
    { url: "/", priority: 1 },
    { url: "/realisations", priority: 0.9 },
    { url: "/services/site-vitrine", priority: 0.9 },
    { url: "/services/boutique-en-ligne", priority: 0.9 },
    { url: "/services/prise-de-rendez-vous", priority: 0.9 },
    { url: "/a-propos", priority: 0.7 },
    { url: "/contact", priority: 0.8 },
    { url: "/blog", priority: 0.6 },
    { url: "/mentions-legales", priority: 0.2 },
    { url: "/confidentialite", priority: 0.2 },
  ];

  const articles = [
    "/blog/site-vitrine-2026-indispensable-professionnel",
    "/blog/methode-travail-agence-web-transparence-livrables",
    "/blog/sites-web-ia-generateurs-limites-seo-contenu-generique",
  ].map((url) => ({ url, priority: 0.5 }));

  return [...pages, ...articles].map(({ url, priority }) => ({
    // trailingSlash activé : les URL du sitemap doivent finir par un slash,
    // sinon elles désignent une adresse qui répond en 301.
    url: `${BASE}${url === "/" ? "/" : `${url}/`}`,
    lastModified: maintenant,
    changeFrequency: url === "/" ? "monthly" : "yearly",
    priority,
  }));
}
