import { TuitionHeroContent } from "@/components/tuition/hero/TuitionHeroContent";
import { TuitionHeroImage } from "@/components/tuition/hero/TuitionHeroImage";

export function TuitionHero() {
  return (
    <section aria-labelledby="tuition-hero-heading">
      <div className="bg-cream">
        <TuitionHeroContent />
      </div>
      <TuitionHeroImage />
    </section>
  );
}
