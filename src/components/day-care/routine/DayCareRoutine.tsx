import { Container } from "@/components/shared/Container";
import { MobileRoadmap } from "@/components/day-care/routine/MobileRoadmap";
import { Roadmap } from "@/components/day-care/routine/Roadmap";
import { RoutineHeading } from "@/components/day-care/routine/RoutineHeading";
import { dayCareRoutine } from "@/data/day-care/routine";

export function DayCareRoutine() {
  return (
    <section
      className="overflow-hidden bg-cream py-12 sm:py-16 lg:py-[88px]"
      aria-labelledby="day-care-routine-heading"
    >
      <Container>
        <RoutineHeading {...dayCareRoutine} />
        <div className="mt-8 sm:mt-10 lg:mt-12">
          <Roadmap activities={dayCareRoutine.activities} />
          <MobileRoadmap activities={dayCareRoutine.activities} />
          <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-5 text-body sm:mt-6 sm:text-sm">
            {dayCareRoutine.note}
          </p>
        </div>
      </Container>
    </section>
  );
}
