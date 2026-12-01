"use client";

import Image from "next/image";
import {
  CalendarDays,
  MessagesSquare,
  Sprout,
  Users,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/shared/Container";
import { parentPartnershipContent } from "@/data/about/parent-partnership";
import { revealTransition, viewportOnce } from "@/lib/animations";

const partnershipIcons = {
  messages: MessagesSquare,
  calendar: CalendarDays,
  users: Users,
  sprout: Sprout,
} as const;

export function ParentPartnership() {
  const reduce = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-deep"
      aria-labelledby="parent-partnership-heading"
    >
      <Container className="grid items-center gap-9 py-11 sm:py-14 md:grid-cols-[45fr_55fr] md:gap-8 lg:gap-14 lg:py-[84px]">
        <motion.div
          className="relative z-10 max-w-[500px]"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={revealTransition}
        >
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-sun uppercase sm:text-sm">
            {parentPartnershipContent.eyebrow}
            <span className="text-lg leading-none" aria-hidden="true">✦</span>
          </p>
          <h2
            id="parent-partnership-heading"
            className="mt-4 font-heading text-[30px] leading-[1.16] font-semibold text-white sm:text-4xl lg:text-[44px]"
          >
            <span className="block">{parentPartnershipContent.titleLead}</span>
            <span className="mt-1 block text-sun">
              {parentPartnershipContent.titleEmphasis}
            </span>
          </h2>
          <p className="mt-4 max-w-[500px] text-sm leading-7 text-mint sm:text-base sm:leading-[1.7] lg:text-[17px]">
            {parentPartnershipContent.description}
          </p>
          <svg
            className="mt-3 h-5 w-32 text-sun sm:w-36"
            viewBox="0 0 144 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 8C39 17 78 17 139 4M8 13C48 20 86 20 131 10"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-[540px] md:justify-self-end"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ ...revealTransition, delay: reduce ? 0 : 0.12 }}
        >
          <span
            className="absolute -top-3 -right-3 z-0 size-20 rounded-[42%_58%_61%_39%] bg-sun sm:size-24"
            aria-hidden="true"
          />
          <div className="group relative z-10 aspect-[3/2] overflow-hidden rounded-[24px] bg-primary sm:aspect-[4/3] sm:rounded-[30px]">
            <Image
              src={parentPartnershipContent.photo.src}
              alt={parentPartnershipContent.photo.alt}
              fill
              sizes="(min-width: 1280px) 560px, (min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
            />
            <div className="absolute right-3 bottom-3 left-3 rounded-xl bg-deep/90 px-3 py-2 text-white sm:right-4 sm:bottom-4 sm:left-4">
              <p className="text-xs font-bold text-sun sm:text-sm">
                {parentPartnershipContent.photo.placeholderLabel}
              </p>
              <p className="mt-0.5 text-[11px] leading-4 text-white/90 sm:text-xs">
                {parentPartnershipContent.photo.placeholderHint}
              </p>
            </div>
          </div>
        </motion.div>
      </Container>

      <div className="bg-sun">
        <Container>
          <ul className="grid grid-cols-2 py-2 md:grid-cols-4 md:py-0">
            {parentPartnershipContent.values.map((value, index) => {
              const Icon = partnershipIcons[value.icon];

              return (
                <li
                  key={value.title}
                  className={`group flex flex-col items-center px-2 py-4 text-center text-deep sm:px-4 md:py-6 ${
                    index % 2 === 0 ? "border-r border-deep/20" : ""
                  } ${
                    index < 2 ? "border-b border-deep/20 md:border-b-0" : ""
                  } md:border-r md:border-deep/20 md:last:border-r-0`}
                >
                  <Icon
                    className="size-6 transition-transform duration-300 motion-safe:group-hover:-translate-y-1 sm:size-7"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <h3 className="mt-2 font-heading text-base leading-tight font-medium sm:text-lg lg:text-xl">
                    {value.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 sm:text-sm">
                    {value.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </Container>
      </div>
    </section>
  );
}
