import type { Metadata } from "next";
import { aboutContent } from "@/data/home/about";
import { seo } from "@/data/seo";
import { pageMetadata } from "@/lib/seo";
import { sectionSpacing } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/shared/Container";
import { AboutCollage } from "@/components/home/about/AboutImageCollage";
import { AboutContent } from "@/components/home/about/AboutContent";

export const metadata: Metadata = pageMetadata(seo.about.title, seo.about.description, "/about");

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow={aboutContent.badge} title={aboutContent.title} description={aboutContent.summary} />
      <section className={sectionSpacing}>
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <AboutCollage />
          <AboutContent extended showHeading={false} />
        </Container>
      </section>
    </>
  );
}
