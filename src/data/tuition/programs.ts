import type { TuitionProgramsContent } from "@/types/tuition";

export const tuitionPrograms: TuitionProgramsContent = {
  badge: "OUR TUITION PROGRAMS",
  heading: "Small Steps Towards",
  highlightedHeading: "Big Achievements",
  description:
    "Learning support designed to strengthen knowledge, skills and confidence.",
  enquiryProgram: "Tuition Classes",
  items: [
    {
      id: "academic-tuition",
      category: "ACADEMIC SUPPORT",
      title: "Nursery to Class 5",
      description:
        "Strengthening academic foundations through guided learning, regular practice and meaningful educational support.",
      features: [
        "Concept clarity",
        "Homework assistance",
        "Reading and writing skills",
        "Academic practice",
      ],
      image: {
        src: "/images/tuition/abacus-tutoring-session.webp",
        alt: "A young student studying with notebooks and books in a bright classroom.",
      },
      theme: "green",
      buttonLabel: "Enquire Now",
      enquiryType: "Academic Tuition",
    },
    {
      id: "abacus",
      category: "NUMBER SKILLS",
      title: "Abacus Classes",
      description:
        "Making numbers fun through interactive calculation and bead-based learning.",
      features: [
        "Number understanding",
        "Mental arithmetic",
        "Concentration practice",
        "Calculation skills",
      ],
      image: {
        src: "/images/tuition/vedic-maths-practice.webp",
        alt: "A young child learning calculations using a colourful abacus.",
      },
      theme: "yellow",
      buttonLabel: "Enquire Now",
      enquiryType: "Abacus",
    },
    {
      id: "vedic-maths",
      category: "SMART CALCULATIONS",
      title: "Vedic Maths",
      description:
        "Exploring mathematical techniques that make arithmetic calculations simpler and more engaging.",
      features: [
        "Mental calculations",
        "Mathematical techniques",
        "Logical thinking",
        "Speed and accuracy practice",
      ],
      image: {
        src: "/images/tuition/academic-support-student.webp",
        alt: "A young student solving mathematical problems with a notebook and pencil.",
      },
      theme: "green",
      buttonLabel: "Enquire Now",
      enquiryType: "Vedic Maths",
    },
  ],
};
