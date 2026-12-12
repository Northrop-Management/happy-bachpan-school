"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { AboutImage } from "@/types/home";
import { cn } from "@/lib/utils";

export function AboutFloatingImage({
  image,
  position,
  animation,
  finalRotate,
}: {
  image: AboutImage;
  position: "left" | "right";
  animation: { x: number; y: number; scale: number; rotate: number };
  finalRotate: number;
}) {
  const reduce = useReducedMotion();
  const delay = position === "left" ? 0.2 : 0.35;

  return (
    <motion.div
      className={cn(
        "absolute z-20 overflow-hidden bg-white ring-[6px] ring-white shadow-[0_12px_28px_rgba(16,45,80,0.16)]",
        position === "left"
          ? "bottom-[12px] left-0 h-[clamp(96px,32vw,150px)] w-[clamp(54px,18vw,84px)] rounded-[24%_18%_28%_18%] sm:bottom-[18px] sm:h-[145px] sm:w-[35%] tablet:h-[160px] tablet:w-[34%] lg:h-[190px]"
          : "right-0 bottom-[8px] h-[clamp(100px,30vw,142px)] w-[clamp(75px,22.5vw,106px)] rounded-[22%_25%_20%_25%] sm:bottom-[10px] sm:h-[145px] sm:w-[48%] tablet:h-[160px] tablet:w-[47%] lg:h-[190px]",
      )}
      initial={reduce ? false : { ...animation, opacity: 0 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotate: finalRotate }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduce ? undefined : { y: -5, rotate: 0, scale: 1.015 }}
    >
      <div className="relative h-full w-full">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={position === "left" ? "220px" : "260px"}
          className="object-contain sm:object-cover"
        />
      </div>
    </motion.div>
  );
}
