import { school } from "@/data/school";
import type { ProgramData } from "@/types/program";

export const preNurseryProgramData: ProgramData = {
  slug: "pre-nursery",
  name: "Pre-Nursery",
  ageGroup: "2.5–3 Years",
  duration: "Contact School for Timings",
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Programs", href: "/programs" },
    { label: "Pre-Nursery", href: null },
  ],
  hero: {
    heading: "Pre-Nursery Program",
    tagline: "Growing Curiosity, Building Confidence.",
    description:
      "A joyful transition towards structured learning, where little minds discover new skills, express their creativity and grow with confidence.",
    image: "/images/programs/joyful-preschool-circle-time-white-bg.png",
    imageAlt: "Happy Bachpan children and a teacher enjoying circle time.",
    leftDecoration: true,
  },
  overview: {
    heading: "About Our Pre-Nursery Program",
    paragraphs: [
      "The Pre-Nursery Program at Happy Bachpan School provides a joyful transition from early exploration to more structured learning experiences. Designed for children aged 2.5–3 years, the program encourages curiosity, creativity and independence through engaging, age-appropriate activities.",
      "Through interactive games, storytelling, creative expression and hands-on experiences, children are introduced to foundational concepts such as letters, numbers, colours and shapes. The program encourages early communication, social confidence, problem-solving and pre-writing skills, creating a strong foundation for the next stage of learning.",
    ],
    image: "/images/hero/Happy Classroom Coloring Time.png",
    imageAlt:
      "A young child in a green and yellow school uniform drawing in the classroom.",
    background: "white",
  },
  curriculum: {
    heading: "Curriculum & Learning Areas",
    description:
      "Meaningful learning experiences that build foundational skills, encourage independent thinking and prepare little learners for their next educational step.",
    areas: [
      {
        id: "early-literacy",
        title: "Early Literacy",
        icon: "book-open",
        description:
          "Introducing letters, familiar words and picture-based learning.",
      },
      {
        id: "early-numeracy",
        title: "Early Numeracy",
        icon: "calculator",
        description:
          "Exploring basic numbers, counting, sorting and simple patterns.",
      },
      {
        id: "pre-writing-skills",
        title: "Pre-Writing Skills",
        icon: "pencil",
        description:
          "Developing pencil control, tracing skills and hand-eye coordination.",
      },
      {
        id: "language-development",
        title: "Language Development",
        icon: "message-circle",
        description:
          "Expanding vocabulary, listening skills and verbal expression.",
      },
      {
        id: "logical-thinking",
        title: "Logical Thinking",
        icon: "puzzle",
        description:
          "Encouraging observation, problem-solving and curiosity through simple activities.",
      },
      {
        id: "social-emotional-development",
        title: "Social & Emotional Development",
        icon: "heart-handshake",
        description:
          "Building confidence, cooperation, independence and positive relationships.",
      },
    ],
    sessionsHeading: "Pre-Nursery Learning Sessions",
    sessions: [
      "Circle Time",
      "Alphabet Activities",
      "Number Recognition",
      "Storytelling",
      "Pattern Tracing",
      "Art & Craft",
      "Puzzle Activities",
      "Music & Rhymes",
      "Indoor & Outdoor Play",
    ],
    approvalNote:
      "Learning areas and activities are examples and should be confirmed with the school.",
  },
  faqs: {
    heading: "Frequently Asked Questions",
    description: "Find helpful answers about the Pre-Nursery Program.",
    items: [
      {
        id: "age-group",
        question: "What is the age group for the Pre-Nursery Program?",
        answer:
          "The Pre-Nursery Program is designed for children aged 2.5–3 years.",
      },
      {
        id: "learning",
        question: "What will my child learn in the Pre-Nursery Program?",
        answer:
          "The program encourages foundational learning through early literacy, number recognition, language development, pre-writing activities, creativity and social interaction.",
      },
      {
        id: "difference-from-play-group",
        question: "How is Pre-Nursery different from Play Group?",
        answer:
          "While Play Group focuses primarily on exploration and early social interaction, Pre-Nursery gradually introduces more structured learning experiences, foundational concepts and independent classroom activities.",
      },
      {
        id: "activities",
        question: "What activities are included in the Pre-Nursery Program?",
        answer:
          "Suggested activities include alphabet games, number activities, storytelling, pattern tracing, simple puzzles, music, art and craft, and group play.",
      },
      {
        id: "timings",
        question: "What are the timings of the Pre-Nursery Program?",
        answer:
          "Parents can contact Happy Bachpan School directly to confirm current program timings and availability.",
      },
      {
        id: "enrolment",
        question: "How can I enrol my child in the Pre-Nursery Program?",
        answer: `Parents can complete the admission enquiry form on the website or contact Happy Bachpan School at ${school.phoneDisplay} for admission-related information.`,
        link: { label: "Complete the admission enquiry form", href: "/contact" },
      },
    ],
  },
  relatedBlogs: {
    heading: "Helpful Reads for Parents",
    description:
      "Discover helpful tips and insights to support your child's growing curiosity, confidence and early learning journey.",
    items: [
      {
        id: "pre-nursery-readiness",
        title: "Preparing Your Child for Pre-Nursery",
        image:
          "/images/hero/Cheerful Preschool Portrait with Toy-Filled Classroom.png",
        imageAlt: "A smiling child in a preschool classroom.",
        description:
          "Simple ways to help your child transition comfortably into a more structured learning environment.",
        href: null,
      },
      {
        id: "letters-and-numbers",
        title: "Fun Ways to Introduce Letters and Numbers",
        image: "/images/hero/Cheerful Classroom Block Builder.png",
        imageAlt: "A young child exploring colourful building blocks.",
        description:
          "Discover playful activities that make early literacy and numeracy enjoyable for young children.",
        href: null,
      },
      {
        id: "pre-writing-through-play",
        title: "Developing Pre-Writing Skills Through Play",
        image: "/images/hero/Small Steps, Big Dreams.png",
        imageAlt: "A child practising early writing with a teacher.",
        description:
          "Explore creative activities that help children develop pencil control, coordination and early writing readiness.",
        href: null,
      },
    ],
  },
  seo: {
    title: "Pre-Nursery Program in Palam, Delhi | Happy Bachpan School",
    description:
      "Explore the Pre-Nursery Program at Happy Bachpan School in Palam, New Delhi, for children aged 2.5–3 years, encouraging early literacy, numeracy, creativity and confident learning.",
  },
};
