import { ProgramCurriculum } from "@/components/programs/ProgramCurriculum";
import { ProgramFAQ } from "@/components/programs/ProgramFAQ";
import { ProgramHero } from "@/components/programs/ProgramHero";
import { ProgramOverview } from "@/components/programs/ProgramOverview";
import { RelatedBlogs } from "@/components/programs/RelatedBlogs";
import { StructuredData } from "@/components/seo/StructuredData";
import { breadcrumbJsonLd, faqJsonLd, programJsonLd } from "@/lib/seo";
import type { ProgramData } from "@/types/program";

export function ProgramContentPage({ data }: { data: ProgramData }) {
  const breadcrumbs = data.breadcrumbs.map((crumb) => ({
    name: crumb.label,
    path: crumb.href ?? `/programs/${data.slug}`,
  }));

  return (
    <>
      <StructuredData data={breadcrumbJsonLd(breadcrumbs)} />
      <StructuredData data={programJsonLd(data)} />
      <StructuredData data={faqJsonLd(data.faqs.items)} />
      <ProgramHero data={data} />
      <ProgramOverview data={data} />
      <ProgramCurriculum data={data} />
      <ProgramFAQ data={data} />
      <RelatedBlogs data={data} />
    </>
  );
}
