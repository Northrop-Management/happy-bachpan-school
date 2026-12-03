"use client";

import { Leaf } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { learningSpaces } from "@/data/facilities/introduction";
import { Container } from "@/components/shared/Container";
import { SectionBadge } from "@/components/shared/SectionBadge";
import { FacilitiesImageFrame } from "@/components/facilities/FacilitiesImageFrame";
import { revealTransition, viewportOnce } from "@/lib/animations";

export function LearningSpaces() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="bg-white py-12 sm:py-16 lg:py-[88px]"
      aria-labelledby="learning-spaces-heading"
    >
      <Container className="grid items-center gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-10 lg:gap-14">
        <motion.div
          className="group relative"
          initial={reduceMotion ? false : { opacity: 0, x: -20 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={viewportOnce}
          transition={revealTransition}
        >
          <div
            aria-hidden="true"
            className="absolute top-4 right-0 h-[88%] w-[90%] rounded-[2rem] bg-sun/75"
          />
          <FacilitiesImageFrame
            image={learningSpaces.image}
            placeholderLabel="Learning spaces photograph placeholder"
            className="relative z-10 mr-3 h-[300px] rounded-[1.75rem] sm:h-[340px] lg:h-[400px]"
            imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
            sizes="(min-width: 768px) 45vw, 100vw"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-7 left-2 z-20 rounded-full bg-white p-3 text-primary shadow-soft"
          >
            <Leaf className="size-5" />
          </span>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ ...revealTransition, delay: reduceMotion ? 0 : 0.08 }}
        >
          <SectionBadge>{learningSpaces.badge}</SectionBadge>
          <h2
            id="learning-spaces-heading"
            className="mt-3 font-heading text-3xl leading-tight font-semibold text-navy sm:text-4xl lg:text-[2.75rem]"
          >
            {learningSpaces.heading}{" "}
            <span className="text-primary">
              {learningSpaces.highlightedHeading}
            </span>
          </h2>
          <motion.span
            aria-hidden="true"
            className="mt-4 block h-1 rounded-full bg-sun"
            initial={reduceMotion ? false : { width: 0 }}
            whileInView={{ width: 68 }}
            viewport={viewportOnce}
            transition={{
              duration: reduceMotion ? 0 : 0.55,
              ease: "easeOut",
            }}
          />
          <div className="mt-4 space-y-3">
            {learningSpaces.descriptions.map((paragraph, index) => (
              <motion.p
                className="text-base leading-7 text-body sm:text-lg sm:leading-8"
                key={paragraph}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{
                  ...revealTransition,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
