"use client";

import { motion, useReducedMotion } from "motion/react";
import { viewportOnce } from "@/lib/animations";

function LittleTree() {
  return (
    <svg viewBox="0 0 52 72" className="size-full" fill="none">
      <path
        d="M25.5 68V39"
        stroke="var(--hb-deep)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M12 46C4 44 5 35 12 33C7 26 13 19 20 21C22 10 34 9 38 19C49 17 53 28 46 34C52 42 45 49 37 46C31 54 18 53 12 46Z"
        fill="var(--hb-mint)"
        stroke="var(--hb-primary)"
        strokeWidth="2"
      />
      <circle cx="18" cy="31" r="2" fill="var(--hb-sun)" />
      <circle cx="36" cy="38" r="2.5" fill="var(--hb-sun)" />
    </svg>
  );
}

export function RoadmapDecorations() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-0 hidden lg:block"
      aria-hidden="true"
    >
      <motion.div
        className="absolute left-[37%] top-[28%] size-12"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 0.45, delay: 0.6, ease: "easeOut" }}
      >
        <LittleTree />
      </motion.div>
      <motion.div
        className="absolute right-[35%] top-[62%] size-10 rotate-6"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 0.45, delay: 1.1, ease: "easeOut" }}
      >
        <LittleTree />
      </motion.div>
    </div>
  );
}
