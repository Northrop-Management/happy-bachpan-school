import Image from "next/image";
import type { DayCareRoutineActivity } from "@/types/day-care";

export function ActivityIllustration({
  activity,
}: {
  activity: DayCareRoutineActivity;
}) {
  const theme =
    activity.theme === "green"
      ? "bg-mint ring-primary/10 group-hover:ring-primary/45 group-focus-within:ring-primary/45"
      : "bg-butter ring-sun/30 group-hover:ring-sun group-focus-within:ring-sun";

  return (
    <span
      className={`relative mx-auto grid size-[78px] place-items-center overflow-hidden rounded-full border-[3px] border-white ring-1 shadow-soft transition-all duration-[250ms] group-hover:scale-[1.08] group-focus-within:scale-[1.08] group-hover:ring-2 group-focus-within:ring-2 group-hover:shadow-card motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-within:scale-100 sm:size-[88px] lg:size-[92px] xl:size-[104px] ${theme}`}
      role={activity.image.src ? undefined : "img"}
      aria-label={
        activity.image.src
          ? undefined
          : `Illustration placeholder: ${activity.image.alt}`
      }
    >
      {activity.image.src ? (
        <Image
          src={activity.image.src}
          alt={activity.image.alt}
          fill
          sizes="(min-width: 1280px) 104px, (min-width: 1024px) 92px, 88px"
          className="object-contain p-2"
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex flex-col items-center gap-1 text-[10px] font-semibold leading-tight text-deep/70 sm:text-[11px]"
        >
          <span className="size-5 rounded-full border-2 border-primary/25 bg-white/70" />
          <span className="text-center">Illustration<br />coming soon</span>
        </span>
      )}
    </span>
  );
}
