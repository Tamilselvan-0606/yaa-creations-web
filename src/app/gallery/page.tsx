import type { Metadata } from "next";
import { GalleryBanner } from "@/components/GalleryBanner";
import { GalleryGridSection } from "@/components/GalleryGridSection";

export const metadata: Metadata = {
  title: "Visual Stories | Yaa Creations",
  description:
    "Explore visual stories, product craft, engineering milestones, and studio moments from Yaa Creations.",
};

export default function GalleryPage() {
  return (
    <div className="min-h-[calc(100dvh-81px)] w-full bg-[#F5F1E8]">
      <GalleryBanner />
      <GalleryGridSection />
    </div>
  );
}
