import { ProgramCurriculum } from "@/components/programs/ProgramCurriculum";
import { ProgramFAQ } from "@/components/programs/ProgramFAQ";
import { ProgramHero } from "@/components/programs/ProgramHero";
import { ProgramOverview } from "@/components/programs/ProgramOverview";
import { RelatedBlogs } from "@/components/programs/RelatedBlogs";
import { siteConfig } from "@/config/site";
import type { ProgramData } from "@/types/program";

function getBreadcrumbJsonLd(data: ProgramData) {
  const origin = siteConfig.url;
  if (!origin) return null;

  const itemListElement = data.breadcrumbs.map((crumb, index) => {
    const path = crumb.href ?? `/programs/${data.slug}`;
    return {
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: new URL(path, origin).toString(),
    };
  });

  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  }).replace(/</g, "\\u003c");
}

export function ProgramContentPage({ data }: { data: ProgramData }) {
  const breadcrumbJsonLd = getBreadcrumbJsonLd(data);

  return (
    <>
      {breadcrumbJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
        />
      ) : null}
      <ProgramHero data={data} />
      <ProgramOverview data={data} />
      <ProgramCurriculum data={data} />
      <ProgramFAQ data={data} />
      <RelatedBlogs data={data} />
    </>
  );
}
