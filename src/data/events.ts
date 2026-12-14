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
    href: "/gallery",
    scene: "festival",
    tone: "butter",
    image: "/images/gallery/dussehra-celebration.webp",
    imageAlt: "Dussehra celebration",
  },
  {
    id: "childrens-day",
    title: "Children's Day",
    description:
      "Children's Day is kept for play, appreciation, and a little extra joy in school.",
    date: null,
    href: "/gallery",
    scene: "celebration",
    tone: "blush",
    image: "/images/events/childrens-day-celebration.webp",
    imageAlt: "Children's Day",
  },
  {
    id: "christmas",
    title: "Christmas Celebration",
    description:
      "Christmas at school means songs, decorations, and time together in class.",
    date: null,
    href: "/gallery",
    scene: "celebration",
    tone: "mint",
    image: "/images/gallery/christmas-celebration.webp",
    imageAlt: "Christmas celebration",
  },
];
