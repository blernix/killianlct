import { Bricolage_Grotesque, DM_Sans, Fraunces, Gloock } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { BoutonWhatsApp } from "@/components/site/BoutonWhatsApp";
import { Assistant } from "@/components/site/Assistant";
import { Animations } from "@/components/site/Animations";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { FilPage } from "@/components/site/FilPage";
import { FiltreCrayon } from "@/components/site/FiltreCrayon";
import { JsonLd } from "@/components/site/JsonLd";
import { grapheGlobal } from "@/content/donnees-structurees";
import { site } from "@/content/site";

// Deux polices, auto-hébergées au build : DM Sans pour lire, Fraunces italique
// pour les accents. Aucun appel à Google au chargement de la page.
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

// Gloock : titres. Serif à très fort contraste, un seul poids.
const gloock = Gloock({
  variable: "--font-gloock",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Bricolage Grotesque : lecture courante. Grotesque au trait irrégulier.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["italic"],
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
  // Marque : anneau moka + « kl » (tracés purs, aucune police). L'anneau est moka
  // sur les onglets clairs, tout crème sur les onglets sombres ; les bitmap sont
  // les replis pour les navigateurs qui n'affichent pas le SVG.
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

// Couleur de la barre du navigateur mobile : crème du site en thème clair,
// nuit du pied de page en thème sombre — les deux tons de la marque.
export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e1d4c2" },
    { media: "(prefers-color-scheme: dark)", color: "#1d1307" },
  ],
};

// Données structurées : un seul Person pour tout le site, défini dans
// src/content/donnees-structurees.js (repris en `provider` par les Service).
export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${dmSans.variable} ${fraunces.variable} ${gloock.variable} ${bricolage.variable} essai-gloock`}>
      <head>
        {/* Favicon d'onglet sombre : la variante crème, quand le navigateur est en
            thème sombre. Déclarée à la main, media inclus, pour être sûre d'être là. */}
        <link
          rel="icon"
          href="/favicon-sombre.svg"
          type="image/svg+xml"
          media="(prefers-color-scheme: dark)"
        />
        {/* Mesure d'audience Umami, sans cookie. La relecture de navigation
            (recorder.js) est activée : elle est anonyme — pas d'IP conservée,
            champs de formulaire masqués — et ne sert qu'à voir où une page
            perd ses lecteurs. Mentionnée dans la page confidentialité.

            DÉSACTIVÉE À LA MAIN pendant le chantier de refonte : les visites
            de Killian sur refonte.killian-lecrut.com ne doivent pas entrer
            dans les statistiques du site en ligne. On réactive en retirant
            les deux commentaires autour des balises, avant la mise en ligne. */}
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
          <style>{`.reveal{opacity:1 !important;transform:none !important;clip-path:none !important}`}</style>
        </noscript>
        <FiltreCrayon />
        <div className="grain" aria-hidden="true" />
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
          <FilPage />
          {children}
        </main>
        <Footer />
        <BoutonWhatsApp />
        <Assistant />
        <Animations />
        <SmoothScroll />
      </body>
    </html>
  );
}
