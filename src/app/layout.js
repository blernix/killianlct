import { Bricolage_Grotesque, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import "./nuit.css";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { BoutonWhatsApp } from "@/components/site/BoutonWhatsApp";
import { Assistant } from "@/components/site/Assistant";
import { Animations } from "@/components/site/Animations";
import { MotsFlou } from "@/components/site/MotsFlou";
import { Curseur } from "@/components/site/Curseur";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { JsonLd } from "@/components/site/JsonLd";
import { grapheGlobal } from "@/content/donnees-structurees";
import { site } from "@/content/site";

// Refonte 14/12 — deux familles, deux rôles.
// Bricolage Grotesque : titres et texte courant (variable, 200-800).
// IBM Plex Mono : étiquettes, prix, chiffres, métadonnées — la part « outil ».
// Auto-hébergées au build : aucun appel à Google au chargement.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.titre,
    template: `%s — ${site.nom}`,
  },
  description: site.description,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    title: site.titre,
    description: site.description,
    url: site.url,
    siteName: site.nom,
    locale: "fr_FR",
    type: "website",
    /* Carte de partage : elle se fabrique ici, pas au hasard chez WhatsApp.
       Sans elle, un lien partagé s'affiche en texte nu. */
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Un site qui vous ressemble, que l’on trouve — killian-lecrut.com",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.titre,
    description: site.description,
    images: ["/og-image.jpg"],
  },
  // Marque : anneau + « kl » (tracés purs, aucune police).
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/favicon-180.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.svg",
  },
};

// Couleur de la barre du navigateur mobile : papier du site en thème clair,
// encre du pied de page en thème sombre.
export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f3ef" },
    { media: "(prefers-color-scheme: dark)", color: "#101712" },
  ],
};

// Données structurées : un seul Person pour tout le site, défini dans
// src/content/donnees-structurees.js (repris en `provider` par les Service).
export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${bricolage.variable} ${plexMono.variable}`}>
      <head>
        {/* Favicon d'onglet sombre : la variante claire, quand le navigateur est en
            thème sombre. Déclarée à la main, media inclus, pour être sûre d'être là. */}
        <link
          rel="icon"
          href="/favicon-sombre.svg"
          type="image/svg+xml"
          media="(prefers-color-scheme: dark)"
        />
        {/* Mesure d'audience Umami — DÉSACTIVÉE PENDANT LE CHANTIER (branche dev /
            aperçu refonte.killian-lecrut.com) : les visites de relecture ne doivent
            pas entrer dans les statistiques du site en ligne. Réactivation avant mise
            en ligne : retirer les deux commentaires autour des <Script>. */}
        {/*
        <Script
          id="umami-analytics"
          src="https://analytique.killian-lecrut.com/script.js"
          data-website-id="5a20d280-097c-4c88-b6a5-614ac5fa30a1"
          strategy="afterInteractive"
        />
        <Script
          id="umami-recorder"
          src="https://analytique.killian-lecrut.com/recorder.js"
          data-website-id="5a20d280-097c-4c88-b6a5-614ac5fa30a1"
          strategy="afterInteractive"
        />
        */}
        <JsonLd donnees={grapheGlobal()} />
      </head>
      <body>
        {/* Sans JavaScript, les éléments révélés resteraient invisibles :
            le contenu doit être lisible même si le script ne tourne pas. */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important;clip-path:none !important;filter:none !important}.v3-horiz{height:auto !important}.v3-horiz-sticky{position:static !important;height:auto !important;overflow:visible !important;display:block !important}.v3-horiz-piste{width:auto !important;transform:none !important;display:block !important}.v3-panneau{width:auto !important;height:auto !important;padding:64px 20px !important}.v3-vitrine{height:auto !important}.v3-vitrine-sticky{position:static !important;height:auto !important;padding:0 !important}.v3-vitrine-ecran{flex:none !important;aspect-ratio:4/3 !important}.v4-portail{height:100svh !important}.mf-mot{opacity:1 !important;filter:none !important;transform:none !important}.v4-mot{opacity:1 !important}.v6-hero{height:auto !important}.v6-hero > .fxh{display:none !important}.v6-hero > .v6-dessous{position:static !important;height:auto !important;min-height:100svh !important}`}</style>
        </noscript>
        <a
          href="#contenu"
          className="btn btn-ghost"
          style={{
            position: "absolute",
            left: "-9999px",
            top: 0,
            zIndex: 100,
          }}
        >
          Aller au contenu
        </a>
        <Nav />
        <main id="contenu">
          {children}
        </main>
        <Footer />
        <BoutonWhatsApp />
        <Assistant />
        <Animations />
        <MotsFlou />
        <SmoothScroll />
        <Curseur />
      </body>
    </html>
  );
}
