"use client";

import { motion, useReducedMotion } from "motion/react";
import { tuitionHero } from "@/data/tuition/hero";

export function TuitionHeroContent() {
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : 0.58;

  return (
    <div className="mx-auto max-w-3xl px-4 py-7 text-center sm:py-8">
      <motion.p
        className="text-xs font-bold tracking-[0.14em] text-primary uppercase sm:text-sm"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration }}
      >
        {tuitionHero.badge}
      </motion.p>
      <motion.h1
        id="tuition-hero-heading"
        className="mt-2 font-heading text-[2.125rem] leading-tight font-semibold text-navy sm:text-5xl lg:text-[4rem]"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay: reduceMotion ? 0 : 0.06 }}
      >
        <span>{tuitionHero.heading}</span>{" "}
        <motion.span
          className="text-primary"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: reduceMotion ? 0 : 0.14 }}
        >
          {tuitionHero.highlightedHeading}
        </motion.span>
      </motion.h1>
      <motion.span
        aria-hidden="true"
        className="mx-auto mt-3 block h-1 rounded-full bg-sun"
        initial={reduceMotion ? false : { width: 0 }}
        animate={{ width: 80 }}
        transition={{ duration: reduceMotion ? 0 : 0.58, delay: reduceMotion ? 0 : 0.2 }}
      />
      <motion.p
        className="mx-auto mt-3 max-w-2xl text-base leading-7 text-body sm:text-lg sm:leading-8"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay: reduceMotion ? 0 : 0.24 }}
      >
        {tuitionHero.description}
      </motion.p>
    </div>
  );
}
