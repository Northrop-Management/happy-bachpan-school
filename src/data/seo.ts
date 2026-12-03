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
