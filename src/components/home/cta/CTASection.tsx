import { ctaContent } from "@/data/home/cta";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/Button";
import { AdmissionEnquiryButton } from "@/components/contact/AdmissionEnquiryButton";

export function CTASection() {
  return (
    <section aria-labelledby="cta-heading" className="pb-14 tablet:pb-20">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-sun px-6 py-10 text-center sm:px-12 sm:py-14">
          <Spark className="absolute top-6 left-6 hidden text-white sm:block" />
          <Spark className="absolute right-8 bottom-6 hidden text-primary sm:block" />
          <h2 id="cta-heading" className="font-heading text-[2rem] leading-tight font-semibold text-navy tablet:text-[2.75rem]">
            {ctaContent.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-navy/80 tablet:text-lg">{ctaContent.description}</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:justify-center">
            <AdmissionEnquiryButton className="w-full min-w-0 cursor-pointer px-2 sm:w-auto sm:px-6" variant="deep">
              {ctaContent.primaryCta.label}
            </AdmissionEnquiryButton>
            <Button className="w-full min-w-0 cursor-pointer px-2 sm:w-auto sm:px-6" href={ctaContent.secondaryCta.href} variant="light">
              {ctaContent.secondaryCta.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Spark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-8 fill-current ${className ?? ""}`} aria-hidden>
      <path d="M12 0l1.8 8.2L22 12l-8.2 1.8L12 22l-1.8-8.2L2 12l8.2-1.8z" />
    </svg>
  );
}
