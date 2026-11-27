import { DM_Sans, Fraunces } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Animations } from "@/components/site/Animations";
import { FiltreCrayon } from "@/components/site/FiltreCrayon";
import { site } from "@/content/site";

// Deux polices, auto-hébergées au build : DM Sans pour lire, Fraunces italique
// pour les accents. Aucun appel à Google au chargement de la page.
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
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
  },
  twitter: {
    card: "summary_large_image",
    title: site.titre,
    description: site.description,
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon-16x16.png",
  },
};

// Données structurées : un indépendant, pas une agence.
const donneesStructurees = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.nom,
  jobTitle: site.metier,
  url: site.url,
  email: site.email,
  telephone: "+33641970383",
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressRegion: "Guadeloupe",
    addressCountry: "FR",
  },
  areaServed: ["Guadeloupe", "France"],
  sameAs: [site.linkedin, site.malt],
  knowsAbout: [
    "Création de sites vitrines",
    "Boutique en ligne",
    "Prise de rendez-vous en ligne",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${dmSans.variable} ${fraunces.variable}`}>
      <head>
        {/* Mesure d'audience Umami, sans cookie. Pas de session replay :
            enregistrer une visite demande un consentement, la mesure non. */}
        <Script
          id="umami-analytics"
          src="https://analytique.killian-lecrut.com/script.js"
          data-website-id="5a20d280-097c-4c88-b6a5-614ac5fa30a1"
          strategy="afterInteractive"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(donneesStructurees) }}
        />
      </head>
      <body>
        {/* Sans JavaScript, les éléments révélés resteraient invisibles :
            le contenu doit être lisible même si le script ne tourne pas. */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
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
        <main id="contenu">{children}</main>
        <Footer />
        <Animations />
      </body>
    </html>
  );
}
