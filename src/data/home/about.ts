import type { AboutContent } from "@/types/home";

export const aboutContent: AboutContent = {
  badge: "About Happy Bachpan",
  title: "A Happy Beginning for Every Child",
  titleLead: "A Happy Beginning for",
  titleEmphasis: "Every Child",
  summary:
    "Happy Bachpan School creates a caring and engaging environment where children learn through play, creativity and meaningful experiences.",
  points: ["Nurturing care", "Early learning focus", "All-round development"],
  paragraphs: [
    "Happy Bachpan School is a preschool in Raj Nagar, Palam, near Palam Metro Station Gate No. 2 in New Delhi.",
    "Children spend the day in a warm setting shaped by play, early learning, and individual care. Families can explore age-wise programs, day care, and tuition with the school team.",
  ],
  images: [
    {
      src: "/images/WhatsApp Image 2026-12-03 at 9.31.05 AM.jpeg",
      alt: "Happy children in green and yellow school uniforms",
      shape: "blob",
      aspect: "aspect-[4/5]",
    },
    {
      src: "/images/hero/about-painting-boy.png",
      alt: "Children enjoying a creative learning activity",
      shape: "rounded",
      aspect: "aspect-square",
    },
    {
      src: "/images/hero/about-children-group.png",
      alt: "A group of happy children smiling together",
      shape: "rounded",
      aspect: "aspect-[4/3]",
    },
  ],
  cta: { label: "Know More About Us", href: "/about" },
};
