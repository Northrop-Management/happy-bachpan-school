import { heroContent } from "@/data/home/hero";
import { Button } from "@/components/ui/Button";
import { AdmissionEnquiryButton } from "@/components/contact/AdmissionEnquiryButton";

export function HeroActions() {
  return (
    <div className="mt-2 flex flex-col items-center gap-2.5 md:mt-6 md:flex-row md:justify-start">
      <AdmissionEnquiryButton className="w-full max-w-[15.75rem] md:w-auto" compact showArrow>
        {heroContent.primaryCta.label}
      </AdmissionEnquiryButton>
      <Button className="w-full max-w-[15.75rem] md:w-auto" compact href={heroContent.secondaryCta.href} variant="secondary">
        {heroContent.secondaryCta.label}
      </Button>
    </div>
  );
}
