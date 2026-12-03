"use client";

import { motion, useReducedMotion } from "motion/react";
import { tuitionHero } from "@/data/tuition/hero";
import { TuitionImageSlot } from "@/components/tuition/TuitionImageSlot";

export function TuitionHeroImage() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.65, ease: "easeOut" }}
    >
      <TuitionImageSlot
        image={tuitionHero.image}
        placeholderLabel="Tuition hero photograph placeholder"
        className="h-[220px] w-full sm:h-[280px] md:h-[360px] lg:h-[420px]"
        sizes="100vw"
        priority
      />
    </motion.div>
  );
}
