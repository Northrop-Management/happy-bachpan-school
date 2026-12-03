import { FacilitiesHeroContent } from "@/components/facilities/hero/FacilitiesHeroContent";
import { FacilitiesHeroImage } from "@/components/facilities/hero/FacilitiesHeroImage";

export function FacilitiesHero() {
  return (
    <section
      aria-labelledby="facilities-hero-heading"
      className="relative isolate overflow-hidden bg-mint"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[9%] top-12 hidden size-3 rounded-full bg-sun sm:block"
      />
      <div className="relative mx-auto max-w-[1320px] px-4 pt-7 pb-8 sm:px-6 sm:pt-9 sm:pb-10 lg:px-8 lg:pt-11 lg:pb-12">
        <FacilitiesHeroContent />
        <FacilitiesHeroImage />
      </div>
    </section>
  );
}
