"use client";

import { CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { dayCareAbout } from "@/data/day-care/about";
import { viewportOnce } from "@/lib/animations";

const sequence: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const underlineReveal: Variants = {
  hidden: { width: 0 },
  visible: {
    width: 64,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const featureSequence: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

export function DayCareAboutContent() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={viewportOnce}
      variants={sequence}
    >
      <motion.p
        className="text-sm font-bold tracking-[0.14em] text-primary uppercase"
        variants={fadeUp}
      >
        {dayCareAbout.badge}
      </motion.p>
      <motion.h2
        id="day-care-about-heading"
        className="mt-3 font-heading text-3xl leading-tight font-semibold text-deep sm:text-4xl"
        variants={fadeUp}
      >
        {dayCareAbout.heading}
      </motion.h2>
      <motion.span
        aria-hidden="true"
        className="mt-4 block h-1 rounded-full bg-sun"
        variants={underlineReveal}
      />
      <motion.p className="mt-4 text-base leading-7 text-body sm:text-lg sm:leading-8" variants={fadeUp}>
        {dayCareAbout.description}
      </motion.p>
      <motion.ul
        className="mt-6 space-y-4"
        initial={reduceMotion ? false : "hidden"}
        whileInView={reduceMotion ? undefined : "visible"}
        viewport={viewportOnce}
        variants={featureSequence}
      >
        {dayCareAbout.features.map((feature) => (
          <motion.li
            key={feature.id}
            className="flex items-center gap-3 text-base font-semibold text-deep sm:text-lg"
            variants={fadeUp}
          >
            <CheckCircle2 className="size-5 shrink-0 text-primary" aria-hidden="true" />
            {feature.title}
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
}
