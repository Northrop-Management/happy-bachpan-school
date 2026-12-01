import type { Facility } from "@/types/home";

export const facilities: Facility[] = [
  {
    id: "classrooms",
    title: "Fully Air-Conditioned Classrooms",
    description: "Comfortable classrooms for warm Delhi days and focused play.",
    icon: "air",
    iconImage: "/images/hero/air-conditioner.png",
  },
  {
    id: "cctv",
    title: "CCTV Surveillance",
    description: "Camera coverage that supports a secure school environment.",
    icon: "cctv",
    iconImage: "/images/hero/cctv-camera.png",
  },
  {
    id: "smart",
    title: "Smart Learning Environment",
    description: "Activity-led spaces with materials children can see and touch.",
    icon: "smart",
    iconImage: "/images/hero/smart-learning-books.png",
  },
  {
    id: "activities",
    title: "Indoor & Outdoor Activities",
    description: "Time to move, play, and celebrate both inside and outdoors.",
    icon: "activities",
    iconImage: "/images/hero/playground-slide.png",
  },
  {
    id: "hygiene",
    title: "Safe & Hygienic Environment",
    description: "Clean rooms and careful daily routines for young children.",
    icon: "hygiene",
    iconImage: "/images/hero/safety-shield.png",
  },
];

export const facilityPhotoSlots = [
  { src: "/images/hero/Cheerful Girl with Pigtails.png", alt: "Happy student at Happy Bachpan School", tone: "blush" },
  { src: "/images/hero/Cheerful Boy in Yellow Polo.png", alt: "Happy student enjoying school", tone: "mint" },
] as const;
