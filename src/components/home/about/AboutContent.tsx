"use client";

import { motion, useReducedMotion } from "motion/react";
import { aboutContent } from "@/data/home/about";
import { SectionBadge } from "@/components/shared/SectionBadge";
import { Button } from "@/components/ui/Button";
import { AboutHeading } from "@/components/home/about/AboutHeading";
import { AboutFeatures } from "@/components/home/about/AboutFeatures";
import { revealTransition, viewportOnce } from "@/lib/animations";

export function AboutContent({ extended = false, showHeading = true }: { extended?: boolean; showHeading?: boolean }) {
  const reduce = useReducedMotion();

  return (
    <div className="relative z-20">
      {showHeading ? (
        <>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ ...revealTransition, delay: 0 }}
          >
            <SectionBadge>{aboutContent.badge}</SectionBadge>
          </motion.div>
          <AboutHeading />
          <motion.p
            className="mt-6 max-w-[590px] text-[15px] leading-[1.65] text-body sm:text-[16px] tablet:text-[17px]"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ ...revealTransition, delay: 0.62 }}
          >
            {aboutContent.summary}
          </motion.p>
        </>
      ) : null}
      {extended
        ? aboutContent.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-base leading-7 text-body">
              {paragraph}
            </p>
          ))
        : null}
      {!extended ? <AboutFeatures /> : null}
      {extended ? null : (
        <motion.div
          className="mt-7"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ ...revealTransition, delay: 1.12 }}
          whileTap={reduce ? undefined : { scale: 0.97 }}
        >
          <Button href={aboutContent.cta.href} variant="deep" showArrow>
            {aboutContent.cta.label}
          </Button>
        </motion.div>
      )}
    </div>
  );
}
