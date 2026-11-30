import { programs } from "@/data/programs";
import type { NavItem } from "@/types/school";

export const admissionCta = {
  label: "Admission Enquiry",
  href: "/contact",
} as const;

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Programs",
    href: "/programs",
    children: programs.map((program) => ({
      label: program.name,
      href: `/programs/${program.slug}`,
      description: program.ageLabel,
    })),
  },
  { label: "Day Care", href: "/day-care" },
  { label: "Tuition", href: "/tuition" },
  { label: "Facilities", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];
