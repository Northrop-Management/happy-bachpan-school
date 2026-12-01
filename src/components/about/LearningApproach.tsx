"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/shared/Container";
import { learningApproachContent } from "@/data/about/learning-approach";
import { revealTransition, viewportOnce } from "@/lib/animations";

type LearningMoment = (typeof learningApproachContent.moments)[number];

function LearningWindow({
  moment,
  index,
  reduce,
}: {
  moment: LearningMoment;
  index: number;
  reduce: boolean | null;
}) {
  return (
    <motion.li
      className={`group mx-auto w-full max-w-[230px] text-center ${
        index % 2 === 0 ? "lg:translate-y-9" : ""
      }`}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{
        ...revealTransition,
        delay: reduce ? 0 : index * 0.08,
      }}
    >
      <div
        className={`relative mx-auto aspect-[0.68] w-full overflow-hidden rounded-t-full rounded-b-md border-4 ${
          moment.tone === "yellow" ? "border-sun" : "border-primary"
        }`}
      >
        <Image
          src={moment.image}
          alt={moment.imageAlt}
          fill
          sizes="(min-width: 1024px) 230px, (min-width: 640px) 230px, calc((100vw - 56px) / 2)"
          style={{ objectPosition: moment.imagePosition }}
          className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
        />
      </div>
      <h3 className="mt-3 font-heading text-xl leading-tight font-medium text-deep sm:mt-4 sm:text-2xl">
        {moment.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-body sm:text-base">
        {moment.description}
      </p>
    </motion.li>
  );
}

export function LearningApproach() {
  const reduce = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-cream py-11 sm:py-14 lg:py-[88px]"
      aria-labelledby="learning-approach-heading"
    >
      <Container className="relative">
        <motion.header
          className="mx-auto max-w-[720px] text-center"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={revealTransition}
        >
          <p className="text-xs font-semibold tracking-[0.12em] text-primary uppercase sm:text-sm">
            {learningApproachContent.eyebrow}
          </p>
          <h2
            id="learning-approach-heading"
            className="mt-3 font-heading text-[28px] leading-[1.18] font-semibold text-deep sm:text-4xl lg:text-[44px]"
          >
            {learningApproachContent.title}
          </h2>
          <p className="mt-3 text-[15px] leading-7 text-body sm:text-lg">
            {learningApproachContent.description}
          </p>
        </motion.header>

        <ul className="mx-auto mt-8 grid max-w-[1120px] grid-cols-2 items-start gap-x-4 gap-y-9 sm:mt-10 sm:gap-x-8 lg:mt-12 lg:grid-cols-4 lg:gap-x-6">
          {learningApproachContent.moments.map((moment, index) => (
            <LearningWindow
              key={moment.title}
              moment={moment}
              index={index}
              reduce={reduce}
            />
          ))}
        </ul>
      </Container>
    </section>
  );
}
