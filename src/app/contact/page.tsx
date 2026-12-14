import type { Metadata } from "next";
import { ContactBanner } from "@/components/ContactBanner";
import { ContactFormSection } from "@/components/ContactFormSection";
import { ContactLocationsBackdropCanvas } from "@/components/ContactLocationsBackdropCanvas";
import { CorporateAddressSection } from "@/components/CorporateAddressSection";
import { GlobalLocationsSection } from "@/components/GlobalLocationsSection";

export const metadata: Metadata = {
  title: "Let's Connect | Yaa Creations",
  description:
    "Contact Yaa Creations to share your business needs and connect with our software engineering team.",
};

export default function ContactPage() {
  return (
    <div className="min-h-[calc(100dvh-81px)] w-full bg-[#F5F1E8]">
      <ContactBanner />
      <ContactFormSection />

      {/* Lower dark #080131 band with radar beacons, rising beams & aurora glow */}
      <div className="relative isolate w-full overflow-hidden bg-[#080131]">
        <ContactLocationsBackdropCanvas />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="contact-aurora-drift absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(245,68,126,0.16)_0%,transparent_70%)] blur-3xl" />
          <div
            className="contact-aurora-drift absolute -right-32 bottom-10 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.14)_0%,transparent_70%)] blur-3xl"
            style={{ animationDelay: "-4.5s" }}
          />
        </div>
        <GlobalLocationsSection />
        <CorporateAddressSection />
      </div>
    </div>
  );
}
