import type { AdmissionStep } from "@/types/home";

export const admissionContent = {
  badge: "Admission Process",
  title: "A simple way to begin",
  description:
    "These four steps are a proposed journey for families. Please confirm the current process with the school when you enquire.",
  note: "Proposed steps, pending confirmation from school management.",
  cta: { label: "Admission Enquiry", href: "/contact" },
};

export const admissionSteps: AdmissionStep[] = [
  {
    id: "enquire",
    title: "Enquire",
    description: "Call the school or share your details on the contact page.",
  },
  {
    id: "visit",
    title: "Visit the School",
    description: "Walk through the classrooms and see the setting for yourself.",
  },
  {
    id: "meet",
    title: "Meet Our Team",
    description: "Talk with the team about your child, the program, and the day.",
  },
  {
    id: "enroll",
    title: "Enroll",
    description: "Complete admission once the school confirms the place and process.",
  },
];
