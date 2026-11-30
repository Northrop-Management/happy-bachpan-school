import type { Metadata } from "next";
import { contactIntro } from "@/data/home/contact";
import { school } from "@/data/school";
import { seo } from "@/data/seo";
import { pageMetadata } from "@/lib/seo";
import { sectionSpacing } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/shared/Container";
import { EnquiryForm } from "@/components/contact/EnquiryForm";

export const metadata: Metadata = pageMetadata(seo.contact.title, seo.contact.description, "/contact");

export default function ContactPage() {
  return (
    <>
      <PageHeader title={contactIntro.title} description={contactIntro.description} />
      <section className={sectionSpacing}>
        <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[1.75rem] bg-white p-6 shadow-soft ring-1 ring-mint">
            <h2 className="font-heading text-2xl font-semibold text-navy">School contact</h2>
            <p className="mt-3">
              <a className="font-semibold text-primary" href={`tel:${school.phoneTel}`}>
                {school.phoneDisplay}
              </a>
            </p>
            <p className="mt-3 text-sm leading-6">{school.address.line}</p>
            <a className="mt-4 inline-flex text-sm font-semibold text-primary" href={school.mapsUrl} target="_blank" rel="noreferrer">
              Open in Google Maps
            </a>
          </div>
          <EnquiryForm />
        </Container>
      </section>
    </>
  );
}
