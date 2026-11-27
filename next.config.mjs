/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",

  // Images déjà à taille finale côté source : aucune optimisation à la volée
  // (l'export statique n'a pas de serveur pour la faire).
  images: {
    unoptimized: true,
  },

  // Export statique servi par nginx avec `try_files $uri $uri/ =404` : sans
  // trailingSlash, Next écrit `realisations.html` et nginx cherche un dossier
  // `realisations/` — la page tombait en 403. Avec le slash, Next écrit
  // `realisations/index.html`, que ce vhost sert directement.
  trailingSlash: true,
};

export default nextConfig;
