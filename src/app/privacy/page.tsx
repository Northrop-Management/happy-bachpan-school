import type { Metadata } from "next";
import { school } from "@/data/school";
import { seo } from "@/data/seo";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = pageMetadata(seo.privacy.title, seo.privacy.description, "/privacy");

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        description="How Happy Bachpan School handles your enquiry details on this website."
      />
      <section className="py-12 md:py-16">
        <Container className="max-w-3xl space-y-4 text-base leading-7">
          <p>
            {school.name} publishes its name, address, email, and phone number so families in Palam and New Delhi can get
            in touch easily.
          </p>
          <p>
            When you submit the admission or contact enquiry form, we collect your name, email address, mobile number,
            child&apos;s age, selected program, and optional message solely to send you an email confirmation and notify the
            school&apos;s admissions team so we can respond to your request.
          </p>
          <p>
            We do not sell or share your contact details with third parties for marketing. You can also reach us directly
            by calling{" "}
            <a className="font-semibold text-primary underline-offset-4 hover:underline" href={`tel:${school.phoneTel}`}>
              {school.phoneDisplay}
            </a>
            .
          </p>
          <p>
            The site does not ask for photographs of children through public forms, and only publishes approved school
            gallery photos and verified quotes.
          </p>
        </Container>
      </section>
    </>
  );
}
