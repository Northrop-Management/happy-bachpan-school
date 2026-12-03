"use client";

import { BookOpen } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { tuitionAbout } from "@/data/tuition/about";
import { Container } from "@/components/shared/Container";
import { SectionBadge } from "@/components/shared/SectionBadge";
import { TuitionImageSlot } from "@/components/tuition/TuitionImageSlot";
import { LearningHighlights } from "@/components/tuition/about/LearningHighlights";

export function AboutTuition() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-[88px]"
      aria-labelledby="tuition-about-heading"
    >
      <Container className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
        >
          <SectionBadge>{tuitionAbout.badge}</SectionBadge>
          <h2
            id="tuition-about-heading"
            className="mt-3 font-heading text-3xl leading-tight font-semibold text-navy sm:text-4xl lg:text-[2.75rem]"
          >
            <span className="text-primary">
              {tuitionAbout.highlightedHeading}
            </span>{" "}
            {tuitionAbout.heading}
          </h2>
          <span
            aria-hidden="true"
            className="mt-4 block h-1 w-16 rounded-full bg-sun"
          />
          <div className="mt-4 space-y-3 text-base leading-7 text-body">
            {tuitionAbout.descriptions.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <LearningHighlights />
        </motion.div>

        <motion.div
          className="group relative mx-auto w-full max-w-[500px] lg:max-w-none"
          initial={reduceMotion ? false : { opacity: 0, x: 20 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            delay: reduceMotion ? 0 : 0.08,
            ease: "easeOut",
          }}
        >
          <div
            aria-hidden="true"
            className="absolute top-4 right-0 h-[88%] w-[90%] rounded-[2rem] bg-sun/75"
          />
          <TuitionImageSlot
            image={tuitionAbout.image}
            placeholderLabel="Tuition learning photograph placeholder"
            className="relative z-10 mr-3 h-[320px] rounded-[1.75rem] sm:h-[380px] lg:h-[440px]"
            imageClassName="group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
            sizes="(min-width: 1024px) 42vw, 100vw"
          />
          <span
            aria-hidden="true"
            className="absolute right-0 bottom-8 z-20 rounded-2xl bg-white p-3 text-primary shadow-soft"
          >
            <BookOpen className="size-6" strokeWidth={1.8} />
          </span>
        </motion.div>
      </Container>
    </section>
  );
}
