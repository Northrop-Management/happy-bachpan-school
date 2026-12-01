"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/shared/Container";
import { whoWeAreContent } from "@/data/about/who-we-are";
import { revealTransition, viewportOnce } from "@/lib/animations";

const labelTones = {
  mint: "bg-mint text-deep",
  butter: "bg-butter text-navy",
} as const;

export function WhoWeAre() {
  const reduce = useReducedMotion();
  const entrance = reduce ? false : { opacity: 0, y: 22 };

  return (
    <section className="overflow-hidden bg-cream py-11 sm:py-14 lg:py-[90px]" aria-labelledby="who-we-are-heading">
      <Container>
        <motion.header
          className="mx-auto max-w-[700px] text-center"
          initial={entrance}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={revealTransition}
        >
          <p className="inline-flex items-center gap-2 font-sans text-xs font-bold tracking-[0.16em] text-primary uppercase sm:text-sm">
            <span className="text-sun" aria-hidden>✦</span>
            {whoWeAreContent.eyebrow}
            <span className="text-sun" aria-hidden>✦</span>
          </p>
          <h2
            id="who-we-are-heading"
            className="mt-3 font-heading text-[28px] leading-[1.18] font-semibold text-deep sm:text-4xl lg:text-[44px]"
          >
            <span className="block">{whoWeAreContent.titleLead}</span>
            <span className="block text-primary">{whoWeAreContent.titleEmphasis}</span>
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-body sm:text-base">
            {whoWeAreContent.description}
          </p>
        </motion.header>

        <div className="relative mx-auto mt-8 max-w-[1200px] sm:mt-10 lg:mt-14">
          <div className="pointer-events-none absolute -top-7 left-[8%] -z-0 hidden h-36 w-36 rounded-[45%_55%_62%_38%] bg-butter/70 lg:block" aria-hidden />
          <svg
            className="pointer-events-none absolute -top-10 right-[31%] hidden h-10 w-20 text-primary/50 lg:block"
            viewBox="0 0 80 40"
            fill="none"
            aria-hidden
          >
            <path d="M4 31C22 8 52 5 76 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <svg
            className="pointer-events-none absolute top-[44%] -left-6 hidden h-8 w-8 text-sun sm:block"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden
          >
            <path d="M16 2L19 12L29 16L19 19L16 29L12 19L2 16L12 12L16 2Z" fill="currentColor" />
          </svg>

          <div className="relative z-10 grid grid-cols-2 items-start gap-x-4 gap-y-5 sm:grid-cols-3 sm:gap-5 lg:gap-7">
            {whoWeAreContent.moments.map((moment, index) => (
              <motion.figure
                key={moment.label}
                className={`group min-w-0 ${index === 2 ? "col-span-2 sm:col-span-1" : ""} ${
                  index === 1 ? "sm:-translate-y-8 lg:-translate-y-11" : ""
                }`}
                initial={entrance}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ ...revealTransition, delay: reduce ? 0 : 0.12 + index * 0.12 }}
              >
                <div
                  className={`relative overflow-hidden rounded-[1.5rem] bg-mint/50 shadow-[0_12px_30px_rgba(16,45,80,0.08)] sm:rounded-[1.75rem] ${
                    index === 2 ? "aspect-[16/9] sm:aspect-[4/5]" : "aspect-[4/5]"
                  }`}
                >
                  <Image
                    src={moment.src}
                    alt={moment.alt}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 30vw, 46vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className={`mt-2 rounded-xl px-3 py-2 text-center font-heading text-sm font-medium sm:mt-3 sm:py-2.5 sm:text-base ${labelTones[moment.tone]}`}>
                  {moment.label}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-7 flex justify-center sm:mt-10"
          initial={entrance}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ ...revealTransition, delay: reduce ? 0 : 0.45 }}
        >
          <Button href={whoWeAreContent.cta.href} variant="deep" showArrow className="min-h-11 px-5 text-sm sm:min-h-12 sm:px-6 sm:text-base">
            {whoWeAreContent.cta.label}
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
