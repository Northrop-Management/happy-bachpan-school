"use client";

import { motion, useReducedMotion } from "motion/react";
import { aboutContent } from "@/data/home/about";
import { revealTransition, viewportOnce } from "@/lib/animations";

export function AboutHeading() {
  const reduce = useReducedMotion();
  const fadeUp = reduce ? false : { opacity: 0, y: 20 };

  return (
    <div className="relative">
      <motion.h2
        id="about-heading"
        className="mt-3 font-heading text-[30px] leading-[1.08] font-semibold text-navy sm:text-[38px] md:text-[44px] lg:text-[48px] xl:text-[54px]"
        initial={fadeUp}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ ...revealTransition, delay: 0.12 }}
      >
        <span className="block">{aboutContent.titleLead}</span>
        <span className="relative inline-block text-primary">
          {aboutContent.titleEmphasis}
          <svg className="absolute -bottom-3 left-[8%] h-[16px] w-[84%] overflow-visible" viewBox="0 0 260 16" fill="none" aria-hidden>
            <motion.path
              d="M4 10C74 3 171 3 256 10"
              stroke="#FFD52E"
              strokeWidth="8"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={viewportOnce}
              transition={{ duration: 0.7, delay: 0.55, ease: "easeOut" }}
            />
          </svg>
        </span>
      </motion.h2>
      <svg className="absolute -right-1 bottom-[4px] h-[42px] w-[42px] text-sun md:-right-3 md:h-[52px] md:w-[52px]" viewBox="0 0 52 52" fill="none" aria-hidden>
        <path d="M8 34L24 41M4 20L19 25M15 8L23 18" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      </svg>
    </div>
  );
}
