"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/shared/Container";
import { holisticDevelopmentContent } from "@/data/about/holistic-development";
import { revealTransition, viewportOnce } from "@/lib/animations";

type DevelopmentMilestoneData = (typeof holisticDevelopmentContent.milestones)[number];

function DevelopmentMilestone({
  milestone,
  index,
  reduce,
}: {
  milestone: DevelopmentMilestoneData;
  index: number;
  reduce: boolean | null;
}) {
  return (
    <motion.li
      className={`group relative z-10 flex min-w-0 flex-col items-center text-center ${
        index % 3 === 1 ? "md:mt-10" : ""
      }`}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{
        ...revealTransition,
        delay: reduce ? 0 : (index % 3) * 0.1,
      }}
    >
      <div
        className={`relative aspect-square size-[clamp(112px,32vw,140px)] rounded-full border-[3px] p-1 md:size-[170px] lg:size-[228px] ${
          milestone.tone === "yellow" ? "border-sun" : "border-primary"
        }`}
      >
        <div className="relative h-full w-full overflow-hidden rounded-full bg-white">
          <Image
            src={milestone.image}
            alt={milestone.imageAlt}
            fill
            sizes="(min-width: 1024px) 228px, (min-width: 768px) 170px, (min-width: 400px) 140px, 112px"
            className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
          />
        </div>
      </div>

      <span
        className={`mt-3 inline-flex size-7 items-center justify-center rounded-full text-xs font-extrabold md:mt-4 md:size-9 md:text-sm ${
          milestone.tone === "yellow"
            ? "bg-sun text-deep"
            : "bg-primary text-white"
        }`}
        aria-hidden="true"
      >
        {milestone.number}
      </span>
      <h3 className="mt-2 font-heading text-[17px] leading-tight font-medium text-deep sm:text-lg lg:mt-3 lg:text-[25px]">
        {milestone.title}
      </h3>
      <p className="mt-1 text-[12px] leading-snug font-semibold text-primary sm:text-sm">
        {milestone.category}
      </p>
      <p className="mt-2 max-w-[320px] text-[13px] leading-5 text-body sm:text-sm sm:leading-6 lg:mt-3 lg:text-[15px]">
        {milestone.description}
      </p>
    </motion.li>
  );
}

export function HolisticDevelopment() {
  const reduce = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-mint py-11 sm:py-14 lg:py-[88px]"
      aria-labelledby="holistic-development-heading"
    >
      <Container className="relative">
        <motion.header
          className="mx-auto max-w-[720px] text-center"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={revealTransition}
        >
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.15em] text-primary uppercase sm:text-sm">
            <span className="text-sun" aria-hidden="true">✦</span>
            {holisticDevelopmentContent.eyebrow}
            <span className="text-sun" aria-hidden="true">✦</span>
          </p>
          <h2
            id="holistic-development-heading"
            className="mt-3 font-heading text-[28px] leading-[1.18] font-semibold text-deep sm:text-4xl lg:text-[44px]"
          >
            {holisticDevelopmentContent.titleLead}{" "}
            <span className="text-primary">{holisticDevelopmentContent.titleEmphasis}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[650px] text-[15px] leading-7 text-body sm:text-base">
            {holisticDevelopmentContent.description}
          </p>
        </motion.header>

        <ul className="mt-9 grid grid-cols-2 items-start gap-x-3 gap-y-10 sm:mt-12 sm:gap-x-6 md:grid-cols-3 md:gap-x-8 md:gap-y-0 lg:mt-14 lg:gap-x-12">
          {holisticDevelopmentContent.milestones.slice(0, 3).map((milestone, index) => (
            <DevelopmentMilestone
              key={milestone.number}
              milestone={milestone}
              index={index}
              reduce={reduce}
            />
          ))}
          {holisticDevelopmentContent.milestones.slice(3).map((milestone, index) => (
            <DevelopmentMilestone
              key={milestone.number}
              milestone={milestone}
              index={index + 3}
              reduce={reduce}
            />
          ))}
        </ul>
      </Container>
    </section>
  );
}
