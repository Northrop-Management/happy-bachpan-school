"use client";

import {
  BookOpen,
  Brain,
  Pencil,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { tuitionAbout } from "@/data/tuition/about";
import type { TuitionHighlightIcon } from "@/types/tuition";

const icons: Record<TuitionHighlightIcon, LucideIcon> = {
  "book-open": BookOpen,
  "user-round": UserRound,
  pencil: Pencil,
  brain: Brain,
};

export function LearningHighlights() {
  const reduceMotion = useReducedMotion();

  return (
    <div>
      <ul className="mt-6 grid grid-cols-1 gap-x-5 gap-y-4 min-[375px]:grid-cols-2">
        {tuitionAbout.highlights.map((highlight, index) => {
          const Icon = icons[highlight.icon];

          return (
            <motion.li
              key={highlight.id}
              className="flex items-start gap-3"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                duration: reduceMotion ? 0 : 0.45,
                delay: reduceMotion ? 0 : index * 0.08,
              }}
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-mint text-primary transition-transform duration-200 hover:scale-105 motion-reduce:transition-none">
                <Icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span>
                <span className="block font-heading text-base font-semibold text-navy">
                  {highlight.title}
                </span>
                <span className="mt-1 block text-sm leading-6 text-body">
                  {highlight.description}
                </span>
              </span>
            </motion.li>
          );
        })}
      </ul>
      <p className="mt-5 rounded-xl border border-primary/10 bg-mint/60 px-4 py-3 text-xs leading-5 text-body">
        {tuitionAbout.note}
      </p>
    </div>
  );
}
