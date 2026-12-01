"use client";

import {
  Brain,
  BookOpen,
  Blocks,
  Calculator,
  CalendarDays,
  Footprints,
  Hand,
  HeartHandshake,
  Heart,
  Lightbulb,
  MessageCircle,
  MessagesSquare,
  Pencil,
  Puzzle,
  Globe,
  GraduationCap,
  Shapes,
  Sprout,
  Users,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/shared/Container";
import { revealTransition, viewportOnce } from "@/lib/animations";
import type { ProgramCurriculumIcon, ProgramData } from "@/types/program";

const curriculumIcons: Record<ProgramCurriculumIcon, LucideIcon> = {
  hand: Hand,
  "message-circle": MessageCircle,
  footprints: Footprints,
  users: Users,
  heart: Heart,
  sprout: Sprout,
  shapes: Shapes,
  blocks: Blocks,
  "book-open": BookOpen,
  calculator: Calculator,
  pencil: Pencil,
  puzzle: Puzzle,
  "heart-handshake": HeartHandshake,
  brain: Brain,
  globe: Globe,
  "graduation-cap": GraduationCap,
  "messages-square": MessagesSquare,
  lightbulb: Lightbulb,
};

export function ProgramCurriculum({ data }: { data: ProgramData }) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="bg-white py-16 sm:py-20 lg:py-[88px]"
      aria-labelledby="program-curriculum-heading"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="program-curriculum-heading"
            className="font-heading text-3xl leading-tight font-semibold text-deep sm:text-4xl"
          >
            {data.curriculum.heading}
          </h2>
          <p className="mt-3 text-base leading-7 text-body sm:text-lg">
            {data.curriculum.description}
          </p>
        </div>

        <ul className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-6">
          {data.curriculum.areas.map((area, index) => {
            const Icon = curriculumIcons[area.icon];

            return (
              <motion.li
                key={area.id}
                className="group h-full rounded-2xl border border-primary/10 bg-mint p-4 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-primary/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ ...revealTransition, delay: index * 0.08 }}
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-white text-primary transition-transform duration-300 group-hover:scale-[1.08] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                  <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-lg leading-snug font-semibold text-deep">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-body">
                  {area.description}
                </p>
              </motion.li>
            );
          })}
        </ul>

        <div className="mt-8 grid gap-5 rounded-[1.75rem] bg-sun/25 p-5 sm:p-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-8">
          <div className="flex items-start gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-primary">
              <CalendarDays className="size-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-heading text-xl font-semibold text-deep">
                {data.curriculum.sessionsHeading}
              </h3>
              <p className="mt-2 text-sm leading-6 text-body">
                {data.curriculum.approvalNote}
              </p>
            </div>
          </div>

          <ul
            className="grid grid-cols-1 gap-y-3 min-[380px]:grid-cols-2 sm:grid-cols-3 sm:gap-y-4"
            aria-label="Example learning sessions"
          >
            {data.curriculum.sessions.map((session, index) => (
              <li
                className={`flex items-center gap-2 text-sm font-medium text-deep ${
                  index % 3 === 0 ? "" : "sm:border-l sm:border-deep/10 sm:pl-4"
                }`}
                key={session}
              >
                <span
                  className="size-2 shrink-0 rounded-full bg-primary"
                  aria-hidden="true"
                />
                {session}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
