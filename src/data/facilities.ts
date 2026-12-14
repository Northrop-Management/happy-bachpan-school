import type { Facility } from "@/types/home";

export const facilities: Facility[] = [
  {
    id: "classrooms",
    title: "Fully Air-Conditioned Classrooms",
    description: "Comfortable classrooms for warm Delhi days and focused play.",
    icon: "air",
    iconImage: "/images/home/facility-air-conditioned-classrooms.webp",
  },
  {
    id: "cctv",
    title: "CCTV Surveillance",
    description: "Camera coverage that supports a secure school environment.",
    icon: "cctv",
    iconImage: "/images/home/facility-cctv-surveillance.webp",
  },
  {
    id: "smart",
    title: "Smart Learning Environment",
    description: "Activity-led spaces with materials children can see and touch.",
    icon: "smart",
    iconImage: "/images/home/facility-smart-learning.webp",
  },
  {
    id: "activities",
    title: "Indoor & Outdoor Activities",
    description: "Time to move, play, and celebrate both inside and outdoors.",
    icon: "activities",
    iconImage: "/images/home/facility-indoor-outdoor-activities.webp",
  },
  {
    id: "hygiene",
    title: "Safe & Hygienic Environment",
    description: "Clean rooms and careful daily routines for young children.",
    icon: "hygiene",
    iconImage: "/images/home/facility-safe-hygienic-environment.webp",
  },
];

export const facilityPhotoSlots = [
  { src: "/images/home/facility-student-girl.webp", alt: "Happy student at Happy Bachpan School", tone: "blush" },
  { src: "/images/home/facility-student-boy.webp", alt: "Happy student enjoying school", tone: "mint" },
] as const;
