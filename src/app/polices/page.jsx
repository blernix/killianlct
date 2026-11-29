import {
  Cormorant_Garamond,
  EB_Garamond,
  Fraunces,
  Libre_Baskerville,
  Lora,
  Playfair_Display,
} from "next/font/google";

// Page de comparaison, pas une page du site : elle ne doit jamais être indexée.
export const metadata = {
  title: "Essai de polices",
  robots: { index: false, follow: false },
};

// Un poids par police suffit pour juger un titre. Fraunces reste en italique,
// c'est comme ça qu'elle sert aujourd'hui.
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "600"], display: "swap" });
const garamond = EB_Garamond({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const baskerville = Libre_Baskerville({ subsets: ["latin"], weight: "400", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const lora = Lora({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], weight: ["400"], style: ["italic", "normal"], display: "swap" });

const essais = [
  {
    nom: "EB Garamond",
    police: garamond,
    verdict: "Le classique des cabinets. Chaleureuse, très lisible, un peu ancienne — elle dit « on prend le temps ».",
    quand: "Avocats, notaires, experts-comptables, tout ce qui vend de la confiance.",
  },
  {
    nom: "Libre Baskerville",
    police: baskerville,
    verdict: "Plus large, plus assise. C'est celle qui a l'air la plus institutionnelle des cinq.",
    quand: "Quand on veut la sécurité : aucun client ne la trouvera bizarre.",
  },
  {
    nom: "Cormorant Garamond",
    police: cormorant,
    verdict: "Très fine, très élégante, presque luxe. Superbe en grand, fragile en petit.",
    quand: "Haut de gamme, peu de texte, gros titres.",
  },
  {
    nom: "Playfair Display",
    police: playfair,
    verdict: "Fort contraste plein / délié. Effet magazine, plus mode que cabinet.",
    quand: "Quand on veut du style assumé plutôt que de la discrétion.",
  },
  {
    nom: "Lora",
    police: lora,
    verdict: "Serif moderne, un peu arrondie, très confortable à lire. Moins « vieux papier ».",
    quand: "Un site qui doit rester chaleureux et actuel.",
  },
  {
    nom: "Fraunces (actuelle)",
    police: fraunces,
    verdict: "Celle du site aujourd'hui. Un serif à fort caractère, avec une italique qui fait le travail d'accent.",
    quand: "Un site qui veut du grain fait main plutôt que de l'institution.",
  },
];

function Bloc({ essai }) {
  return (
    <section style={{ borderTop: "1px solid #e3d5c1", padding: "34px 0 30px" }}>
      <div style={{ display: "flex", gap: 14, alignItems: "baseline", flexWrap: "wrap" }}>
        <h2 style={{ margin: 0, fontSize: 15, letterSpacing: "0.08em", textTransform: "uppercase", color: "#8a7361", fontWeight: 600 }}>
          {essai.nom}
        </h2>
        <span style={{ fontSize: 13, color: "#8a7361" }}>{essai.quand}</span>
      </div>
      <p
        className={essai.police.className}
        style={{ margin: "16px 0 0", fontSize: "clamp(28px, 4.4vw, 52px)", lineHeight: 1.08, letterSpacing: "-0.02em", color: "#291c0e" }}
      >
        Votre identité digitale, à votre image.
      </p>
      <p
        className={essai.police.className}
        style={{ margin: "14px 0 0", fontSize: 17, lineHeight: 1.6, color: "#43301f", maxWidth: "52ch" }}
      >
        Je crée des sites internet pour les artisans, les commerçants et les
        indépendants. Un site qui vous ressemble, que l’on trouve, et qui répond
        aux questions de vos clients avant même qu’ils vous appellent.
      </p>
      <p style={{ margin: "12px 0 0", fontSize: 14, lineHeight: 1.55, color: "#8a7361", maxWidth: "60ch" }}>
        {essai.verdict}
      </p>
    </section>
  );
}

export default function Polices() {
  return (
    <div style={{ background: "#fbf5ea", minHeight: "100vh", padding: "40px 22px 80px" }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <p style={{ margin: 0, fontSize: 13, letterSpacing: "0.16em", textTransform: "uppercase", color: "#8a7361" }}>
          Essai — page privée
        </p>
        <h1 style={{ margin: "10px 0 6px", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: 1.1, color: "#291c0e", letterSpacing: "-0.02em" }}>
          Six polices, le même titre, le même texte.
        </h1>
        <p style={{ margin: "0 0 26px", fontSize: 16, lineHeight: 1.6, color: "#43301f", maxWidth: "62ch" }}>
          Le texte est identique partout : seul le caractère change. Le corps du
          texte et les petites lignes restent en sans-serif, comme sur le site —
          on ne juge ici que la police des titres.
        </p>
        {essais.map((essai) => (
          <Bloc key={essai.nom} essai={essai} />
        ))}
        <p style={{ marginTop: 30, fontSize: 13, color: "#8a7361" }}>
          Page de travail, absente du menu et retirée avant la mise en production.
        </p>
      </div>
    </div>
  );
}
