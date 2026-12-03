import type { TuitionAboutContent } from "@/types/tuition";

export const tuitionAbout: TuitionAboutContent = {
  badge: "LEARNING BEYOND THE CLASSROOM",
  heading: "One Lesson at a Time.",
  highlightedHeading: "Building Confidence,",
  descriptions: [
    "At Happy Bachpan School, our tuition classes aim to help children strengthen their academic understanding, develop positive study habits and build confidence in their abilities.",
    "From foundational learning to mathematical skills, we encourage children to understand concepts through regular practice and meaningful guidance.",
  ],
  note:
    "These learning highlights are proposed. Please confirm that they reflect the school's current teaching approach before publishing.",
  image: {
    src:"/images/tution/Bright Classroom Tutoring Session.png",
    alt: "A teacher helping a young student with academic work.",
  },
  highlights: [
    {
      id: "concept-based-learning",
      icon: "book-open",
      title: "Concept-Based Learning",
      description: "Encouraging a better understanding of fundamental concepts.",
    },
    {
      id: "personalized-guidance",
      icon: "user-round",
      title: "Personalized Guidance",
      description: "Supporting children according to their individual learning needs.",
    },
    {
      id: "regular-practice",
      icon: "pencil",
      title: "Regular Practice",
      description: "Strengthening understanding through consistent practice.",
    },
    {
      id: "confidence-building",
      icon: "brain",
      title: "Confidence Building",
      description: "Encouraging children to approach learning with confidence.",
    },
  ],
};
