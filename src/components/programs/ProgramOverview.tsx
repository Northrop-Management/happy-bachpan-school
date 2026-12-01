"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/shared/Container";
import { revealTransition, viewportOnce } from "@/lib/animations";
import type { ProgramData } from "@/types/program";

export function ProgramOverview({ data }: { data: ProgramData }) {
  const reduceMotion = useReducedMotion();
  const imagePosition = data.overview.imagePosition;
  const imageInitial = imagePosition
    ? { opacity: 0, x: imagePosition === "left" ? -18 : 18 }
    : { opacity: 0, y: 18 };
  const contentInitial = imagePosition
    ? { opacity: 0, x: imagePosition === "left" ? 18 : -18 }
    : { opacity: 0, y: 18 };

  return (
    <section
      id="program-overview"
      className={`${data.overview.background === "cream" ? "bg-cream" : "bg-white"} pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pb-[88px]`}
      aria-labelledby="program-overview-heading"
    >
      <Container>
        <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
          <motion.div
            className={`group relative ${imagePosition === "right" ? "lg:order-2" : ""}`}
            initial={reduceMotion ? false : imageInitial}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
            viewport={viewportOnce}
            transition={revealTransition}
          >
            <span
              className="absolute -top-4 -right-4 -z-10 size-24 rounded-[35%] bg-sun/60 sm:size-32"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
              <Image
                src={data.overview.image}
                alt={data.overview.imageAlt}
                fill
                sizes="(min-width: 1024px) 540px, 100vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>
          </motion.div>

          <motion.div
            className={imagePosition === "right" ? "lg:order-1" : ""}
            initial={reduceMotion ? false : contentInitial}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
            viewport={viewportOnce}
            transition={{ ...revealTransition, delay: 0.08 }}
          >
            <h2
              id="program-overview-heading"
              className="font-heading text-3xl leading-tight font-semibold text-deep sm:text-4xl"
            >
              {data.overview.heading}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-7 text-body">
              {data.overview.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
