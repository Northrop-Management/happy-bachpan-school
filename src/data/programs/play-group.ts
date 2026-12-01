import { school } from "@/data/school";
import type { ProgramData } from "@/types/program";

export const playGroupProgramData: ProgramData = {
  slug: "play-group",
  name: "Play Group",
  ageGroup: "1.5–2.5 Years",
  duration: "Contact School for Timings",
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Programs", href: "/programs" },
    { label: "Play Group", href: null },
  ],
  hero: {
    heading: "Play Group Program",
    tagline: "A World of Playful Possibilities.",
    description:
      "A joyful space for little minds to explore, discover, express themselves and build their first friendships.",
    image: "/images/programs/joyful-preschool-circle-time-white-bg.png",
    imageAlt: "Children and a teacher enjoying circle time at preschool.",
    leftDecoration: true,
  },
  overview: {
    heading: "About Our Play Group Program",
    paragraphs: [
      "The Play Group Program at Happy Bachpan School introduces young children to the excitement of learning through play, exploration and meaningful interactions. Designed for children aged 1.5–2.5 years, the program encourages curiosity, creativity and confidence in a warm and nurturing environment.",
      "Through engaging activities, storytelling, music and group play, children are encouraged to develop early communication, social interaction and motor skills. Every experience helps little learners discover the world around them while gradually becoming more independent and comfortable in a classroom setting.",
    ],
    image: "/images/hero/Playful Classroom Learning With Colorful Toys (1).png",
    imageAlt: "Children exploring colourful educational toys with a teacher.",
    background: "white",
  },
  curriculum: {
    heading: "Curriculum & Learning Areas",
    description:
      "Playful and meaningful learning experiences that nurture curiosity, creativity and essential early childhood skills.",
    areas: [
      {
        id: "language-development",
        title: "Language Development",
        icon: "message-circle",
        description:
          "Encouraging vocabulary, listening and simple verbal expression.",
      },
      {
        id: "social-interaction",
        title: "Social Interaction",
        icon: "users",
        description: "Developing friendships, sharing and positive interactions.",
      },
      {
        id: "motor-skill-development",
        title: "Motor Skill Development",
        icon: "footprints",
        description:
          "Improving movement, coordination and fine motor skills.",
      },
      {
        id: "colour-shape-recognition",
        title: "Colour & Shape Recognition",
        icon: "shapes",
        description:
          "Exploring familiar colours, shapes and everyday objects.",
      },
      {
        id: "early-numeracy",
        title: "Early Numeracy",
        icon: "blocks",
        description:
          "Introducing basic numbers, counting and sorting through play.",
      },
      {
        id: "exploration-based-learning",
        title: "Exploration-Based Learning",
        icon: "sprout",
        description:
          "Encouraging curiosity, discovery and creative thinking.",
      },
    ],
    sessionsHeading: "Play Group Learning Sessions",
    sessions: [
      "Circle Time",
      "Free Play",
      "Music & Rhymes",
      "Storytelling",
      "Colour & Shape Activities",
      "Number Time",
      "Art & Craft",
      "Indoor & Outdoor Play",
      "Group Activities",
    ],
    approvalNote:
      "Learning areas and activities are examples and should be confirmed with the school.",
  },
  faqs: {
    heading: "Frequently Asked Questions",
    description: "Find helpful answers about the Play Group Program.",
    items: [
      {
        id: "age-group",
        question: "What is the age group for the Play Group Program?",
        answer:
          "The Play Group Program is designed for children aged 1.5–2.5 years.",
      },
      {
        id: "learning",
        question: "What will my child learn in the Play Group Program?",
        answer:
          "The program encourages early language development, social interaction, motor skills, colour and shape recognition, and creative exploration through playful learning experiences.",
      },
      {
        id: "activities",
        question: "What activities are included in the Play Group Program?",
        answer:
          "Suggested activities include storytelling, music and rhymes, building blocks, art and craft, group play and colour and shape recognition activities.",
      },
      {
        id: "previous-experience",
        question: "Does my child need any previous preschool experience?",
        answer:
          "The program is intended to introduce young children to an early learning environment. Please contact the school for specific admission requirements.",
      },
      {
        id: "timings",
        question: "What are the timings of the Play Group Program?",
        answer:
          "Parents can contact Happy Bachpan School directly to confirm current program timings and availability.",
      },
      {
        id: "enrolment",
        question: "How can I enrol my child in the Play Group Program?",
        answer: `Parents can contact Happy Bachpan School at ${school.phoneDisplay} for admission-related information.`,
        link: { label: "Complete the admission enquiry form", href: "/contact" },
      },
    ],
  },
  relatedBlogs: {
    heading: "Helpful Reads for Parents",
    description:
      "Discover helpful tips and insights to support your child's playful learning journey.",
    items: [
      {
        id: "play-based-learning",
        title: "Why Play-Based Learning Matters",
        image: "/images/hero/Cheerful Classroom Block Builder.png",
        imageAlt: "A young child playing with colourful building blocks.",
        description:
          "Discover how everyday play supports creativity, curiosity and early childhood development.",
        href: null,
      },
      {
        id: "first-friendships",
        title: "Helping Your Child Build Their First Friendships",
        image: "/images/hero/Preschool Storytime With Smiles.png",
        imageAlt: "Children sharing a story with their teacher.",
        description:
          "Explore simple ways to encourage sharing, communication and positive social interactions.",
        href: null,
      },
      {
        id: "fun-learning-activities",
        title: "Fun Learning Activities for Young Children",
        image: "/images/hero/Happy Bachpan Classroom Crafts.png",
        imageAlt: "Children taking part in a creative classroom activity.",
        description:
          "Discover enjoyable activities that encourage exploration, creativity and early learning.",
        href: null,
      },
    ],
  },
  seo: {
    title: "Play Group Program in Palam, Delhi | Happy Bachpan School",
    description:
      "Explore the Play Group Program at Happy Bachpan School in Palam, New Delhi, for children aged 1.5–2.5 years, encouraging playful learning, creativity and early social skills.",
  },
};
