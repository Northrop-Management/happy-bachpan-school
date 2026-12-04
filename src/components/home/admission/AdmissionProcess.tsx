import { admissionContent, admissionSteps } from "@/data/home/admission";
import { sectionSpacing } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AdmissionEnquiryButton } from "@/components/contact/AdmissionEnquiryButton";
import { AdmissionStep } from "@/components/home/admission/AdmissionStep";

export function AdmissionProcess() {
  return (
    <section id="admission" className={`bg-white ${sectionSpacing}`} aria-labelledby="admission-heading">
      <Container>
        <SectionHeading
          id="admission-heading"
          align="center"
          eyebrow={admissionContent.badge}
          title={admissionContent.title}
          description={admissionContent.description}
        />
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm font-semibold text-primary">{admissionContent.note}</p>
        <ol className="mt-8 flex flex-col gap-4 tablet:flex-row">
          {admissionSteps.map((step, index) => (
            <AdmissionStep key={step.id} step={step} index={index} />
          ))}
        </ol>
        <div className="mt-8 text-center">
          <AdmissionEnquiryButton showArrow>
            {admissionContent.cta.label}
          </AdmissionEnquiryButton>
        </div>
      </Container>
    </section>
  );
}
