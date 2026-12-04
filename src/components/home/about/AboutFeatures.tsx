"use client";

import { Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { aboutContent } from "@/data/home/about";
import { revealTransition, viewportOnce } from "@/lib/animations";

export function AboutFeatures() {
  const reduce = useReducedMotion();

  return (
    <ul className="mt-5 space-y-3">
      {aboutContent.points.map((point, index) => (
        <motion.li
          key={point}
          className="flex items-center gap-3 text-[15px] font-semibold text-navy tablet:text-base"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ ...revealTransition, delay: 0.82 + index * 0.1 }}
        >
          <motion.span
            className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-mint text-primary"
            initial={reduce ? false : { opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 0.45, delay: 0.82 + index * 0.1 }}
          >
            <Check className="size-4" strokeWidth={3} aria-hidden />
          </motion.span>
          {point}
        </motion.li>
      ))}
    </ul>
  );
}
