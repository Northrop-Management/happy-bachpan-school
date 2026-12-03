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
        src: "/images/day-care/ChatGPT Image Dec 2, 2026, 04_34_37 PM-1.png",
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
        src: "/images/day-care/Cheerful Boy Enjoying a Colorful Fruit Snack-1.png",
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
        src: "/images/day-care/Happy Child’s Rainbow Drawing-2.png",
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
        src: "/images/day-care/Happy Children Building a Colorful Block Tower-4.png",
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
        src: "/images/day-care/Sleeping Cartoon Boy on Starry Blanket-3.png",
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
        src: "/images/day-care/Teacher and Child Shape Puzzle Activity-5.png",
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
        src: "/images/day-care/ChatGPT Image Dec 2, 2026, 04_34_38 PM-2.png",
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
        src: "/images/day-care/Cheerful Boy with Green Backpack-6.png",
        alt: "A smiling child carrying a backpack and waving goodbye.",
      },
      theme: "yellow",
    },
  ],
};
