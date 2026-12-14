import { siteConfig } from "@/config/site";

export const seo = {
  home: {
    title: siteConfig.title,
    description: siteConfig.description,
  },
  about: {
    title: "About Happy Bachpan School in Palam, New Delhi",
    description:
      "Learn about Happy Bachpan School in Raj Nagar, Palam, New Delhi — our child-first philosophy, nurturing educators, holistic learning approach, and safe preschool campus.",
  },
  programs: {
    title: "Preschool Programs in Palam, Delhi (1.5–6 Years)",
    description:
      "Explore Toddlers (1.5+ yrs), Play Group, Pre-Nursery, Nursery, and Kindergarten programs at Happy Bachpan School near Palam Metro Station, New Delhi.",
  },
  gallery: {
    title: "School Gallery & Classroom Moments",
    description:
      "Browse real classroom activities, festival celebrations, art, play, and learning moments at Happy Bachpan School in Raj Nagar, Palam, New Delhi.",
  },
  contact: {
    title: "Contact & Admissions Enquiry in Palam, Delhi",
    description:
      "Contact Happy Bachpan School in Raj Nagar, Palam, New Delhi. Submit an online admission enquiry, call 9999331064, or get directions near Palam Metro Station Gate No. 2.",
  },
  privacy: {
    title: "Privacy Policy",
    description:
      "How Happy Bachpan School handles your admission and contact enquiry details submitted on this website.",
  },
} as const;
