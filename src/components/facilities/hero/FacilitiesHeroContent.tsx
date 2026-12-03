"use client";

import { Leaf } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { facilitiesHero } from "@/data/facilities/hero";

export function FacilitiesHeroContent() {
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : 0.58;

  return (
    <div className="mx-auto max-w-5xl text-center">
      <motion.p
        className="mx-auto inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-deep uppercase shadow-sm sm:text-sm"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration }}
      >
        <Leaf className="size-4 text-primary" strokeWidth={2} aria-hidden="true" />
        {facilitiesHero.badge}
      </motion.p>
      <motion.h1
        id="facilities-hero-heading"
        className="mt-4 font-heading text-[2rem] leading-[1.13] font-semibold text-deep sm:mt-5 sm:text-5xl lg:text-[3.5rem]"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay: reduceMotion ? 0 : 0.06 }}
      >
        <span className="block">{facilitiesHero.heading}</span>
        <motion.span
          className="block text-primary"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: reduceMotion ? 0 : 0.14 }}
        >
          {facilitiesHero.highlightedHeading}
        </motion.span>
      </motion.h1>
      <motion.p
        className="mx-auto mt-3 max-w-2xl text-base leading-7 text-body sm:mt-4 sm:text-lg sm:leading-8"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay: reduceMotion ? 0 : 0.24 }}
      >
        {facilitiesHero.description}
      </motion.p>
    </div>
  );
}
