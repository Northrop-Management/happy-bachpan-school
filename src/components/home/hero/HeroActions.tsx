import { heroContent } from "@/data/home/hero";
import { Button } from "@/components/ui/Button";
import { AdmissionEnquiryButton } from "@/components/contact/AdmissionEnquiryButton";

export function HeroActions() {
  return (
    <div className="mt-2 flex flex-col items-center gap-2.5 tablet:mt-6 tablet:flex-row tablet:justify-start">
      <AdmissionEnquiryButton className="w-full max-w-[15.75rem] tablet:w-auto" compact showArrow>
        {heroContent.primaryCta.label}
      </AdmissionEnquiryButton>
      <Button className="w-full max-w-[15.75rem] tablet:w-auto" compact href={heroContent.secondaryCta.href} variant="secondary">
        {heroContent.secondaryCta.label}
      </Button>
    </div>
  );
}
