import type { GalleryItem } from "@/types/home";

export const galleryContent = {
  badge: "School Gallery",
  title: "Little Moments, Beautiful Memories",
  description: "Celebrations, classrooms, and time spent with teachers.",
  cta: { label: "View Full Gallery", href: "/gallery" },
};

export const galleryItems: GalleryItem[] = [
  {
    id: "dussehra",
    title: "Dussehra celebrations",
    caption: "Festive school moments. Photograph to be added by the school.",
    tone: "butter",
    scene: "festival",
    image: "",
    imageAlt: "Dussehra celebrations",
    featured: true,
  },
  {
    id: "childrens-day",
    title: "Children's Day",
    caption: "A day of play and appreciation. Photograph to be added.",
    tone: "blush",
    scene: "celebration",
    image: "",
    imageAlt: "Children's Day",
  },
  {
    id: "christmas",
    title: "Christmas celebrations",
    caption: "Songs, colour, and classroom cheer. Photograph to be added.",
    tone: "mint",
    scene: "celebration",
    image: "",
    imageAlt: "Christmas celebrations",
  },
  {
    id: "classroom",
    title: "Classroom activities",
    caption: "Hands-on learning in class. Photograph to be added.",
    tone: "sky",
    scene: "classroom",
    image: "",
    imageAlt: "Classroom activities",
  },
  {
    id: "teachers",
    title: "Teachers and students",
    caption: "Time with teachers. Photograph to be added.",
    tone: "lilac",
    scene: "teachers",
    image: "",
    imageAlt: "Teachers and students",
  },
];
