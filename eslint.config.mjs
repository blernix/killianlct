import coreWebVitals from "eslint-config-next/core-web-vitals";

// ESLint à plat (ESLint 9) avec la config Next, exportée directement par
// eslint-config-next 16. `next lint` n'existe plus dans Next 16 : on lance
// `npm run lint` → eslint .
const configuration = [
  ...coreWebVitals,
  {
    ignores: ["out/**", ".next/**", "node_modules/**"],
  },
  {
    rules: {
      // Site en JS sans prop-types : la règle n'apporte rien ici.
      "react/prop-types": "off",
      // Export statique + images.unoptimized : next/image n'apporterait rien,
      // et il n'y a pas de serveur pour optimiser. Les <img> sont dimensionnés.
      "@next/next/no-img-element": "off",
    },
  },
];

export default configuration;
