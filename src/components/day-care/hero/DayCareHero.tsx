"use client";

import { motion, useReducedMotion } from "motion/react";
import { dayCareHero } from "@/data/day-care/hero";
import { DayCareImageFrame } from "@/components/day-care/DayCareImageFrame";
import { DayCareHeroContent } from "@/components/day-care/hero/DayCareHeroContent";

export function DayCareHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="day-care-hero-heading">
      <div className="bg-cream">
        <DayCareHeroContent />
      </div>
      <motion.div
        className="w-full"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <DayCareImageFrame
          image={dayCareHero.image}
          placeholderLabel="Day care hero photograph placeholder"
          className="h-[220px] w-full sm:h-[300px] md:h-[380px] lg:h-[420px]"
          sizes="100vw"
          preload
        />
      </motion.div>
    </section>
  );
}
