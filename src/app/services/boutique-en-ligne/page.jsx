import { PageService } from "@/components/site/PageService";

export const metadata = {
  title: "Boutique en ligne dès 800 €",
  description:
    "Catalogue, panier, paiement en ligne ou commande WhatsApp, acompte possible. À partir de 800 €, hébergement de la première année inclus.",
  alternates: { canonical: "/services/boutique-en-ligne/" },
};

export default function Page() {
  return <PageService offreId="boutique" />;
}
