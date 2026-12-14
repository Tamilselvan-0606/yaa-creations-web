import type { Metadata } from "next";
import { AboutBanner } from "@/components/AboutBanner";
import { CeoSection } from "@/components/CeoSection";
import { OurBrandsSection } from "@/components/OurBrandsSection";
import { OurNewsSection } from "@/components/OurNewsSection";
import { OurValuesSection } from "@/components/OurValuesSection";

export const metadata: Metadata = {
  title: "About Us | Yaa Creations",
  description:
    "Learn about Yaa Creations, our software engineering mission, and leadership vision from our CEO.",
};

export default function AboutPage() {
  return (
    <>
      <AboutBanner />
      <CeoSection />
      <OurValuesSection />
      <OurBrandsSection />
      <OurNewsSection />
    </>
  );
}
