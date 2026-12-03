import { siteConfig } from "@/config/site";
import { school } from "@/data/school";
import { tuitionPrograms } from "@/data/tuition/programs";
import { tuitionSeo } from "@/data/tuition/seo";

export function TuitionStructuredData() {
  const pageUrl = siteConfig.url
    ? new URL(tuitionSeo.canonicalPath, siteConfig.url).toString()
    : undefined;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Tuition programs at ${school.name}`,
    url: pageUrl,
    itemListElement: tuitionPrograms.items.map((program, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: program.title,
        provider: {
          "@type": "Preschool",
          name: school.name,
        },
        areaServed: `${school.address.locality}, ${school.address.city}`,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
