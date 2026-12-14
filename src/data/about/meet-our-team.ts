export interface TeamMemberProfile {
  id: string;
  name: string;
  designation: string;
  image: string | null;
  imageAlt: string;
  introduction: string;
  qualification?: string;
  yearsOfExperience?: number;
}

export const meetOurTeamContent = {
  eyebrow: "The Heart of Happy Bachpan",
  titleLead: "Wonderful People.",
  titleEmphasis: "Beautiful Beginnings.",
  description: "Together, we nurture a happier childhood.",
  members: [
    {
      id: "academic-coordinator",
      name: "Academic Leadership",
      designation: "Academic Coordinator",
      image: "/images/about/team-academic-coordinator.webp",
      imageAlt: "Academic Coordinator guiding early years curriculum at Happy Bachpan School",
      introduction: "Guides age-appropriate early learning plans, classroom routines, and joyful milestones.",
    },
    {
      id: "school-principal",
      name: "Campus Leadership",
      designation: "School Principal",
      image: "/images/about/team-school-principal.webp",
      imageAlt: "School Principal at Happy Bachpan School",
      introduction: "Leads a warm, child-first school culture and partners closely with families.",
    },
    {
      id: "early-years-educator",
      name: "Early Years Faculty",
      designation: "Early Years Educator",
      image: "/images/about/team-early-years-educator.webp",
      imageAlt: "Early Years Educator working with preschool learners",
      introduction: "Nurtures curiosity, language, and gentle settling-in routines for young learners.",
    },
    {
      id: "creative-educator",
      name: "Activity Faculty",
      designation: "Creative Educator",
      image: "/images/about/team-creative-educator.webp",
      imageAlt: "Creative Educator leading art and play-based classroom activities",
      introduction: "Sparks imagination through storytelling, music, art, and hands-on discovery.",
    },
  ] satisfies TeamMemberProfile[],
};
