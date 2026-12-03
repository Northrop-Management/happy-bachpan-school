import type { ServiceOffering } from "@/types/home";

export const services: ServiceOffering[] = [
  {
    id: "day-care",
    title: "Day Care",
    summary:
      "A safe place for children who need care beyond the regular school day, with monthly and hourly options.",
    points: [
      "Monthly and hourly options",
      "Safe and hygienic environment",
      "Nutritious food and personal care",
    ],
    cta: { label: "Explore Day Care", href: "/day-care" },
    tone: "mint",
    scene: "care",
    icon: "baby",
    image: "/images/hero/Playful Classroom Learning With Colorful Toys (1).png",
    imageAlt: "Day care at Happy Bachpan",
  },
  {
    id: "tuition",
    title: "Tuition Classes",
    summary:
      "Support classes for children who need extra practice, from early years through Class 5.",
    points: ["Nursery to Class 5", "Abacus", "Vedic Maths"],
    cta: {
      label: "Enquire for Tuition",
      href: "/contact?program=Tuition+Classes",
    },
    tone: "butter",
    scene: "book",
    icon: "calculator",
    image: "/images/hero/Small Steps, Big Dreams.png",
    imageAlt: "Tuition class at Happy Bachpan",
  },
];

export function getService(id: string) {
  return services.find((service) => service.id === id);
}
