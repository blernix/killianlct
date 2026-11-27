import { PageService } from "@/components/site/PageService";

export const metadata = {
  title: "Site vitrine dès 500 €",
  description:
    "Cinq pages sur-mesure, mobile, référencement local et mise en ligne. À partir de 500 €, hébergement de la première année inclus.",
  alternates: { canonical: "/services/site-vitrine/" },
};

export default function Page() {
  return <PageService offreId="vitrine" />;
}
