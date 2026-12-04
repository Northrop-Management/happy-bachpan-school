"use client";

import { motion, useReducedMotion } from "motion/react";

export function AboutPaperPlane() {
  const reduce = useReducedMotion();

  return (
    <div className="pointer-events-none absolute top-[-4px] right-[2%] z-30 h-[120px] w-[150px] sm:top-[-10px] sm:right-[5%] tablet:top-[5px] tablet:h-[150px] tablet:w-[180px]" aria-hidden>
      <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 180 150" fill="none">
        <path
          className="about-flight-path"
          d="M18 126 C55 120 24 82 55 73 C78 66 77 28 117 39"
          stroke="#159447"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="8 9"
        />
        <motion.g
          animate={reduce ? undefined : { x: [0, 6, 0], y: [0, -8, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M115 5 L163 22 L129 54 Z" fill="#FFD52E" />
          <path d="M115 5 L129 54 L124 35 Z" fill="#E9B900" />
          <path d="M115 5 L163 22 L124 35 Z" fill="#FFE66B" />
        </motion.g>
      </svg>
    </div>
  );
}
