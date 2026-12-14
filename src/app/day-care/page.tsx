import type { Metadata } from "next";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/seo/StructuredData";
import { AboutDayCare } from "@/components/day-care/about/AboutDayCare";
import { DayCareHero } from "@/components/day-care/hero/DayCareHero";
import { DayCareRoutine } from "@/components/day-care/routine/DayCareRoutine";
import { ProgramFAQ } from "@/components/programs/ProgramFAQ";
import { RelatedBlogs } from "@/components/programs/RelatedBlogs";
import { dayCareBlogs } from "@/data/day-care/blogs";
import { dayCareFaq } from "@/data/day-care/faq";
import { dayCareSeo } from "@/data/day-care/seo";

export const metadata: Metadata = {
  ...pageMetadata(dayCareSeo.title, dayCareSeo.description, "/day-care"),
  title: { absolute: dayCareSeo.title },
};

export default function DayCarePage() {
  return (
    <>
      <StructuredData
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Day Care", path: "/day-care" },
        ])}
      />
      <StructuredData data={faqJsonLd(dayCareFaq.items)} />
      <DayCareHero />
      <AboutDayCare />
      <DayCareRoutine />
      <ProgramFAQ data={dayCareFaq} />
      <RelatedBlogs data={dayCareBlogs} />
    </>
  );
}
