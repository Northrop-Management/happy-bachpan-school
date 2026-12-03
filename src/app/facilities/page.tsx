import type { Metadata } from "next";
import { ProgramFAQ } from "@/components/programs/ProgramFAQ";
import { FacilitiesSection } from "@/components/facilities/details/FacilitiesSection";
import { FacilitiesHero } from "@/components/facilities/hero/FacilitiesHero";
import { LearningSpaces } from "@/components/facilities/introduction/LearningSpaces";
import { facilitiesFaq } from "@/data/facilities/faq";
import { facilitiesSeo } from "@/data/facilities/seo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata(
    facilitiesSeo.openGraph.title,
    facilitiesSeo.openGraph.description,
    facilitiesSeo.canonicalPath,
  ),
  title: { absolute: facilitiesSeo.title },
};

export default function FacilitiesPage() {
  return (
    <>
      <FacilitiesHero />
      <LearningSpaces />
      <FacilitiesSection />
      <ProgramFAQ data={facilitiesFaq} />
    </>
  );
}
