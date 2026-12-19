import { CustomersSection } from "@/components/CustomersSection";
import { GlobalPresenceSection } from "@/components/GlobalPresenceSection";
import { HeroSection } from "@/components/HeroSection";
import { HomeAboutSection } from "@/components/HomeAboutSection";
import { HomeClosingCtaSection } from "@/components/HomeClosingCtaSection";
import { HomeProcessSection } from "@/components/HomeProcessSection";
import { HomeWhyChooseSection } from "@/components/HomeWhyChooseSection";
import { StatsBowlSection } from "@/components/StatsBowlSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBowlSection />
      <HomeAboutSection />
      <HomeProcessSection />
      <GlobalPresenceSection />
      <CustomersSection />
      <HomeWhyChooseSection />
      <HomeClosingCtaSection />
    </>
  );
}
