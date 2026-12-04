"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { AboutImage } from "@/types/home";

export function AboutMainImage({ image }: { image: AboutImage }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="absolute top-[38px] left-[9%] z-10 h-[235px] w-[78%] sm:top-[42px] sm:h-[330px] sm:w-[82%] tablet:top-[40px] tablet:h-[360px] tablet:w-[82%] lg:top-[48px] lg:h-[440px]"
      initial={reduce ? false : { opacity: 0, x: -40, scale: 0.95 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduce ? undefined : { scale: 1.02 }}
    >
      <div
        className="absolute -right-2 -bottom-1 h-full w-full rounded-[44%_56%_48%_52%/38%_40%_60%_62%] bg-sun"
        aria-hidden
      />
      <div className="relative h-full w-full overflow-hidden rounded-[44%_56%_48%_52%/38%_40%_60%_62%] ring-8 ring-white shadow-[0_18px_38px_rgba(16,45,80,0.12)]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 64rem) 430px, (min-width: 44rem) 32vw, 78vw"
          className="object-cover"
        />
      </div>
    </motion.div>
  );
}
