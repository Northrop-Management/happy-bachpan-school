"use client";

import { motion, useReducedMotion } from "motion/react";
import { riseTransition, viewportOnce } from "@/lib/animations";

export function AnimatedSection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ y: 16 }}
      whileInView={{ y: 0 }}
      viewport={viewportOnce}
      transition={riseTransition}
    >
      {children}
    </motion.div>
  );
}
