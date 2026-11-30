import type { PhilosophyStage } from "@/types/home";

export const philosophy = {
  badge: "Our Learning Philosophy",
  title: "Play. Learn. Grow.",
  description:
    "Three simple stages guide the day: room to be curious, time to learn something meaningful, and space to grow more confident.",
  stages: [
    {
      id: "play",
      kicker: "Play",
      title: "Curiosity first",
      text: "Children explore, pretend, and ask questions through joyful play.",
      tone: "butter",
    },
    {
      id: "learn",
      kicker: "Learn",
      title: "Meaningful learning",
      text: "Stories, making, and everyday activities give learning a purpose.",
      tone: "sky",
    },
    {
      id: "grow",
      kicker: "Grow",
      title: "Quiet confidence",
      text: "Friendship, creativity, and small successes help each child grow.",
      tone: "mint",
    },
  ] satisfies PhilosophyStage[],
};
