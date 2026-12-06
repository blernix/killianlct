import { PageService } from "@/components/site/PageService";

export const metadata = {
  title: "Outil en ligne, sur devis",
  description:
    "Un site qui prend les rendez-vous, reçoit les demandes complètes et ouvre un espace client. Construit sur devis après un appel de 30 minutes. Exemple : Terrasigne.",
  alternates: { canonical: "/services/outil-en-ligne/" },
};

export default function Page() {
  return <PageService offreId="outil" />;
}
