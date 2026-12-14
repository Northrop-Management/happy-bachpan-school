import type { Metadata } from "next";
import { ProgramFAQ } from "@/components/programs/ProgramFAQ";
import { RelatedBlogs } from "@/components/programs/RelatedBlogs";
import { StructuredData } from "@/components/seo/StructuredData";
import { TuitionStructuredData } from "@/components/tuition/TuitionStructuredData";
import { AboutTuition } from "@/components/tuition/about/AboutTuition";
import { TuitionHero } from "@/components/tuition/hero/TuitionHero";
import { TuitionPrograms } from "@/components/tuition/programs/TuitionPrograms";
import { tuitionBlogs } from "@/data/tuition/blogs";
import { tuitionFaq } from "@/data/tuition/faq";
import { tuitionSeo } from "@/data/tuition/seo";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata(tuitionSeo.title, tuitionSeo.description, tuitionSeo.canonicalPath),
  title: { absolute: tuitionSeo.title },
};

export default function TuitionPage() {
  return (
    <>
      <TuitionStructuredData />
      <StructuredData
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tuition Classes", path: "/tuition" },
        ])}
      />
      <StructuredData data={faqJsonLd(tuitionFaq.items)} />
      <TuitionHero />
      <AboutTuition />
      <TuitionPrograms />
      <ProgramFAQ data={tuitionFaq} />
      <RelatedBlogs data={tuitionBlogs} />
    </>
  );
}
