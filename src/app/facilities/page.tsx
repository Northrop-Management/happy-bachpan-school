import type { Metadata } from "next";
import { ProgramFAQ } from "@/components/programs/ProgramFAQ";
import { FacilitiesSection } from "@/components/facilities/details/FacilitiesSection";
import { FacilitiesHero } from "@/components/facilities/hero/FacilitiesHero";
import { LearningSpaces } from "@/components/facilities/introduction/LearningSpaces";
import { StructuredData } from "@/components/seo/StructuredData";
import { facilitiesFaq } from "@/data/facilities/faq";
import { facilitiesSeo } from "@/data/facilities/seo";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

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
      <StructuredData
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Facilities", path: "/facilities" },
        ])}
      />
      <StructuredData data={faqJsonLd(facilitiesFaq.items)} />
      <FacilitiesHero />
      <LearningSpaces />
      <FacilitiesSection />
      <ProgramFAQ data={facilitiesFaq} />
    </>
  );
}
