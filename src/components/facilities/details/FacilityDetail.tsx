"use client";

import {
  AirVent,
  BookOpen,
  Check,
  Cctv,
  ShieldCheck,
  Trees,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/shared/Container";
import { FacilitiesImageFrame } from "@/components/facilities/FacilitiesImageFrame";
import type {
  FacilityData,
  FacilityIconName,
} from "@/types/facilities";
import { revealTransition, viewportOnce } from "@/lib/animations";

const icons: Record<FacilityIconName, LucideIcon> = {
  "air-vent": AirVent,
  cctv: Cctv,
  "book-open": BookOpen,
  trees: Trees,
  "shield-check": ShieldCheck,
};

const surfaces = {
  green: "bg-cream",
  yellow: "bg-mint/30",
} as const;

export function FacilityDetail({
  facility,
  index,
  reversed,
}: {
  facility: FacilityData;
  index: number;
  reversed: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const Icon = icons[facility.icon];
  const imageOffset = reversed ? 20 : -20;
  const contentOffset = reversed ? -20 : 20;
  const imageOrder = reversed ? "md:order-2" : "md:order-1";
  const contentOrder = reversed ? "md:order-1" : "md:order-2";

  return (
    <article
      className={`border-t border-deep/5 py-12 sm:py-14 lg:py-[68px] ${surfaces[facility.theme]}`}
      aria-labelledby={`${facility.id}-heading`}
    >
      <Container>
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-14">
          <motion.div
            className={`group relative ${imageOrder}`}
            initial={
              reduceMotion ? false : { opacity: 0, x: imageOffset }
            }
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={revealTransition}
          >
            <div
              aria-hidden="true"
              className={`absolute top-4 h-[90%] w-[88%] rounded-[2rem] ${
                facility.theme === "green"
                  ? "right-0 bg-sun/60"
                  : "left-0 bg-primary/10"
              }`}
            />
            <FacilitiesImageFrame
              image={facility.image}
              placeholderLabel={`${facility.title} photograph placeholder`}
              className="relative z-10 aspect-[4/3] max-h-[380px] w-full rounded-[1.75rem]"
              imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </motion.div>

          <motion.div
            className={contentOrder}
            initial={
              reduceMotion ? false : { opacity: 0, x: contentOffset }
            }
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ ...revealTransition, delay: reduceMotion ? 0 : 0.08 }}
          >
            <div className="flex items-center gap-3">
              <motion.span
                className={`group flex size-12 shrink-0 items-center justify-center rounded-full ${
                  facility.theme === "green" ? "bg-mint" : "bg-butter"
                } text-primary`}
                whileHover={reduceMotion ? undefined : { scale: 1.05 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                aria-hidden="true"
              >
                <Icon className="size-6" strokeWidth={1.8} />
              </motion.span>
              <p className="text-xs font-bold tracking-[0.14em] text-primary uppercase sm:text-sm">
                {String(index + 1).padStart(2, "0")} — {facility.category}
              </p>
            </div>
            <h3
              id={`${facility.id}-heading`}
              className="mt-4 font-heading text-2xl leading-tight font-semibold text-navy sm:text-3xl lg:text-[2.125rem]"
            >
              {facility.title}
            </h3>
            <motion.span
              aria-hidden="true"
              className="mt-4 block h-1 rounded-full bg-sun"
              initial={reduceMotion ? false : { width: 0 }}
              whileInView={{ width: 64 }}
              viewport={viewportOnce}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                ease: "easeOut",
              }}
            />
            <p className="mt-4 text-base leading-7 text-body sm:text-lg sm:leading-8">
              {facility.description}
            </p>
            <ul className="mt-5 space-y-3">
              {facility.highlights.map((highlight, highlightIndex) => (
                <motion.li
                  className="flex items-start gap-3 text-[15px] leading-6 text-navy sm:text-base"
                  key={highlight}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={
                    reduceMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  viewport={viewportOnce}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    delay: reduceMotion ? 0 : highlightIndex * 0.07,
                  }}
                >
                  <Check
                    className="mt-1 size-4 shrink-0 text-primary"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </Container>
    </article>
  );
}
