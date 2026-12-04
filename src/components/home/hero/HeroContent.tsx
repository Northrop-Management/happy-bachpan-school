"use client";

import { motion, useReducedMotion } from "motion/react";
import { heroContent } from "@/data/home/hero";
import { SectionBadge } from "@/components/shared/SectionBadge";
import { HeroActions } from "@/components/home/hero/HeroActions";
import { riseTransition } from "@/lib/animations";

export function HeroContent() {
  const reduce = useReducedMotion();
  return (
    <motion.div className="text-center tablet:text-left" initial={reduce ? false : { y: 12 }} animate={{ y: 0 }} transition={riseTransition}>
      <SectionBadge className="mx-auto tablet:mx-0 tablet:rounded-none tablet:bg-transparent tablet:px-0 tablet:py-0" tone="soft">{heroContent.badge}</SectionBadge>
      <h1 id="hero-title" className="mx-auto mt-2 max-w-[24rem] font-heading text-[2.2rem] leading-[1.05] font-semibold text-navy after:mx-auto after:mt-3 after:block after:h-1 after:w-16 after:rounded-full after:bg-sun after:content-[''] tablet:mx-0 tablet:mt-4 tablet:max-w-none tablet:text-5xl tablet:after:hidden lg:text-[3.25rem]">
        <span className="block tablet:inline">{heroContent.titleLead}</span>{" "}
        <span className="text-primary">
          {heroContent.titleEmphasis} <br className="tablet:hidden" />
          {heroContent.titleEnd}
        </span>
      </h1>
      <p className="mx-auto mt-5 max-w-[21rem] text-base leading-5 text-body tablet:mx-0 tablet:mt-4 tablet:max-w-md tablet:leading-7 tablet:text-lg">{heroContent.description}</p>
      <HeroActions />
    </motion.div>
  );
}
