"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { dayCareHero } from "@/data/day-care/hero";

const sequence: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: "easeOut" },
  },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const underlineReveal: Variants = {
  hidden: { width: 0 },
  visible: {
    width: 80,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function DayCareHeroContent() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="mx-auto max-w-3xl px-4 py-7 text-center sm:py-8"
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      variants={sequence}
    >
      <motion.p
        className="text-xs font-bold tracking-[0.14em] text-primary uppercase sm:text-sm"
        variants={fadeIn}
      >
        {dayCareHero.badge}
      </motion.p>
      <motion.h1
        id="day-care-hero-heading"
        className="mt-2 font-heading text-[2.125rem] leading-tight font-semibold text-deep sm:text-5xl lg:text-[4rem]"
        variants={fadeUp}
      >
        {dayCareHero.heading}
      </motion.h1>
      <motion.span
        aria-hidden="true"
        className="mx-auto mt-3 block h-1 rounded-full bg-sun"
        variants={underlineReveal}
      />
      <motion.p
        className="mx-auto mt-3 max-w-3xl text-base leading-7 text-body sm:text-lg sm:leading-8"
        variants={fadeUp}
      >
        {dayCareHero.description}
      </motion.p>
    </motion.div>
  );
}
