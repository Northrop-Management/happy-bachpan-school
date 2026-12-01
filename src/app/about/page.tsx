import type { Metadata } from "next";
import { seo } from "@/data/seo";
import { pageMetadata } from "@/lib/seo";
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
