import type { Metadata } from "next";
import { seo } from "@/data/seo";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/seo/StructuredData";
import { AboutHero } from "@/components/about/AboutHero";
import { WhoWeAre } from "@/components/about/WhoWeAre";
import { VisionMission } from "@/components/about/VisionMission";
import { CoreValues } from "@/components/about/CoreValues";
import { HolisticDevelopment } from "@/components/about/HolisticDevelopment";
import { LearningApproach } from "@/components/about/LearningApproach";
import { ParentPartnership } from "@/components/about/ParentPartnership";
import { MeetOurTeam } from "@/components/about/MeetOurTeam";
import { CTASection } from "@/components/home/cta/CTASection";

export const metadata: Metadata = pageMetadata(seo.about.title, seo.about.description, "/about");

export default function AboutPage() {
  return (
    <>
      <StructuredData
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <AboutHero />
      <WhoWeAre />
      <VisionMission />
      <CoreValues />
      <HolisticDevelopment />
      <LearningApproach />
      <ParentPartnership />
      <MeetOurTeam />
      <CTASection />
    </>
  );
}
