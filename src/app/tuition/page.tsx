import type { Metadata } from "next";
import { ProgramFAQ } from "@/components/programs/ProgramFAQ";
import { RelatedBlogs } from "@/components/programs/RelatedBlogs";
import { TuitionStructuredData } from "@/components/tuition/TuitionStructuredData";
import { AboutTuition } from "@/components/tuition/about/AboutTuition";
import { TuitionHero } from "@/components/tuition/hero/TuitionHero";
import { TuitionPrograms } from "@/components/tuition/programs/TuitionPrograms";
import { tuitionBlogs } from "@/data/tuition/blogs";
import { tuitionFaq } from "@/data/tuition/faq";
import { tuitionSeo } from "@/data/tuition/seo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata(tuitionSeo.title, tuitionSeo.description, tuitionSeo.canonicalPath),
  title: { absolute: tuitionSeo.title },
};

export default function TuitionPage() {
  return (
    <>
      <TuitionStructuredData />
      <TuitionHero />
      <AboutTuition />
      <TuitionPrograms />
      <ProgramFAQ data={tuitionFaq} />
      <RelatedBlogs data={tuitionBlogs} />
    </>
  );
}
