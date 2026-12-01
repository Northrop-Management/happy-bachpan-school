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
      name: "Teacher Name",
      designation: "Academic Coordinator",
      image: "/images/about/6KXFHtf2z4DERnPu7YLhnqlaar83TZIejmjv4jTJ4u1oO4mDwI2L4uJizirmy1Z75AE87WzlrQI5voLJD_7_Nf-q0rIxXKn8XMgKOKiV8PVYfVbn5-x2D8kn6-vbvHOTYxCSsz1whiohq5ywJBepxt6JNoJJH37LblsLAbgiEPfS34D6mc66N6RwG_k69fI7.jpg",
      imageAlt: "Portrait to be added for the Academic Coordinator",
      introduction: "Teacher profile to be added by Happy Bachpan.",
    },
    {
      id: "school-principal",
      name: "Teacher Name",
      designation: "School Principal",
      image: "/images/about/hxwiG-xuqIn0_sCnwO2gy6TZJ-U506AXB_1Vkvte87K4Eofhpb2q18RybamUOVzu8nWa_OBm_O4dhCiYCYGQ7XQAJrfqGJIHUvPR5Kx8fngbruKADeQKUgNPCXvTWu4siMwpwQWtiwJBZ3gb-GmaHyBBoFFlwKAyjn6n-bhLvPd4sjO7BDb0.jpg",
      imageAlt: "Portrait to be added for the School Principal",
      introduction: "Teacher profile to be added by Happy Bachpan.",
    },
    {
      id: "early-years-educator",
      name: "Teacher Name",
      designation: "Early Years Educator",
      image: "/images/about/us5hWHmrZaM2YmQRQu-_K40BhbQqAVQeLgVLG0oux6KMT4M6QPfHt260C_213gAZ6w41HJCS7IE_WKSoteo_2hstqODgEVHhp7snbAsmeoo-dXVpZJjbNVbEhL9BHqnZD5thA6LaiJ-gCfcwr-C0OjUYDcuh6fqgQ1hnyhr4ygT51cQv6dKq.jpg",
      imageAlt: "Portrait to be added for the Early Years Educator",
      introduction: "Teacher profile to be added by Happy Bachpan.",
    },
    {
      id: "creative-educator",
      name: "Teacher Name",
      designation: "Creative Educator",
      image: "/images/about/1.jpg",
      imageAlt: "Portrait to be added for the Creative Educator",
      introduction: "Teacher profile to be added by Happy Bachpan.",
    },
  ] satisfies TeamMemberProfile[],
};
