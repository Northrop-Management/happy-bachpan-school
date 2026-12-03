import { RoadmapPath } from "@/components/day-care/routine/RoadmapPath";
import { RoutineActivity } from "@/components/day-care/routine/RoutineActivity";
import type { DayCareRoutineActivity } from "@/types/day-care";

export function MobileRoadmap({
  activities,
}: {
  activities: DayCareRoutineActivity[];
}) {
  return (
    <div className="relative lg:hidden">
      <RoadmapPath layout="mobile" activities={activities} />
      <ol
        className="relative m-0 list-none p-0"
        aria-label="Proposed day care activities"
      >
        {activities.map((activity, index) => {
          const align = index % 2 === 0 ? "left" : "right";
          return (
            <li
              key={activity.id}
              className="relative grid min-h-[182px] grid-cols-2 items-center"
            >
              <RoutineActivity
                activity={activity}
                delay={index * 0.28}
                align={align}
                className={align === "left" ? "col-start-1" : "col-start-2"}
              />
            </li>
          );
        })}
      </ol>
    </div>
  );
}
