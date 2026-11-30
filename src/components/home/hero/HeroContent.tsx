"use client";

import { motion, useReducedMotion } from "motion/react";
import { heroContent } from "@/data/home/hero";
import { SectionBadge } from "@/components/shared/SectionBadge";
import { HeroActions } from "@/components/home/hero/HeroActions";
import { riseTransition } from "@/lib/animations";

export function HeroContent() {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : { y: 12 }} animate={{ y: 0 }} transition={riseTransition}>
      <SectionBadge tone="plain">{heroContent.badge}</SectionBadge>
      <h1 id="hero-title" className="mt-4 font-heading text-[2.05rem] leading-[1.08] font-semibold text-navy sm:text-5xl lg:text-[3.25rem]">
        {heroContent.titleLead}{" "}
        <span className="text-primary">
          {heroContent.titleEmphasis} {heroContent.titleEnd}
        </span>
      </h1>
      <p className="mt-4 max-w-md text-base leading-7 text-body md:text-lg">{heroContent.description}</p>
      <HeroActions />
    </motion.div>
  );
}
