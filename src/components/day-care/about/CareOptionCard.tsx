"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { DayCareCareIcon, DayCareCareOption } from "@/types/day-care";
import { cn } from "@/lib/utils";
import { viewportOnce } from "@/lib/animations";

const icons = {
  "calendar-days": CalendarDays,
  clock: Clock,
} satisfies Record<DayCareCareIcon, LucideIcon>;

const themes = {
  green: "border-primary/10 bg-mint hover:border-primary/30",
  yellow: "border-sun/30 bg-butter hover:border-sun/70",
} as const;

export function CareOptionCard({
  option,
  href,
  index,
}: {
  option: DayCareCareOption;
  href: string;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const Icon = icons[option.icon];

  return (
    <motion.article
      className={cn(
        "group flex h-full flex-col rounded-[24px] border p-6 transition-colors duration-[250ms] sm:p-8",
        themes[option.theme],
      )}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.08 }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
    >
      <div className="flex items-center gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white text-primary">
          <Icon className="size-5 transition-transform duration-[250ms] group-hover:scale-105" aria-hidden="true" />
        </span>
        <h4 className="font-heading text-2xl font-semibold text-deep">{option.title}</h4>
      </div>
      <p className="mt-4 text-base leading-7 text-body">{option.description}</p>
      <Link
        href={href}
        className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        {option.buttonLabel}
        <ArrowRight
          className="size-4 transition-transform duration-[250ms] group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </motion.article>
  );
}
