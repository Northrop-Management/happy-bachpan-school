import { DayCareAboutContent } from "@/components/day-care/about/DayCareAboutContent";
import { DayCareAboutImage } from "@/components/day-care/about/DayCareAboutImage";
import { FlexibleCareOptions } from "@/components/day-care/about/FlexibleCareOptions";
import { Container } from "@/components/shared/Container";
import { sectionSpacing } from "@/lib/utils";

export function AboutDayCare() {
  return (
    <section
      className={`bg-white ${sectionSpacing}`}
      aria-labelledby="day-care-about-heading"
    >
      <Container>
        <div className="grid items-center gap-8 md:grid-cols-[45fr_55fr] md:gap-8 lg:gap-14">
          <DayCareAboutImage />
          <DayCareAboutContent />
        </div>
        <div className="mt-10 border-t border-mint pt-8 md:mt-12 md:pt-10">
          <FlexibleCareOptions />
        </div>
      </Container>
    </section>
  );
}
