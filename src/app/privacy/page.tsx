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
        description="A plain account of what this website does with information today."
      />
      <section className="py-12 md:py-16">
        <Container className="max-w-3xl space-y-4 text-base leading-7">
          <p>
            {school.name} publishes its name, address, and phone number so families can get in touch. This page will be
            updated if the school adds analytics, cookies, or an online inbox.
          </p>
          <p>
            The admission form checks your name, phone number, child&apos;s age, and program in your browser. It does not
            store those details and does not email them to the school. Call {school.phoneDisplay} to make an enquiry.
          </p>
          <p>The site does not ask for photographs of children, and it does not publish parent reviews unless the school supplies a verified quote.</p>
        </Container>
      </section>
    </>
  );
}
