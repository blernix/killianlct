import {
  Bricolage_Grotesque,
  Cormorant_Garamond,
  EB_Garamond,
  Fraunces,
  Gloock,
  Instrument_Serif,
  Libre_Baskerville,
  Lora,
  Playfair_Display,
  Space_Mono,
  Syne,
  Unbounded,
} from "next/font/google";

// Page de comparaison, pas une page du site : elle ne doit jamais être indexée.
export const metadata = {
  title: "Essai de polices",
  robots: { index: false, follow: false },
};

const garamond = EB_Garamond({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const baskerville = Libre_Baskerville({ subsets: ["latin"], weight: "400", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "600"], display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const lora = Lora({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], weight: ["400"], style: ["italic", "normal"], display: "swap" });

// Les décalées : à essayer en titre seulement, jamais en texte courant.
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", display: "swap" });
const gloock = Gloock({ subsets: ["latin"], weight: "400", display: "swap" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["400", "600"], display: "swap" });
const syne = Syne({ subsets: ["latin"], weight: ["400", "600"], display: "swap" });
const unbounded = Unbounded({ subsets: ["latin"], weight: ["300", "400"], display: "swap" });
const spaceMono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], display: "swap" });

const classiques = [
  {
    nom: "EB Garamond",
    police: garamond,
    quand: "Avocats, notaires, experts-comptables, tout ce qui vend de la confiance.",
    verdict: "Le classique des cabinets. Chaleureuse, très lisible, un peu ancienne — elle dit « on prend le temps ».",
  },
  {
    nom: "Libre Baskerville",
    police: baskerville,
    quand: "Quand on veut la sécurité : aucun client ne la trouvera bizarre.",
    verdict: "Plus large, plus assise. C'est celle qui a l'air la plus institutionnelle des six.",
  },
  {
    nom: "Cormorant Garamond",
    police: cormorant,
    quand: "Haut de gamme, peu de texte, gros titres.",
    verdict: "Très fine, très élégante, presque luxe. Superbe en grand, fragile en petit.",
  },
  {
    nom: "Playfair Display",
    police: playfair,
    quand: "Quand on veut du style assumé plutôt que de la discrétion.",
    verdict: "Fort contraste plein / délié. Effet magazine, plus mode que cabinet.",
  },
  {
    nom: "Lora",
    police: lora,
    quand: "Un site qui doit rester chaleureux et actuel.",
    verdict: "Serif moderne, un peu arrondie, très confortable à lire. Moins « vieux papier ».",
  },
  {
    nom: "Fraunces (actuelle)",
    police: fraunces,
    quand: "Un site qui veut du grain fait main plutôt que de l'institution.",
    verdict: "Celle du site aujourd'hui. Un serif à fort caractère, avec une italique qui fait le travail d'accent.",
  },
];

const decalees = [
  {
    nom: "Instrument Serif",
    police: instrument,
    titreSeul: true,
    quand: "Studios de design, marques qui osent. Très à la mode, et à juste titre.",
    verdict:
      "Serif très fin, très grand, avec des déliés presque invisibles. Élégante et surprenante : elle a l'air d'un magazine de mode, pas d'un site de dev.",
  },
  {
    nom: "Gloock",
    police: gloock,
    titreSeul: true,
    quand: "Une seule grande phrase d'accroche, et c'est tout.",
    verdict:
      "Contraste extrême, empattements épais. Elle a du poids et de la prestance — mais elle occupe la page, il faut lui laisser de la place.",
  },
  {
    nom: "Bricolage Grotesque",
    police: bricolage,
    titreSeul: false,
    quand: "Une marque qui assume un côté brut, atelier, imprimé.",
    verdict:
      "Grotesque dessinée à la main, avec des lettres volontairement imparfaites. C'est la plus proche du crayon du site — et elle reste lisible en petit.",
  },
  {
    nom: "Syne",
    police: syne,
    titreSeul: true,
    quand: "Galeries, studios, architecture.",
    verdict:
      "Géométrique et large, avec des lettres qui se touchent. Très « studio de création » : ça marque, mais ça ne dit pas « je vais gérer votre site ».",
  },
  {
    nom: "Unbounded",
    police: unbounded,
    titreSeul: true,
    quand: "Produit tech, objet, application.",
    verdict:
      "Très large, très ronde, presque un logo. Lisible en grand, illisible en texte — mais elle donne une vraie signature.",
  },
  {
    nom: "Space Mono",
    police: spaceMono,
    titreSeul: false,
    quand: "Un accent, des étiquettes, des chiffres — pas un titre entier.",
    verdict:
      "Monospace avec des courbes inattendues. C'est la seule qui dit « informatique » sans être un cliché : à réserver aux petites étiquettes et aux prix.",
  },
];

