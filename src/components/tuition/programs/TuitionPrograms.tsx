"use client";

import { motion, useReducedMotion } from "motion/react";
import { tuitionPrograms } from "@/data/tuition/programs";
import { Container } from "@/components/shared/Container";
import { SectionBadge } from "@/components/shared/SectionBadge";
import { TuitionProgramCard } from "@/components/tuition/programs/TuitionProgramCard";

export function TuitionPrograms() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="bg-cream py-12 sm:py-16 lg:py-[88px]"
      aria-labelledby="tuition-programs-heading"
    >
      <Container>
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
        >
          <SectionBadge className="mx-auto">{tuitionPrograms.badge}</SectionBadge>
          <h2
            id="tuition-programs-heading"
            className="mt-3 font-heading text-3xl leading-tight font-semibold text-navy sm:text-4xl lg:text-[2.75rem]"
          >
            {tuitionPrograms.heading}{" "}
            <span className="text-primary">
              {tuitionPrograms.highlightedHeading}
            </span>
          </h2>
          <span
            aria-hidden="true"
            className="mx-auto mt-4 block h-1 w-16 rounded-full bg-sun"
          />
          <p className="mt-3 text-base leading-7 text-body sm:text-lg">
            {tuitionPrograms.description}
          </p>
        </motion.div>

        <div className="mt-8 grid items-stretch gap-5 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {tuitionPrograms.items.map((program, index) => (
            <TuitionProgramCard
              key={program.id}
              program={program}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
