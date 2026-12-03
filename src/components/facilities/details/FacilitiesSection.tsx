"use client";

import { motion, useReducedMotion } from "motion/react";
import { facilitiesContent } from "@/data/facilities/facilities";
import { Container } from "@/components/shared/Container";
import { SectionBadge } from "@/components/shared/SectionBadge";
import { FacilityDetail } from "@/components/facilities/details/FacilityDetail";

export function FacilitiesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="explore-facilities-heading">
      <div className="bg-white py-12 sm:py-16 lg:py-[72px]">
        <Container>
          <motion.div
            className="mx-auto max-w-3xl text-center"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
          >
            <SectionBadge className="mx-auto">
              {facilitiesContent.badge}
            </SectionBadge>
            <h2
              id="explore-facilities-heading"
              className="mt-3 font-heading text-3xl leading-tight font-semibold text-navy sm:text-4xl lg:text-[2.75rem]"
            >
              {facilitiesContent.heading}{" "}
              <span className="text-primary">
                {facilitiesContent.highlightedHeading}
              </span>
            </h2>
            <span
              aria-hidden="true"
              className="mx-auto mt-4 block h-1 w-16 rounded-full bg-sun"
            />
            <p className="mt-3 text-base leading-7 text-body sm:text-lg">
              {facilitiesContent.description}
            </p>
          </motion.div>
        </Container>
      </div>

      {facilitiesContent.items.map((facility, index) => (
        <FacilityDetail
          key={facility.id}
          facility={facility}
          index={index}
          reversed={index % 2 !== 0}
        />
      ))}
    </section>
  );
}
