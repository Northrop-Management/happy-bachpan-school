import type { DayCareRoutineContent } from "@/types/day-care";

export const dayCareRoutine: DayCareRoutineContent = {
  badge: "LITTLE MOMENTS, HAPPY DAYS",
  heading: "A Day at Our Day Care",
  highlightedHeading: "Day Care",
  description:
    "A balanced blend of care, play, rest and learning throughout the day.",
  note:
    "This is a proposed routine. Activities may vary; please contact the school to confirm the current day care schedule.",
  activities: [
    {
      id: "arrival",
      step: 1,
      title: "Arrival & Welcome",
      description:
        "A warm and cheerful start to the day, helping children feel comfortable and welcomed.",
      image: {
        src: "/images/day-care/routine-arrival-welcome.webp",
        alt: "A child in a green and yellow uniform, carrying a backpack and waving.",
      },
      theme: "green",
    },
    {
      id: "healthy-meals",
      step: 2,
      title: "Healthy Meals",
      description:
        "Nutritious food and positive eating habits to keep little learners active and happy.",
      image: {
        src: "/images/day-care/routine-healthy-meals.webp",
        alt: "A young child enjoying a healthy meal.",
      },
      theme: "yellow",
    },
    {
      id: "creative-activities",
      step: 3,
      title: "Creative Activities",
      description:
        "Painting, drawing and creative exploration that encourage imagination and self-expression.",
      image: {
        src: "/images/day-care/routine-creative-activities.webp",
        alt: "A child painting a colourful picture on an easel.",
      },
      theme: "green",
    },
    {
      id: "free-play",
      step: 4,
      title: "Play & Free Time",
      description:
        "Joyful moments with toys, games and friends that encourage curiosity and social interaction.",
      image: {
        src: "/images/day-care/routine-free-play.webp",
        alt: "A happy child playing with colourful building blocks.",
      },
      theme: "yellow",
    },
    {
      id: "nap-time",
      step: 5,
      title: "Nap & Rest Time",
      description:
        "A comfortable and peaceful space for children to relax and recharge.",
      image: {
        src: "/images/day-care/routine-nap-time.webp",
        alt: "A child sleeping peacefully in a small bed beside a teddy bear.",
      },
      theme: "green",
    },
    {
      id: "learning",
      step: 6,
      title: "Learning Activities",
      description:
        "Engaging stories, puzzles and playful activities that support early learning.",
      image: {
        src: "/images/day-care/routine-learning-activities.webp",
        alt: "A young child sitting comfortably and reading a picture book.",
      },
      theme: "yellow",
    },
    {
      id: "indoor-outdoor-play",
      step: 7,
      title: "Indoor & Outdoor Play",
      description:
        "Fun movement activities and playful experiences that encourage active exploration.",
      image: {
        src: "/images/day-care/routine-indoor-outdoor-play.webp",
        alt: "A cheerful child playing with a ball in a play area.",
      },
      theme: "green",
    },
    {
      id: "goodbye",
      step: 8,
      title: "Pick-up & Goodbye",
      description:
        "Ending the day with happy memories and a cheerful goodbye.",
      image: {
        src: "/images/day-care/routine-pickup-goodbye.webp",
        alt: "A smiling child carrying a backpack and waving goodbye.",
      },
      theme: "yellow",
    },
  ],
};
