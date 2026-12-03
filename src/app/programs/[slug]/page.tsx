import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProgram, programs } from "@/data/programs";
import { getProgramPageData } from "@/data/programs/index";
import { pageMetadata } from "@/lib/seo";
import { sectionSpacing } from "@/lib/utils";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/shared/Container";
import { AdmissionEnquiryButton } from "@/components/contact/AdmissionEnquiryButton";
import { PhotoSlot } from "@/components/shared/PhotoSlot";
import { ProgramContentPage } from "@/components/programs/ProgramContentPage";

export function generateStaticParams() {
  return programs.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) return {};
  const programPageData = getProgramPageData(program.slug);
  if (programPageData) {
    return {
      ...pageMetadata(
        programPageData.seo.title,
        programPageData.seo.description,
        `/programs/${program.slug}`,
      ),
      title: { absolute: programPageData.seo.title },
    };
  }
  return pageMetadata(program.name, program.description, `/programs/${program.slug}`);
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();

  const programPageData = getProgramPageData(program.slug);
  if (programPageData) return <ProgramContentPage data={programPageData} />;

  return (
    <>
      <PageHeader eyebrow={program.ageLabel} title={program.name} description={program.description} />
      <section className={sectionSpacing}>
        <Container className="grid items-center gap-8 lg:grid-cols-2">
          <PhotoSlot
            src={program.image}
            alt={program.imageAlt}
            className="aspect-[4/3] w-full rounded-[1.75rem]"
            sizes="(min-width: 1024px) 560px, 100vw"
          />
          <div>
            <p className="text-base leading-7">{program.summary}</p>
            <ul className="mt-4 space-y-2 font-semibold text-navy">
              {program.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-6">
              This page introduces the program. Class timings and fees are confirmed by the school during enquiry.
            </p>
            <AdmissionEnquiryButton className="mt-6" showArrow>
              Enquire for Admission
            </AdmissionEnquiryButton>
          </div>
        </Container>
      </section>
    </>
  );
}
