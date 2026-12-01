import { school } from "@/data/school";
import type { ProgramData } from "@/types/program";

export const nurseryProgramData: ProgramData = {
  slug: "nursery",
  name: "Nursery",
  ageGroup: "3–4 Years",
  duration: "Contact School for Timings",
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Programs", href: "/programs" },
    { label: "Nursery", href: null },
  ],
  hero: {
    heading: "Nursery Program",
    tagline: "Little Learners, Big Discoveries.",
    description:
      "Building strong foundations through joyful learning, creative exploration and meaningful experiences.",
    image: "/images/programs/joyful-preschool-circle-time-white-bg.png",
    imageAlt: "Happy Bachpan children and a teacher enjoying circle time.",
    leftDecoration: true,
  },
  overview: {
    heading: "About Our Nursery Program",
    paragraphs: [
      "The Nursery Program at Happy Bachpan School is designed to build strong academic, creative and social foundations for children aged 3–4 years. Through engaging and age-appropriate learning experiences, children are encouraged to explore new concepts, express their ideas and develop confidence in their abilities.",
      "Our Nursery Program introduces foundational literacy, numeracy, language development and writing readiness through interactive activities, storytelling, creative arts and hands-on exploration. Children are encouraged to think independently, communicate effectively and develop positive relationships while enjoying their learning journey.",
      "The program supports a gradual transition towards more structured learning while maintaining the joy, curiosity and creativity that make early childhood special.",
    ],
    image: "/images/hero/Happy Classroom Coloring Time.png",
    imageAlt:
      "A child in a green-and-yellow uniform drawing in a classroom.",
    background: "white",
  },
  curriculum: {
    heading: "Curriculum & Learning Areas",
    description:
      "Engaging learning experiences that strengthen foundational knowledge, creative thinking and confidence for the next stage of education.",
    areas: [
      {
        id: "early-literacy",
        title: "Early Literacy",
        icon: "book-open",
        description:
          "Developing letter recognition, phonics awareness and familiarity with simple words.",
      },
      {
        id: "foundational-numeracy",
        title: "Foundational Numeracy",
        icon: "calculator",
        description:
          "Exploring numbers, counting, shapes, patterns and basic mathematical concepts.",
      },
      {
        id: "writing-readiness",
        title: "Writing Readiness",
        icon: "pencil",
        description:
          "Strengthening pencil control, letter formation and fine motor coordination.",
      },
      {
        id: "communication-skills",
        title: "Communication Skills",
        icon: "messages-square",
        description:
          "Encouraging vocabulary development, listening and confident verbal expression.",
      },
      {
        id: "environmental-awareness",
        title: "Environmental Awareness",
        icon: "sprout",
        description:
          "Discovering nature, animals, plants and the world around us.",
      },
      {
        id: "creative-logical-thinking",
        title: "Creative & Logical Thinking",
        icon: "lightbulb",
        description:
          "Developing imagination, observation and problem-solving through creative activities.",
      },
    ],
    sessionsHeading: "Nursery Learning Sessions",
    sessions: [
      "Circle Time",
      "Alphabet & Phonics Activities",
      "Counting & Number Games",
      "Letter & Number Tracing",
      "Storytelling & Rhymes",
      "Art & Craft",
      "Nature Exploration",
      "Show & Tell",
      "Indoor & Outdoor Play",
    ],
    approvalNote:
      "Learning areas and activities are examples and should be confirmed with the school.",
  },
  faqs: {
    heading: "Frequently Asked Questions",
    description: "Find helpful answers about the Nursery Program.",
    items: [
      {
        id: "age-group",
        question: "What is the age group for the Nursery Program?",
        answer:
          "The Nursery Program is designed for children aged 3–4 years.",
      },
      {
        id: "learning",
        question: "What will my child learn in the Nursery Program?",
        answer:
          "The program focuses on foundational literacy, numeracy, writing readiness, communication skills, creative thinking and environmental awareness through engaging learning experiences.",
      },
      {
        id: "difference-from-pre-nursery",
        question: "How is Nursery different from Pre-Nursery?",
        answer:
          "Pre-Nursery introduces basic learning concepts and early classroom routines, while Nursery focuses on strengthening foundational knowledge, communication, writing readiness and independent learning skills.",
      },
      {
        id: "activities",
        question: "What activities are included in the Nursery Program?",
        answer:
          "Suggested activities include phonics games, counting, letter tracing, storytelling, art and craft, nature exploration, group activities and indoor and outdoor play.",
      },
      {
        id: "timings",
        question: "What are the timings of the Nursery Program?",
        answer:
          "Parents can contact Happy Bachpan School directly to confirm current program timings and availability.",
      },
      {
        id: "enrolment",
        question: "How can I enrol my child in the Nursery Program?",
        answer: `Parents can complete the admission enquiry form on the website or contact Happy Bachpan School at ${school.phoneDisplay} for admission-related information.`,
        link: { label: "Complete the admission enquiry form", href: "/contact" },
      },
    ],
  },
  relatedBlogs: {
    heading: "Helpful Reads for Parents",
    description:
      "Discover helpful tips and insights to support your child's growing independence, creativity and foundational learning skills.",
    items: [
      {
        id: "nursery-school-preparation",
        title: "Preparing Your Child for Nursery School",
        image:
          "/images/hero/Cheerful Preschool Portrait with Toy-Filled Classroom.png",
        imageAlt: "A smiling child in a colourful preschool classroom.",
        description:
          "Discover simple ways to help your child develop confidence and adapt comfortably to nursery school.",
        href: null,
      },
      {
        id: "early-literacy-numeracy",
        title: "Making Early Literacy and Numeracy Fun",
        image: "/images/hero/Cheerful Classroom Block Builder.png",
        imageAlt: "A child playing with colourful building blocks.",
        description:
          "Explore creative ways to introduce letters, numbers and foundational concepts through everyday activities.",
        href: null,
      },
      {
        id: "creativity-confidence",
        title: "Building Creativity and Confidence in Young Learners",
        image: "/images/hero/Happy Bachpan Classroom Crafts.png",
        imageAlt: "Children making paper crafts together in a classroom.",
        description:
          "Learn how art, storytelling and hands-on activities encourage imagination, self-expression and independent thinking.",
        href: null,
      },
    ],
  },
  seo: {
    title: "Nursery Program in Palam, Delhi | Happy Bachpan School",
    description:
      "Explore the Nursery Program at Happy Bachpan School in Palam, New Delhi, for children aged 3–4 years, encouraging early literacy, numeracy, creativity and confident learning.",
  },
};
