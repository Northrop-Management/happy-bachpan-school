import type { DayCareRoutineContent } from "@/types/day-care";

export function RoutineHeading({
  badge,
  heading,
  highlightedHeading,
  description,
}: Pick<
  DayCareRoutineContent,
  "badge" | "heading" | "highlightedHeading" | "description"
>) {
  const highlightIndex = heading.indexOf(highlightedHeading);
  const beforeHighlight =
    highlightIndex < 0 ? heading : heading.slice(0, highlightIndex);
  const afterHighlight =
    highlightIndex < 0
      ? ""
      : heading.slice(highlightIndex + highlightedHeading.length);

  return (
    <div className="relative mx-auto max-w-2xl text-center">
      <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-primary sm:text-sm">
        <span className="size-2 rounded-full bg-sun" aria-hidden="true" />
        {badge}
        <span className="size-2 rounded-full bg-sun" aria-hidden="true" />
      </span>
      <h2
        id="day-care-routine-heading"
        className="mt-3 font-heading text-3xl leading-tight font-semibold text-deep sm:text-4xl lg:text-[44px]"
      >
        {beforeHighlight}
        {highlightIndex >= 0 ? (
          <span className="text-primary">{highlightedHeading}</span>
        ) : null}
        {afterHighlight}
      </h2>
      <span
        className="mx-auto mt-4 block h-1 w-14 rounded-full bg-sun"
        aria-hidden="true"
      />
      <p className="mt-4 text-base leading-7 text-body sm:text-lg">
        {description}
      </p>
    </div>
  );
}
