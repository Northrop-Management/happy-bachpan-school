"use client";

import Image from "next/image";
import Link from "next/link";
import { Baby, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/shared/Container";
import type { ProgramData } from "@/types/program";

export function ProgramHero({ data }: { data: ProgramData }) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative isolate min-h-[520px] overflow-hidden bg-white sm:min-h-[540px] lg:aspect-[2.8/1] lg:min-h-[560px]"
      aria-labelledby="program-hero-heading"
    >
      <motion.div
        className="absolute inset-0 lg:[clip-path:inset(0_0_0_32%)]"
        initial={reduceMotion ? false : { scale: 1.035 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
      >
        <Image
          src={data.hero.image}
          alt={data.hero.imageAlt}
          fill
          preload
          sizes="100vw"
          className="object-cover object-left lg:object-center"
        />
      </motion.div>

      {data.hero.leftDecoration ? (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-1/2 z-[1] hidden h-72 w-20 -translate-y-1/2 text-primary sm:block sm:h-80 sm:w-24"
          viewBox="0 0 120 360"
          focusable="false"
        >
          <path
            d="M0 12C40 20 100 44 100 82c0 31-28 52-28 82 0 32 40 46 32 80-9 38-64 71-104 83V12Z"
            fill="currentColor"
          />
        </svg>
      ) : null}

      <Container
        className={`relative z-10 flex min-h-[520px] items-center py-9 sm:min-h-[540px] lg:h-full lg:min-h-0 ${
          data.hero.leftDecoration ? "sm:pl-24" : ""
        }`}
      >
        <motion.div
          className="w-full max-w-[590px]"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
        >
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-deep/75 sm:gap-2">
              {data.breadcrumbs.map((crumb, index) => (
                <li className="flex items-center gap-1.5 sm:gap-2" key={crumb.label}>
                  {index > 0 ? (
                    <ChevronRight className="size-4 text-primary/80" aria-hidden="true" />
                  ) : null}
                  {crumb.href ? (
                    <Link
                      className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      href={crumb.href}
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-deep">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <h1
            id="program-hero-heading"
            className="mt-6 font-heading text-[2rem] leading-tight font-semibold tracking-tight text-deep sm:text-5xl lg:text-[3.5rem]"
          >
            {data.hero.heading}
          </h1>
          <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-sun px-4 py-2 text-sm font-bold text-deep sm:text-base">
            <Baby className="size-4" aria-hidden="true" />
            {data.ageGroup}
          </span>
          <p className="mt-4 font-heading text-xl leading-snug font-medium text-primary sm:text-2xl">
            {data.hero.tagline}
          </p>
          <p className="mt-2 max-w-[520px] text-sm leading-6 text-body sm:text-base sm:leading-7">
            {data.hero.description}
          </p>
          <span
            className="mt-5 block h-1 w-16 rounded-full bg-sun"
            aria-hidden="true"
          />
        </motion.div>
      </Container>
    </section>
  );
}
