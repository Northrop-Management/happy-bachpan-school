"use client";

import { motion, useReducedMotion } from "motion/react";
import { viewportOnce } from "@/lib/animations";
import type { DayCareRoutineActivity } from "@/types/day-care";

type RoadmapLayout = "desktop" | "mobile";
type RoadSegment = {
  id: string;
  path: string;
  theme: "green" | "yellow";
};

const desktopSegments: RoadSegment[] = [
  { id: "row-one-left", path: "M 110 120 H 640", theme: "green" },
  { id: "row-one-right", path: "M 640 120 H 1170", theme: "yellow" },
  {
    id: "right-turn",
    path: "M 1170 120 C 1230 120 1230 190 1230 270 C 1230 350 1220 420 1170 420",
    theme: "green",
  },
  { id: "row-two-right", path: "M 1170 420 H 640", theme: "yellow" },
  { id: "row-two-left", path: "M 640 420 H 110", theme: "green" },
  {
    id: "left-turn",
    path: "M 110 420 C 50 420 50 490 50 570 C 50 650 60 720 110 720",
    theme: "yellow",
  },
  { id: "row-three", path: "M 110 720 H 1170", theme: "green" },
];

const mobileRowHeight = 182;
const mobileViewWidth = 400;

function getSegments(
  layout: RoadmapLayout,
  activities: DayCareRoutineActivity[],
): RoadSegment[] {
  if (layout === "desktop") return desktopSegments;

  return activities.slice(0, -1).map((activity, index) => {
    const startX = index % 2 === 0 ? 100 : 300;
    const endX = index % 2 === 0 ? 300 : 100;
    const startY = mobileRowHeight / 2 + mobileRowHeight * index;
    const endY = startY + mobileRowHeight;
    const direction = endX > startX ? 1 : -1;
    const bend = 92;
    return {
      id: `${activity.id}-to-${activities[index + 1].id}`,
      path: `M ${startX} ${startY} C ${startX + direction * bend} ${startY} ${endX - direction * bend} ${endY} ${endX} ${endY}`,
      theme: activity.theme,
    };
  });
}

export function RoadmapPath({
  layout,
  activities,
}: {
  layout: RoadmapLayout;
  activities: DayCareRoutineActivity[];
}) {
  const reduceMotion = useReducedMotion();
  const segments = getSegments(layout, activities);
  const mobileHeight = mobileRowHeight * activities.length;
  const viewBox =
    layout === "desktop"
      ? "0 0 1280 900"
      : `0 0 ${mobileViewWidth} ${mobileHeight}`;

  return (
    <svg
      className="pointer-events-none absolute inset-0 size-full"
      viewBox={viewBox}
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {segments.map((segment, index) => (
        <g
          key={segment.id}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d={segment.path}
            stroke="var(--hb-cream)"
            strokeWidth={layout === "desktop" ? 58 : 38}
          />
          <motion.path
            d={segment.path}
            className={
              segment.theme === "green" ? "stroke-primary" : "stroke-sun"
            }
            strokeWidth={layout === "desktop" ? 48 : 30}
            initial={reduceMotion ? false : { pathLength: 0 }}
            whileInView={reduceMotion ? undefined : { pathLength: 1 }}
            viewport={viewportOnce}
            transition={{
              duration: 0.32,
              delay: index * 0.32,
              ease: "easeInOut",
            }}
          />
          <motion.path
            d={segment.path}
            stroke="white"
            strokeWidth={layout === "desktop" ? 3 : 2}
            strokeDasharray={layout === "desktop" ? "12 16" : "8 12"}
            initial={reduceMotion ? false : { pathLength: 0 }}
            whileInView={reduceMotion ? undefined : { pathLength: 1 }}
            viewport={viewportOnce}
            transition={{
              duration: 0.32,
              delay: index * 0.32,
              ease: "easeInOut",
            }}
          />
        </g>
      ))}
    </svg>
  );
}
