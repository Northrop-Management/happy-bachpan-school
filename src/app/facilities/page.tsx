import type { Metadata } from "next";
import { seo } from "@/data/seo";
import { pageMetadata } from "@/lib/seo";
import { sectionSpacing } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { FacilitiesSection } from "@/components/home/facilities/FacilitiesSection";

export const metadata: Metadata = pageMetadata(seo.facilities.title, seo.facilities.description, "/facilities");

export default function FacilitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Facilities"
        title="Spaces made for little learners"
        description="Air-conditioned classrooms, CCTV, activity areas, and a hygienic setting."
      />
      <div className={sectionSpacing}>
        <FacilitiesSection />
      </div>
    </>
  );
}
