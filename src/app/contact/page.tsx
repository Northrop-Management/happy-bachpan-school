import type { Metadata } from "next";
import { seo } from "@/data/seo";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/seo/StructuredData";
import { ContactPageContent } from "@/components/contact/ContactPageContent";

export const metadata: Metadata = pageMetadata(seo.contact.title, seo.contact.description, "/contact");

export default function ContactPage() {
  return (
    <>
      <StructuredData
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
      <ContactPageContent />
    </>
  );
}