const SANS = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";

function Bloc({ essai }) {
  return (
    <section style={{ borderTop: "1px solid #e3d5c1", padding: "32px 0 28px" }}>
      <div style={{ display: "flex", gap: 14, alignItems: "baseline", flexWrap: "wrap" }}>
        <h2 style={{ margin: 0, fontSize: 14, letterSpacing: "0.09em", textTransform: "uppercase", color: "#6e473b", fontWeight: 700 }}>
          {essai.nom}
        </h2>
        <span style={{ fontSize: 13, color: "#8a7361" }}>{essai.quand}</span>
      </div>

      <p
        className={essai.police.className}
        style={{
          margin: "14px 0 0",
          fontSize: "clamp(26px, 4.2vw, 50px)",
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
          color: "#291c0e",
        }}
      >
        Votre identité digitale, à votre image.
      </p>

      <p
        className={essai.titreSeul ? undefined : essai.police.className}
        style={{
          margin: "12px 0 0",
          fontFamily: essai.titreSeul ? SANS : undefined,
          fontSize: 17,
          lineHeight: 1.6,
          color: "#43301f",
          maxWidth: "52ch",
        }}
      >
        Je crée des sites internet pour les artisans, les commerçants et les
        indépendants. Un site qui vous ressemble, que l’on trouve, et qui répond
        aux questions de vos clients avant même qu’ils vous appellent.
      </p>

      {essai.titreSeul && (
        <p style={{ margin: "6px 0 0", fontSize: 12, color: "#a08a76", fontFamily: SANS }}>
          {essai.nom} en titre seulement — le paragraphe reste dans la police de lecture.
        </p>
      )}

      <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.55, color: "#8a7361", maxWidth: "62ch", fontFamily: SANS }}>
        {essai.verdict}
      </p>
    </section>
  );
}

export default function Polices() {
  return (
    <div style={{ background: "#fbf5ea", minHeight: "100vh", padding: "40px 22px 80px", fontFamily: SANS }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <p style={{ margin: 0, fontSize: 13, letterSpacing: "0.16em", textTransform: "uppercase", color: "#8a7361" }}>
          Essai — page privée
        </p>
        <h1 style={{ margin: "10px 0 6px", fontSize: "clamp(28px, 4vw, 42px)", lineHeight: 1.12, color: "#291c0e", letterSpacing: "-0.02em" }}>
          Douze polices, le même titre.
        </h1>
        <p style={{ margin: "0 0 20px", fontSize: 16, lineHeight: 1.6, color: "#43301f", maxWidth: "62ch" }}>
          Le texte est identique partout : seul le caractère change. Les six
          premières sont des classiques, les six suivantes sortent des sentiers
          battus — pour celles-là, le paragraphe reste dans la police de lecture,
          parce qu'elles ne sont pas faites pour ça.
        </p>

        <p style={{ margin: "26px 0 0", fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", color: "#6e473b", fontWeight: 700 }}>
          Les classiques
        </p>
        {classiques.map((essai) => (
          <Bloc key={essai.nom} essai={essai} />
        ))}

        <p style={{ margin: "40px 0 0", fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", color: "#6e473b", fontWeight: 700 }}>
          Plus décalées
        </p>
        {decalees.map((essai) => (
          <Bloc key={essai.nom} essai={essai} />
        ))}

        <p style={{ marginTop: 30, fontSize: 13, color: "#8a7361" }}>
          Page de travail, absente du menu et retirée avant la mise en production.
        </p>
      </div>
    </div>
  );
}
