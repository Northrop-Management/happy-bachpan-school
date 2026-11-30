import type { Program } from "@/types/program";

export const programs: Program[] = [
  {
    slug: "toddlers",
    name: "Toddlers",
    ageLabel: "1.5+ Years",
    summary: "A gentle start with sensory play, songs, and caring routines.",
    description:
      "Toddlers are welcomed into a calm classroom where they explore textures, sounds, and simple play with a familiar adult nearby.",
    highlights: ["Sensory play", "Songs and rhymes", "Settling-in care"],
    tone: "blush",
    art: "rings",
    image: "/images/hero/Cheerful Ring-Stacking Playtime.png",
    imageAlt: "Toddlers program",
  },
  {
    slug: "play-group",
    name: "Play Group",
    ageLabel: "1.5–2.5 Years",
    summary: "Play that builds sharing, language, and the joy of being together.",
    description:
      "Play Group uses stories, music, and hands-on play to help children settle into school and enjoy time with friends.",
    highlights: ["Social play", "Stories and music", "Early routines"],
    tone: "butter",
    art: "blocks",
    image: "/images/hero/Cheerful Preschool Portrait with Toy-Filled Classroom.png",
    imageAlt: "Play Group program",
  },
  {
    slug: "pre-nursery",
    name: "Pre-Nursery",
    ageLabel: "2.5–3 Years",
    summary: "Guided play that introduces language, numbers, and creativity.",
    description:
      "Pre-Nursery keeps learning playful while children practise listening, speaking, counting, and making things with their hands.",
    highlights: ["Language play", "Early numbers", "Creative making"],
    tone: "sky",
    art: "book",
    image: "/images/hero/Cheerful Classroom Block Builder.png",
    imageAlt: "Pre-Nursery program",
  },
  {
    slug: "nursery",
    name: "Nursery",
    ageLabel: "3–4 Years",
    summary: "Foundations for literacy, numeracy, and confident expression.",
    description:
      "Nursery children learn through activity, conversation, and classroom routines that prepare them for the next step at school.",
    highlights: ["Early literacy", "Numeracy play", "Expression"],
    tone: "lilac",
    art: "paint",
    image: "/images/hero/about-girl.png",
    imageAlt: "Nursery program",
  },
  {
    slug: "kindergarten",
    name: "Kindergarten",
    ageLabel: "4–6 Years",
    summary: "School readiness through curiosity, collaboration, and care.",
    description:
      "Kindergarten brings together play and structured learning so children grow more independent, curious, and ready for primary school.",
    highlights: ["School readiness", "Collaboration", "Independent habits"],
    tone: "mint",
    art: "abacus",
    image: "/images/hero/Happy Classroom Coloring Time.png",
    imageAlt: "Kindergarten program",
  },
];

export function getProgram(slug: string) {
  return programs.find((program) => program.slug === slug);
}
