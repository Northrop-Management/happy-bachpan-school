import { siteConfig } from "@/config/site";

export const seo = {
  home: {
    title: siteConfig.title,
    description: siteConfig.description,
  },
  about: {
    title: "About Us",
    description:
      "Learn about Happy Bachpan School in Raj Nagar, Palam, New Delhi. A caring preschool where children play, learn, and grow.",
  },
  programs: {
    title: "Programs",
    description:
      "Explore Toddlers, Play Group, Pre-Nursery, Nursery, and Kindergarten at Happy Bachpan School in Palam, New Delhi.",
  },
  dayCare: {
    title: "Day Care",
    description:
      "Day care at Happy Bachpan School in Raj Nagar, Palam, with monthly and hourly options in a safe and hygienic setting.",
  },
  tuition: {
    title: "Tuition Classes",
    description:
      "Tuition at Happy Bachpan School from Nursery to Class 5, including Abacus and Vedic Maths. Call to confirm batches.",
  },
  facilities: {
    title: "Facilities",
    description:
      "Air-conditioned classrooms, CCTV, activity spaces, and a hygienic environment at Happy Bachpan School, Palam, New Delhi.",
  },
  gallery: {
    title: "School Gallery",
    description:
      "Browse classroom, play, celebration and school-space imagery from the Happy Bachpan School website in Palam, New Delhi.",
  },
  contact: {
    title: "Contact Us",
    description:
      "Contact Happy Bachpan School in Raj Nagar, Palam, New Delhi, to ask about programs, admissions or school visits.",
  },
  privacy: {
    title: "Privacy Policy",
    description:
      "How the Happy Bachpan School website handles the contact details you type into the enquiry form.",
  },
} as const;
