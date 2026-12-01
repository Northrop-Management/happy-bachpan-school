import type { Metadata } from "next";
import { seo } from "@/data/seo";
import { pageMetadata } from "@/lib/seo";
import { ContactPageContent } from "@/components/contact/ContactPageContent";

export const metadata: Metadata = pageMetadata(seo.contact.title, seo.contact.description, "/contact");

export default function ContactPage() {
  return <ContactPageContent />;
}
