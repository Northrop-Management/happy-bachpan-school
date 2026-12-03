import type { FacilitiesContent } from "@/types/facilities";

export const facilitiesContent: FacilitiesContent = {
  badge: "EXPLORE OUR FACILITIES",
  heading: "Thoughtfully Designed for",
  highlightedHeading: "Happy Childhoods",
  description:
    "Discover the spaces and facilities that make everyday learning comfortable, engaging and enjoyable.",
  items: [
    {
      id: "air-conditioned-classrooms",
      category: "COMFORT",
      title: "Fully Air-Conditioned Classrooms",
      icon: "air-vent",
      description:
        "Comfortable, air-conditioned classrooms provide a pleasant learning environment where children can stay relaxed, engaged and focused throughout their school day.",
      highlights: [
        "Comfortable classroom environment",
        "Pleasant spaces for everyday learning",
        "Child-friendly classroom setting",
      ],
      image: {
        src: "/images/facilities/Bright Green and Yellow Preschool Classroom-1.png",
        alt: "A bright preschool classroom with child-friendly furniture and learning materials.",
      },
      theme: "green",
    },
    {
      id: "cctv-surveillance",
      category: "SAFETY",
      title: "CCTV Surveillance",
      icon: "cctv",
      description:
        "CCTV surveillance supports a secure school environment and reflects our focus on the safety and wellbeing of every child.",
      highlights: [
        "Camera surveillance",
        "Safety-focused school environment",
        "Support for school security practices",
      ],
      image: {
        src: "/images/facilities/School Corridor Security Camera.png",
        alt: "A CCTV camera installed inside a clean school classroom or common area.",
      },
      theme: "yellow",
    },
    {
      id: "smart-learning",
      category: "DISCOVERY",
      title: "Smart Learning Environment",
      icon: "book-open",
      description:
        "Engaging learning spaces encourage children to explore new ideas through interactive activities, creative learning materials and meaningful hands-on experiences.",
      highlights: [
        "Activity-based learning",
        "Creative educational materials",
        "Hands-on exploration",
      ],
      image: {
        src: "/images/facilities/Cheerful Study Time at Home-1.png",
        alt: "Children exploring educational toys and learning materials with a teacher.",
      },
      theme: "green",
    },
    {
      id: "indoor-outdoor-activities",
      category: "PLAY & EXPLORE",
      title: "Indoor & Outdoor Activities",
      icon: "trees",
      description:
        "Play is an important part of childhood. Our indoor and outdoor activities encourage movement, creativity, social interaction and joyful exploration.",
      highlights: [
        "Indoor play experiences",
        "Outdoor movement activities",
        "Opportunities for social interaction",
      ],
      image: {
        src: "/images/facilities/Indoor and Outdoor Playground Fun.png",
        alt: "Children enjoying indoor games or playing in an outdoor school play area.",
      },
      theme: "yellow",
    },
    {
      id: "safe-hygienic-environment",
      category: "CARE & WELLBEING",
      title: "Safe & Hygienic Environment",
      icon: "shield-check",
      description:
        "Clean, comfortable and well-maintained spaces help create a welcoming environment where children can learn, play and grow with care.",
      highlights: [
        "Clean learning spaces",
        "Hygiene-focused environment",
        "Everyday care and wellbeing",
      ],
      image: {
        src: "/images/facilities/Bright, Hygienic Kindergarten Classroom.png",
        alt: "A clean and organized preschool classroom or child-friendly hygiene area.",
      },
      theme: "green",
    },
  ],
};
