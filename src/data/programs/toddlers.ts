import type { ProgramData } from "@/types/program";
import { school } from "@/data/school";

export const toddlersProgramData: ProgramData = {
  slug: "toddlers",
  name: "Toddlers",
  ageGroup: "1.5+ Years",
  duration: "Contact School for Timings",
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Programs", href: "/programs" },
    { label: "Toddlers", href: null },
  ],
  hero: {
    heading: "Toddlers Program",
    tagline: "Little Steps, Wonderful Discoveries.",
    description:
      "A gentle beginning filled with playful exploration, joyful experiences and nurturing care.",
    image: "/images/programs/joyful-preschool-circle-time-white-bg.png",
    imageAlt: "Young children and a teacher enjoying circle time together.",
    leftDecoration: true,
  },
  overview: {
    heading: "About Our Toddlers Program",
    paragraphs: [
      "The Toddlers Program at Happy Bachpan School introduces little ones to a joyful world of exploration and discovery. Designed for children aged 1.5 years and above, the program encourages early learning through sensory experiences, playful activities and nurturing interactions.",
      "In a warm and caring environment, children are encouraged to explore their surroundings, express themselves and gradually develop confidence, independence and essential early-life skills at their own pace.",
    ],
    image: "/images/hero/Playful Classroom Learning With Colorful Toys (1).png",
    imageAlt: "Young children exploring colourful stacking toys with a teacher.",
  },
  curriculum: {
    heading: "Curriculum & Learning Areas",
    description:
      "Meaningful early experiences that encourage little minds to explore, discover and grow.",
    areas: [
      {
        id: "sensory-exploration",
        title: "Sensory Exploration",
        icon: "hand",
        description: "Discovering colours, textures, sounds and everyday objects.",
      },
      {
        id: "early-communication",
        title: "Early Communication",
        icon: "message-circle",
        description: "Encouraging simple words, gestures and self-expression.",
      },
      {
        id: "motor-skills",
        title: "Motor Skill Development",
        icon: "footprints",
        description:
          "Developing coordination through movement and playful activities.",
      },
      {
        id: "social-interaction",
        title: "Social Interaction",
        icon: "users",
        description: "Building early connections through shared play.",
      },
      {
        id: "emotional-development",
        title: "Emotional Development",
        icon: "heart",
        description: "Encouraging emotional security and confidence.",
      },
      {
        id: "early-independence",
        title: "Early Independence",
        icon: "sprout",
        description:
          "Supporting small steps towards independence and curiosity.",
      },
    ],
    sessionsHeading: "Toddlers Learning Sessions",
    sessions: [
      "Sensory Play",
      "Circle Time",
      "Music & Rhymes",
      "Stacking Toys",
      "Picture Book Time",
      "Free Play",
      "Colour Exploration",
      "Movement Activities",
      "Creative Play",
    ],
    approvalNote:
      "Learning areas and activities are examples and should be confirmed with the school.",
  },
  faqs: {
    heading: "Frequently Asked Questions",
    description: "Find helpful answers about the Toddlers Program.",
    items: [
      {
        id: "age-group",
        question: "What is the age group for the Toddlers Program?",
        answer:
          "The Toddlers Program is designed for children aged 1.5 years and above.",
      },
      {
        id: "learning",
        question: "What will my child learn in the Toddlers Program?",
        answer:
          "The program focuses on early communication, sensory exploration, movement, social interaction and building confidence through age-appropriate play.",
      },
      {
        id: "activities",
        question: "What activities are included in the Toddlers Program?",
        answer:
          "Suggested activities include sensory play, music, rhymes, stacking toys, picture books and movement-based activities.",
      },
      {
        id: "timings",
        question: "What are the timings of the Toddlers Program?",
        answer:
          "Please contact Happy Bachpan School directly for current program timings and availability.",
      },
      {
        id: "enrolment",
        question: "How can I enrol my child in the Toddlers Program?",
        answer:
          `Parents can contact Happy Bachpan School or call ${school.phoneDisplay} for admission-related information.`,
        link: { label: "Send an admission enquiry", href: "/contact" },
      },
    ],
  },
  relatedBlogs: {
    heading: "Helpful Reads for Parents",
    description:
      "Explore useful tips and insights to support your little one's early learning journey.",
    items: [
      {
        id: "sensory-play",
        title: "Why Sensory Play Matters for Toddlers",
        image: "/images/hero/Cheerful Ring-Stacking Playtime.png",
        imageAlt: "A toddler exploring colourful stacking rings.",
        description:
          "Discover how sensory activities support early childhood development.",
        href: null,
      },
      {
        id: "preschool-preparation",
        title: "Preparing Your Toddler for Preschool",
        image: "/images/hero/Small Steps, Big Dreams.png",
        imageAlt: "A child learning with a teacher in a welcoming classroom.",
        description:
          "Simple ways to make your child's first learning experience comfortable and joyful.",
        href: null,
      },
      {
        id: "everyday-play",
        title: "Building Confidence Through Everyday Play",
        image: "/images/hero/Cheerful Classroom Block Builder.png",
        imageAlt: "A young child playing with colourful building blocks.",
        description:
          "Explore how playful experiences encourage curiosity and confidence.",
        href: null,
      },
    ],
  },
  seo: {
    title: "Toddlers Program in Palam, Delhi | Happy Bachpan School",
    description:
      "Explore the Toddlers Program at Happy Bachpan School in Palam, New Delhi, for children aged 1.5 years and above, with playful early learning and nurturing care.",
  },
};
