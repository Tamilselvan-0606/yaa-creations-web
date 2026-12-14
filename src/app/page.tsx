import { CustomersSection } from "@/components/CustomersSection";
import { EnterpriseShowcaseSection } from "@/components/EnterpriseShowcaseSection";
import { GlobalPresenceSection } from "@/components/GlobalPresenceSection";
import { HeroSection } from "@/components/HeroSection";
import { StatsBowlSection } from "@/components/StatsBowlSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBowlSection />
      <EnterpriseShowcaseSection />
      <GlobalPresenceSection />
      <CustomersSection />
    </>
  );
}
