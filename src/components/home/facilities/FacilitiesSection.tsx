import { facilities, facilityPhotoSlots } from "@/data/facilities";
import { sectionSpacing } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { FacilityCard } from "@/components/home/facilities/FacilityCard";
import { House } from "lucide-react";

export function FacilitiesSection() {
  return (
    <section
      id="facilities"
      className={`relative isolate overflow-hidden bg-cream ${sectionSpacing}`}
      aria-labelledby="facilities-heading"
    >
      <div className="pointer-events-none absolute -top-24 -left-20 -z-10 size-64 rounded-full bg-blush/50 blur-3xl" aria-hidden />
      <Container className="relative">
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-butter px-5 py-2 text-sm font-bold tracking-wide text-deep">
            <House className="size-4 fill-current" aria-hidden />
            <span>OUR FACILITIES</span>
          </div>
          <h2
            id="facilities-heading"
            className="mt-4 font-heading text-[2rem] leading-tight font-semibold text-navy sm:text-4xl lg:text-[2.75rem]"
          >
            Spaces made for <span className="text-primary">Little Learners</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-body tablet:text-lg">
            Comfortable classrooms and thoughtful spaces where children can learn, play, and grow.
          </p>
        </div>

        <ul className="facilities-grid relative z-10 mt-9 grid gap-5 sm:grid-cols-2 tablet:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {facilities.map((facility, index) => (
            <li
              key={facility.id}
              className={`relative ${
                index === 3
                  ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.625rem)] tablet:col-span-1 tablet:mx-0 tablet:w-auto lg:col-span-2 lg:col-start-2"
                  : index === 4
                    ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.625rem)] tablet:col-span-1 tablet:mx-0 tablet:w-auto lg:col-span-2 lg:col-start-4"
                    : "lg:col-span-2"
              }`}
            >
              <FacilityCard
                facility={facility}
                index={index}
                photo={index === 0 ? facilityPhotoSlots[0] : index === 2 ? facilityPhotoSlots[1] : undefined}
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
