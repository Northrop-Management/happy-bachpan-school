import { heroContent } from "@/data/home/hero";
import { Button } from "@/components/ui/Button";

export function HeroActions() {
  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
      <Button href={heroContent.primaryCta.href} showArrow>
        {heroContent.primaryCta.label}
      </Button>
      <Button href={heroContent.secondaryCta.href} variant="secondary">
        {heroContent.secondaryCta.label}
      </Button>
    </div>
  );
}
