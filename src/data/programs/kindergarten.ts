import { school } from "@/data/school";
import type { ProgramData } from "@/types/program";

export const kindergartenProgramData: ProgramData = {
  slug: "kindergarten",
  name: "Kindergarten",
  ageGroup: "4–6 Years",
  duration: "Contact School for Timings",
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Programs", href: "/programs" },
    { label: "Kindergarten", href: null },
  ],
  hero: {
    heading: "Kindergarten Program",
    tagline: "Ready for School, Ready for the Future.",
    description:
      "Empowering young learners with knowledge, creativity, confidence and essential skills for their next big step.",
    image: "/images/programs/joyful-preschool-circle-time-white-bg.png",
    imageAlt: "Happy Bachpan children and a teacher enjoying circle time.",
    leftDecoration: true,
  },
  overview: {
    heading: "About Our Kindergarten Program",
    paragraphs: [
      "The Kindergarten Program at Happy Bachpan School is designed to prepare children aged 4–6 years for the next stage of their educational journey. Through a balanced combination of foundational academics, creative exploration and meaningful learning experiences, children are encouraged to become confident, curious and independent learners.",
      "Our Kindergarten Program focuses on strengthening reading, writing, mathematical understanding, communication and logical thinking skills. Interactive activities, practical experiences and collaborative learning encourage children to express their ideas, solve problems and develop positive learning habits.",
      "With an emphasis on school readiness and all-round development, the program aims to build a strong foundation for primary education while preserving the joy and excitement of childhood learning.",
    ],
    image: "/images/hero/Small Steps, Big Dreams.png",
    imageAlt: "A child writing in a notebook with a teacher nearby.",
    imagePosition: "left",
    background: "white",
  },
  curriculum: {
    heading: "Curriculum & Learning Areas",
    description:
      "Engaging learning experiences that strengthen academic foundations, independent thinking and essential skills for a confident transition to primary school.",
    areas: [
      {
        id: "reading-literacy",
        title: "Reading & Literacy",
        icon: "book-open",
        description:
          "Developing phonics, word recognition, early reading and comprehension skills.",
      },
      {
        id: "writing-skills",
        title: "Writing Skills",
        icon: "pencil",
        description:
          "Encouraging letter formation, simple word writing and clear written expression.",
      },
      {
        id: "mathematical-development",
        title: "Mathematical Development",
        icon: "calculator",
        description:
          "Exploring numbers, basic addition, subtraction, patterns and mathematical reasoning.",
      },
      {
        id: "logical-critical-thinking",
        title: "Logical & Critical Thinking",
        icon: "brain",
        description:
          "Strengthening observation, problem-solving, reasoning and independent thinking.",
      },
      {
        id: "general-environmental-awareness",
        title: "General & Environmental Awareness",
        icon: "globe",
        description:
          "Discovering nature, everyday science, communities and the world around us.",
      },
      {
        id: "school-readiness",
        title: "School Readiness",
        icon: "graduation-cap",
        description:
          "Building confidence, independence, communication and positive classroom habits.",
      },
    ],
    sessionsHeading: "Kindergarten Learning Sessions",
    sessions: [
      "Circle Time",
      "Reading & Phonics",
      "Writing Practice",
      "Fun Mathematics",
      "Storytelling & Comprehension",
      "Logical Thinking Activities",
      "Environmental Exploration",
      "Creative Arts & Craft",
      "Group & Outdoor Activities",
    ],
    approvalNote:
      "Learning areas and activities are examples and should be confirmed with the school.",
  },
  faqs: {
    heading: "Frequently Asked Questions",
    description: "Find helpful answers about the Kindergarten Program.",
    items: [
      {
        id: "age-group",
        question: "What is the age group for the Kindergarten Program?",
        answer:
          "The Kindergarten Program is designed for children aged 4–6 years.",
      },
      {
        id: "learning",
        question: "What will my child learn in the Kindergarten Program?",
        answer:
          "The program aims to strengthen reading, writing, mathematical understanding, logical thinking, communication and independent learning skills through engaging educational experiences.",
      },
      {
        id: "primary-school-preparation",
        question: "How does Kindergarten prepare children for primary school?",
        answer:
          "The program encourages foundational academic skills, confidence, independence, classroom participation and positive learning habits to support a comfortable transition to primary education.",
      },
      {
        id: "difference-from-nursery",
        question: "How is Kindergarten different from Nursery?",
        answer:
          "Nursery focuses on developing foundational learning skills, while Kindergarten gradually strengthens reading, writing, mathematical understanding, independent thinking and school readiness.",
      },
      {
        id: "activities",
        question: "What activities are included in the Kindergarten Program?",
        answer:
          "Suggested activities include reading, phonics, writing practice, number games, storytelling, creative arts, environmental exploration, logical thinking and collaborative learning.",
      },
      {
        id: "timings",
        question: "What are the timings of the Kindergarten Program?",
        answer:
          "Parents can contact Happy Bachpan School directly to confirm current program timings and availability.",
      },
      {
        id: "enrolment",
        question: "How can I enrol my child in the Kindergarten Program?",
        answer: `Parents can complete the admission enquiry form on the website or contact Happy Bachpan School at ${school.phoneDisplay} for admission-related information.`,
        link: { label: "Complete the admission enquiry form", href: "/contact" },
      },
    ],
  },
  relatedBlogs: {
    heading: "Helpful Reads for Parents",
    description:
      "Discover helpful tips and insights to prepare your child for a confident and successful transition to primary school.",
    items: [
      {
        id: "primary-school-readiness",
        title: "Preparing Your Child for Primary School",
        image:
          "/images/hero/Cheerful Preschool Portrait with Toy-Filled Classroom.png",
        imageAlt: "A smiling child in a colourful preschool classroom.",
        description:
          "Discover practical ways to help your child develop independence, confidence and essential school readiness skills.",
        href: null,
      },
      {
        id: "reading-and-mathematics",
        title: "Making Reading and Mathematics Fun for Young Learners",
        image: "/images/hero/Cheerful Classroom Block Builder.png",
        imageAlt: "A child learning through colourful building blocks.",
        description:
          "Explore creative activities that encourage early reading, mathematical understanding and a love for learning.",
        href: null,
      },
      {
        id: "confidence-and-independence",
        title: "Building Confidence and Independence in Children",
        image: "/images/hero/Happy Classroom Coloring Time.png",
        imageAlt: "A child completing a creative classroom activity.",
        description:
          "Learn how everyday activities can help children develop confidence, responsibility and independent learning habits.",
        href: null,
      },
    ],
  },
  seo: {
    title: "Kindergarten Program in Palam, Delhi | Happy Bachpan School",
    description:
      "Explore the Kindergarten Program at Happy Bachpan School in Palam, New Delhi, for children aged 4–6 years, supporting literacy, numeracy, confidence and primary school readiness.",
  },
};
