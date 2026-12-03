"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ActivityDescription } from "@/components/day-care/routine/ActivityDescription";
import { ActivityIllustration } from "@/components/day-care/routine/ActivityIllustration";
import { viewportOnce } from "@/lib/animations";
import type { DayCareRoutineActivity } from "@/types/day-care";

export function RoutineActivity({
  activity,
  delay,
  align = "center",
  placement = "below",
  className = "",
}: {
  activity: DayCareRoutineActivity;
  delay: number;
  align?: "left" | "center" | "right";
  placement?: "above" | "below";
  className?: string;
}) {
  const [descriptionOpen, setDescriptionOpen] = useState(false);
  const descriptionId = useId();
  const reduceMotion = useReducedMotion();
  const titleTheme =
    activity.theme === "green"
      ? "bg-mint text-deep"
      : "bg-butter text-deep";

  return (
    <motion.div
      className={`group relative mx-auto w-full max-w-44 ${className}`}
      initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.85 }}
      whileInView={
        reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
      }
      viewport={viewportOnce}
      transition={{ duration: 0.42, delay, ease: "easeOut" }}
    >
      <div className="relative lg:translate-y-6 xl:translate-y-7">
        <span className="absolute -top-1 left-1/2 z-20 flex size-7 -translate-x-[34px] items-center justify-center rounded-full border-2 border-white bg-primary text-[11px] font-bold text-white shadow-soft">
          {String(activity.step).padStart(2, "0")}
        </span>
        <ActivityDescription
          id={descriptionId}
          description={activity.description}
          isOpen={descriptionOpen}
          align={align}
          placement={placement}
        />
        <button
          type="button"
          aria-expanded={descriptionOpen}
          aria-controls={descriptionId}
          aria-describedby={`${descriptionId}-accessible`}
          className="flex w-full flex-col items-center rounded-2xl px-1 py-1 text-center outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setDescriptionOpen(true);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") setDescriptionOpen(false);
          }}
          onPointerDown={(event) => {
            if (event.pointerType === "touch") {
              setDescriptionOpen((isOpen) => !isOpen);
            }
          }}
          onFocus={() => setDescriptionOpen(true)}
          onBlur={() => setDescriptionOpen(false)}
        >
          <ActivityIllustration activity={activity} />
          <span
            className={`mt-2 inline-flex min-h-8 max-w-full items-center justify-center gap-1 rounded-full px-2.5 py-1 font-heading text-xs leading-tight font-semibold shadow-sm transition-colors duration-300 sm:text-sm lg:text-sm xl:text-base ${titleTheme}`}
          >
            <span>{activity.title}</span>
            <Plus
              className="size-3.5 shrink-0 transition-transform duration-200 group-hover:rotate-45 group-focus-within:rotate-45 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </span>
        </button>
      </div>
    </motion.div>
  );
}
