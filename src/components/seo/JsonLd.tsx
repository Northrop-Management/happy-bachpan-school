import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { StructuredData } from "@/components/seo/StructuredData";

export function JsonLd() {
  return (
    <>
      <StructuredData data={organizationJsonLd()} />
      <StructuredData data={websiteJsonLd()} />
    </>
  );
}
