"use client";

import Image from "next/image";
import Link from "next/link";
import { Baby, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/shared/Container";
import type { ProgramData } from "@/types/program";

const mobileHeroImage = "/images/programs/cheerful-classroom-circle-mobile.webp";

export function ProgramHero({ data }: { data: ProgramData }) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative isolate min-h-[calc(100svh-3.75rem)] overflow-hidden bg-white sm:min-h-[calc(100svh-4rem)] md:min-h-[540px] lg:aspect-[2.8/1] lg:min-h-[560px]"
      aria-labelledby="program-hero-heading"
    >
      <motion.div
        className="absolute inset-0 lg:[clip-path:inset(0_0_0_32%)]"
        initial={reduceMotion ? false : { scale: 1.035 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
      >
        <picture className="absolute inset-0 block">
          <source media="(max-width: 767px)" srcSet={mobileHeroImage} type="image/webp" />
          <Image
            src={data.hero.image}
            alt={data.hero.imageAlt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center md:object-left lg:object-center"
          />
        </picture>
      </motion.div>

      {data.hero.leftDecoration ? (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-[18%] z-[1] h-44 w-6 text-primary sm:top-1/2 sm:h-80 sm:w-24 sm:-translate-y-1/2"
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
        className={`relative z-10 flex min-h-[calc(100svh-3.75rem)] items-start py-4 sm:min-h-[calc(100svh-4rem)] sm:py-6 md:min-h-[540px] md:items-center md:py-9 lg:h-full lg:min-h-0 ${
          data.hero.leftDecoration ? "pl-10 sm:pl-24" : ""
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
            className="mt-6 max-w-[15rem] font-heading text-[2rem] leading-tight font-semibold tracking-tight text-deep sm:max-w-[18rem] sm:text-5xl md:max-w-[590px] lg:text-[3.5rem]"
          >
            {data.hero.heading}
          </h1>
          <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-sun px-4 py-2 text-sm font-bold text-deep sm:text-base">
            <Baby className="size-4" aria-hidden="true" />
            {data.ageGroup}
          </span>
          <p className="mt-4 max-w-[18rem] font-heading text-xl leading-snug font-medium text-primary sm:text-2xl md:max-w-none">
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
