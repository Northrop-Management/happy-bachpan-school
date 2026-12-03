"use client";

import { BookOpen, Heart, ShieldCheck, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { FacilitiesImageFrame } from "@/components/facilities/FacilitiesImageFrame";
import { facilitiesHero } from "@/data/facilities/hero";
import type { FacilitiesHeroFeatureIconName } from "@/types/facilities";

const featureIcons: Record<FacilitiesHeroFeatureIconName, LucideIcon> = {
  "book-open": BookOpen,
  heart: Heart,
  "shield-check": ShieldCheck,
};

export function FacilitiesHeroImage() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="mx-auto mt-6 w-full max-w-[1120px] sm:mt-8 lg:mt-9">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.65, ease: "easeOut" }}
      >
        <FacilitiesImageFrame
          image={facilitiesHero.image}
          placeholderLabel="Facilities hero photograph placeholder"
          className="aspect-[16/9] w-full rounded-[42%_42%_28%_28%] border-[7px] border-sun shadow-sm sm:border-[9px] lg:aspect-[1.9/1]"
          sizes="(min-width: 1200px) 1120px, 100vw"
          priority
        />
      </motion.div>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:mt-5 sm:gap-x-12">
        {facilitiesHero.features.map((feature, index) => {
          const Icon = featureIcons[feature.icon];

          return (
            <motion.div
              key={feature.label}
              className="inline-flex items-center gap-2 text-sm font-semibold text-deep sm:text-base"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
                delay: reduceMotion ? 0 : 0.3 + index * 0.08,
              }}
            >
              <span className="grid size-8 place-items-center rounded-full bg-white text-primary shadow-sm">
                <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
              </span>
              {feature.label}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
