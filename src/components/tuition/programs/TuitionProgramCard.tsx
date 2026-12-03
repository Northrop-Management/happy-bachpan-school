"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { TuitionImageSlot } from "@/components/tuition/TuitionImageSlot";
import { tuitionPrograms } from "@/data/tuition/programs";
import type { TuitionProgram } from "@/types/tuition";

const themeClasses = {
  green: "border-primary/10 bg-mint",
  yellow: "border-sun/60 bg-butter",
} as const;

export function TuitionProgramCard({
  program,
  index,
}: {
  program: TuitionProgram;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const enquiry = new URLSearchParams({
    program: tuitionPrograms.enquiryProgram,
    tuitionType: program.enquiryType,
  });

  return (
    <motion.article
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border shadow-soft transition-colors duration-300 hover:border-primary/30 ${themeClasses[program.theme]}`}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: reduceMotion ? 0 : 0.35,
        delay: reduceMotion ? 0 : index * 0.1,
        ease: "easeOut",
      }}
    >
      <TuitionImageSlot
        image={program.image}
        placeholderLabel={`${program.title} photograph placeholder`}
        className="aspect-[16/10] w-full bg-white/50"
        imageClassName="group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
        sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 100vw"
      />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-bold tracking-[0.14em] text-primary uppercase">
          {program.category}
        </p>
        <h3 className="mt-2 font-heading text-2xl leading-tight font-semibold text-navy">
          {program.title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-body">{program.description}</p>
        <div className="my-4 border-t border-deep/10" aria-hidden="true" />
        <ul className="mb-6 space-y-2.5 text-sm text-navy">
          {program.features.map((feature) => (
            <li className="flex items-start gap-2" key={feature}>
              <Check
                className="mt-0.5 size-4 shrink-0 text-primary"
                strokeWidth={2.5}
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <Link
          href={`/contact?${enquiry.toString()}`}
          className="mt-auto inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-center font-heading font-semibold text-white transition-colors hover:bg-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {program.buttonLabel}
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.article>
  );
}
