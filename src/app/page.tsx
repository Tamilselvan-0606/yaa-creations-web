import { CustomersSection } from "@/components/CustomersSection";
import { EnterpriseShowcaseSection } from "@/components/EnterpriseShowcaseSection";
import { GlobalPresenceSection } from "@/components/GlobalPresenceSection";
import { HeroSection } from "@/components/HeroSection";
import { HomeAboutSection } from "@/components/HomeAboutSection";
import { HomeAiSection } from "@/components/HomeAiSection";
import { HomeClosingCtaSection } from "@/components/HomeClosingCtaSection";
import { HomeIndustriesSection } from "@/components/HomeIndustriesSection";
import { HomeProcessSection } from "@/components/HomeProcessSection";
import { HomeWhyChooseSection } from "@/components/HomeWhyChooseSection";
import { StatsBowlSection } from "@/components/StatsBowlSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBowlSection />
      <HomeAboutSection />
      <HomeAiSection />
      <EnterpriseShowcaseSection />
      <HomeProcessSection />
      <HomeIndustriesSection />
      <GlobalPresenceSection />
      <CustomersSection />
      <HomeWhyChooseSection />
      <HomeClosingCtaSection />
    </>
  );
}
