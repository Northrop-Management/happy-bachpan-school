import type { SchoolEvent } from "@/types/home";

export const eventsContent = {
  badge: "Events and Celebrations",
  title: "Festivals the school celebrates together",
  description:
    "Dates are shown only when the school has confirmed them. These cards introduce the celebrations without a published schedule.",
};

export const events: SchoolEvent[] = [
  {
    id: "dussehra",
    title: "Dussehra Celebration",
    description:
      "Children and teachers mark Dussehra with stories, colour, and a festive classroom activity.",
    date: null,
    href: "/gallery#dussehra",
    scene: "festival",
    tone: "butter",
    image: "/images/hero/Colorful School Dussehra Celebration (1).png",
    imageAlt: "Dussehra celebration",
  },
  {
    id: "childrens-day",
    title: "Children's Day",
    description:
      "Children's Day is kept for play, appreciation, and a little extra joy in school.",
    date: null,
    href: "/gallery#childrens-day",
    scene: "celebration",
    tone: "blush",
    image: "/images/hero/Happy Bachpan Children’s Day Celebration.png",
    imageAlt: "Children's Day",
  },
  {
    id: "christmas",
    title: "Christmas Celebration",
    description:
      "Christmas at school means songs, decorations, and time together in class.",
    date: null,
    href: "/gallery#christmas",
    scene: "celebration",
    tone: "mint",
    image: "/images/hero/Joyful Christmas School Celebration.png",
    imageAlt: "Christmas celebration",
  },
];
