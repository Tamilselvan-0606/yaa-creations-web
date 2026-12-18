import type { Metadata } from "next";
import { ServicesBanner } from "@/components/ServicesBanner";
import { ServicesCatalogSection } from "@/components/ServicesCatalogSection";
import { ServicesEngagementSection } from "@/components/ServicesEngagementSection";
import { ServicesFaqSection } from "@/components/ServicesFaqSection";
import { ServicesMoreSection } from "@/components/ServicesMoreSection";
import { ServicesTechStackSection } from "@/components/ServicesTechStackSection";

export const metadata: Metadata = {
  title: "Our Expertise | Yaa Creations",
  description:
    "Explore Yaa Creations' software engineering, cloud, data & AI, cybersecurity, and IT modernization capabilities.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesBanner />
      <ServicesCatalogSection />
      <ServicesMoreSection />
      <ServicesEngagementSection />
      <ServicesTechStackSection />
      <ServicesFaqSection />
    </>
  );
}
