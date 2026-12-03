import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { CareOptionCard } from "@/components/day-care/about/CareOptionCard";
import { dayCareOptions } from "@/data/day-care/care-options";

export function FlexibleCareOptions() {
  return (
    <div aria-labelledby="flexible-care-heading">
      <AnimatedSection className="mx-auto max-w-3xl text-center">
        <h3
          id="flexible-care-heading"
          className="font-heading text-2xl font-semibold text-deep sm:text-[1.75rem] lg:text-[2rem]"
        >
          {dayCareOptions.heading}
        </h3>
      </AnimatedSection>
      <div className="mt-6 grid items-stretch gap-5 md:grid-cols-2 lg:gap-6">
        {dayCareOptions.items.map((option, index) => {
          const enquiryParams = new URLSearchParams({
            program: dayCareOptions.enquiryProgram,
            careType: option.enquiryType,
          });

          return (
            <CareOptionCard
              key={option.id}
              option={option}
              href={`/contact?${enquiryParams.toString()}`}
              index={index}
            />
          );
        })}
      </div>
    </div>
  );
}
