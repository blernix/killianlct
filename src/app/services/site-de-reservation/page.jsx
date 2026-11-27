import { PageService } from "@/components/site/PageService";

export const metadata = {
  title: "Site de réservation, sur devis",
  description:
    "Prise de rendez-vous en ligne reliée à votre agenda, emails de confirmation et de rappel, paiement possible. Sur devis après un appel de 30 minutes.",
  alternates: { canonical: "/services/site-de-reservation/" },
};

export default function Page() {
  return <PageService offreId="reservation" />;
}
