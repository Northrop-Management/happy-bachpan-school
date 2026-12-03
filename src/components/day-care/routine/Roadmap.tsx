import { RoadmapDecorations } from "@/components/day-care/routine/RoadmapDecorations";
import { RoadmapPath } from "@/components/day-care/routine/RoadmapPath";
import { RoutineActivity } from "@/components/day-care/routine/RoutineActivity";
import type { DayCareRoutineActivity } from "@/types/day-care";

const desktopPositions = [
  {
    left: "8.6%",
    top: "13.3%",
    align: "left" as const,
    placement: "below" as const,
  },
  {
    left: "50%",
    top: "13.3%",
    align: "center" as const,
    placement: "below" as const,
  },
  {
    left: "91.4%",
    top: "13.3%",
    align: "right" as const,
    placement: "below" as const,
  },
  {
    left: "91.4%",
    top: "46.7%",
    align: "right" as const,
    placement: "below" as const,
  },
  {
    left: "50%",
    top: "46.7%",
    align: "center" as const,
    placement: "below" as const,
  },
  {
    left: "8.6%",
    top: "46.7%",
    align: "left" as const,
    placement: "below" as const,
  },
  {
    left: "8.6%",
    top: "80%",
    align: "left" as const,
    placement: "above" as const,
  },
  {
    left: "91.4%",
    top: "80%",
    align: "right" as const,
    placement: "above" as const,
  },
];

export function Roadmap({
  activities,
}: {
  activities: DayCareRoutineActivity[];
}) {
  return (
    <div className="relative hidden w-full lg:block">
      <div className="relative aspect-[1280/900]">
        <RoadmapPath layout="desktop" activities={activities} />
        <RoadmapDecorations />
        <ol
          className="absolute inset-0 m-0 list-none p-0"
          aria-label="Proposed day care activities"
        >
          {activities.map((activity, index) => {
            const position = desktopPositions[index];
            return (
              <li
                key={activity.id}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                style={{ left: position.left, top: position.top }}
              >
                <RoutineActivity
                  activity={activity}
                  delay={index * 0.32}
                  align={position.align}
                  placement={position.placement}
                />
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
