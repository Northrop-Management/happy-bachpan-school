import type { Reason } from "@/types/home";

export const whyChooseUs = {
  badge: "Why Choose Us",
  title: "Care, play, and learning in one happy place",
  description:
    "Families choose Happy Bachpan for a warm classroom, attentive teachers, and a day built around children.",
  image: "/images/Happy Children’s Classroom Group Photo.png",
  imageAlt: "Children and teachers at Happy Bachpan",
  reasons: [
    {
      id: "holistic",
      title: "Holistic child development",
      text: "Learning, movement, creativity, and social time sit together in the day.",
    },
    {
      id: "safe",
      title: "Safe and nurturing environment",
      text: "Classrooms are planned as a secure, familiar place for young children.",
    },
    {
      id: "faculty",
      title: "Experienced and caring faculty",
      text: "Teachers stay close to the children and guide them with patience.",
    },
    {
      id: "activity",
      title: "Activity-based learning",
      text: "Children learn by doing, making, singing, and playing with friends.",
    },
    {
      id: "together",
      title: "Play, learn and grow together",
      text: "The school tagline is the rhythm of the classroom, not a slogan on the wall.",
    },
  ] satisfies Reason[],
};
