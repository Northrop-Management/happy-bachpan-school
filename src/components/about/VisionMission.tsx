"use client";

import Image from "next/image";
import { BookOpen, Compass, Eye, Heart, Sprout, Target } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/shared/Container";
import { visionMissionContent } from "@/data/about/vision-mission";
import { revealTransition, viewportOnce } from "@/lib/animations";

const valueIcons = {
  heart: Heart,
  compass: Compass,
  book: BookOpen,
  sprout: Sprout,
} as const;

function VisionMissionCopy({
  title,
  description,
  kind,
  initial,
  delay,
}: {
  title: string;
  description: string;
  kind: "vision" | "mission";
  initial: false | { opacity: number; y: number };
  delay: number;
}) {
  const isVision = kind === "vision";
  const Icon = isVision ? Eye : Target;

  return (
    <motion.div
      className="flex items-start gap-4 md:flex-col md:gap-4"
      initial={initial}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ ...revealTransition, delay }}
    >
      <span
        className={`inline-flex size-12 shrink-0 items-center justify-center rounded-[46%_54%_58%_42%] sm:size-14 md:size-[68px] ${
          isVision ? "bg-butter text-deep" : "bg-mint text-primary"
        }`}
        aria-hidden
      >
        <Icon className="size-6 sm:size-7" strokeWidth={1.8} />
      </span>
      <div>
        <h3 className="font-heading text-xl leading-tight font-semibold text-deep sm:text-2xl lg:text-[30px]">
          {title}
        </h3>
        <span
          className={`mt-2 block h-[3px] w-10 rounded-full ${
            isVision ? "bg-sun" : "bg-primary"
          }`}
          aria-hidden
        />
        <p className="mt-3 max-w-[360px] text-sm leading-6 text-body sm:text-base sm:leading-7 lg:text-[17px]">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

export function VisionMission() {
  const reduce = useReducedMotion();
  const initial = reduce ? false : { opacity: 0, y: 22 };

  return (
    <section
      className="overflow-hidden bg-cream py-11 sm:py-14 lg:py-[84px]"
      aria-labelledby="vision-mission-heading"
    >
      <Container>
        <motion.header
          className="mx-auto max-w-3xl text-center"
          initial={initial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={revealTransition}
        >
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.15em] text-primary uppercase sm:text-sm">
            <span className="text-sun" aria-hidden>✧</span>
            {visionMissionContent.eyebrow}
            <span className="text-sun" aria-hidden>✧</span>
          </p>
          <h2
            id="vision-mission-heading"
            className="mt-3 font-heading text-[28px] leading-[1.18] font-semibold text-deep sm:text-4xl lg:text-[44px]"
          >
            <span className="block">{visionMissionContent.titleLead}</span>
            <span className="block text-primary">{visionMissionContent.titleEmphasis}</span>
          </h2>
        </motion.header>

        <div className="mx-auto mt-8 grid max-w-[1280px] grid-cols-1 items-center gap-8 sm:mt-10 md:grid-cols-3 md:gap-5 lg:mt-12 lg:gap-10">
          <div className="order-2 md:order-1">
            <VisionMissionCopy
              title={visionMissionContent.vision.title}
              description={visionMissionContent.vision.description}
              kind="vision"
              initial={initial}
              delay={reduce ? 0 : 0.1}
            />
          </div>

          <motion.div
            className="relative order-1 mx-auto h-52 w-full max-w-sm sm:h-56 md:order-2 md:h-72 lg:h-96"
            initial={reduce ? false : { opacity: 0, y: 28, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={viewportOnce}
            transition={{ ...revealTransition, delay: reduce ? 0 : 0.12 }}
          >
            <div
              className="absolute top-3 left-1/2 h-5/6 w-5/6 -translate-x-1/2 rounded-[42%_58%_48%_52%/48%_42%_58%_52%] bg-butter"
              aria-hidden
            />
            <div className="relative z-10 mx-auto h-full w-5/6 overflow-hidden rounded-[1.75rem] ring-4 ring-sun sm:rounded-[2rem]">
              <Image
                src={visionMissionContent.image.src}
                alt={visionMissionContent.image.alt}
                fill
                sizes="(min-width: 1024px) 360px, (min-width: 768px) 30vw, 90vw"
                className="object-cover"
                style={{ objectPosition: visionMissionContent.image.position }}
              />
            </div>
            <svg
              className="absolute -bottom-2 left-[8%] h-10 w-[84%] text-primary"
              viewBox="0 0 300 44"
              fill="none"
              aria-hidden
            >
              <path
                d="M8 9C78 54 192 53 287 9"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="7 9"
              />
              <path d="M269 7L288 8L279 24" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="absolute top-[17%] right-[4%] size-3 rounded-full bg-primary/80" aria-hidden />
            <span className="absolute bottom-[18%] left-[2%] size-2 rounded-full bg-sun" aria-hidden />
          </motion.div>

          <div className="order-3 md:order-3">
            <VisionMissionCopy
              title={visionMissionContent.mission.title}
              description={visionMissionContent.mission.description}
              kind="mission"
              initial={initial}
              delay={reduce ? 0 : 0.2}
            />
          </div>
        </div>

        <ul className="mx-auto mt-10 grid max-w-[1050px] grid-cols-2 overflow-hidden rounded-[20px] bg-deep px-2 py-3 text-white sm:mt-12 sm:grid-cols-4 sm:px-4 sm:py-4">
          {visionMissionContent.values.map((value, index) => {
            const Icon = valueIcons[value.icon];

            return (
              <motion.li
                key={value.label}
                className={`flex min-h-14 items-center justify-center gap-2 px-2 py-2 sm:min-h-16 sm:flex-col sm:gap-1 ${
                  index < visionMissionContent.values.length - 1
                    ? "sm:border-r sm:border-white/20"
                    : ""
                }`}
                initial={initial}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ ...revealTransition, delay: reduce ? 0 : index * 0.06 }}
              >
                <motion.span
                  className="inline-flex text-sun"
                  whileHover={reduce ? undefined : { scale: 1.12 }}
                  transition={{ duration: 0.2 }}
                >
                  <Icon className="size-5 sm:size-6" strokeWidth={1.9} aria-hidden />
                </motion.span>
                <span className="font-heading text-sm font-medium sm:text-base">{value.label}</span>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
