"use client";

import { motion, useReducedMotion } from "motion/react";
import { dayCareAbout } from "@/data/day-care/about";
import { DayCareImageFrame } from "@/components/day-care/DayCareImageFrame";
import { revealTransition, viewportOnce } from "@/lib/animations";

export function DayCareAboutImage() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="group relative h-[300px] sm:h-[360px] md:h-[400px] lg:h-[440px]"
      initial={reduceMotion ? false : { opacity: 0, x: -18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
      viewport={viewportOnce}
      transition={revealTransition}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-tl-[30px] border-t-4 border-l-4 border-sun"
      />
      <div className="absolute top-4 right-0 bottom-0 left-4">
        <DayCareImageFrame
          image={dayCareAbout.image}
          placeholderLabel="Day care introduction photograph placeholder"
          className="h-full w-full rounded-[24px]"
          imageClassName="motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-[1.03]"
          sizes="(min-width: 768px) 45vw, 100vw"
        />
      </div>
    </motion.div>
  );
}
