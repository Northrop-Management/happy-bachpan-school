import { school } from "@/data/school";
import type { ProgramFAQData } from "@/types/program";

export const facilitiesFaq: ProgramFAQData = {
  heading: "Frequently Asked Questions",
  description:
    "Find answers to common questions about our school facilities and learning environment.",
  items: [
    {
      id: "air-conditioned-classrooms",
      question: "Are the classrooms air-conditioned?",
      answer:
        "Yes, Happy Bachpan School offers fully air-conditioned classrooms to provide a comfortable learning environment.",
    },
    {
      id: "cctv-surveillance",
      question: "Does Happy Bachpan School have CCTV surveillance?",
      answer:
        "Yes, CCTV surveillance is available to support a safe and secure school environment.",
    },
    {
      id: "indoor-outdoor-activities",
      question: "Are indoor and outdoor activities available?",
      answer:
        "Yes, the school offers indoor and outdoor activities that encourage play, movement and exploration.",
    },
    {
      id: "learning-facilities",
      question: "What learning facilities are available at the school?",
      answer:
        "Happy Bachpan School offers a smart learning environment focused on engaging educational experiences and activity-based learning.",
    },
    {
      id: "hygienic-environment",
      question: "Does the school maintain a hygienic environment?",
      answer:
        "The school promotes a safe and hygienic environment for children's everyday learning and care.",
    },
    {
      id: "school-visits",
      question: "Can parents visit the school to explore its facilities?",
      answer: `Parents can contact Happy Bachpan School at ${school.phoneDisplay} to enquire about visiting the school and exploring its facilities.`,
      link: { label: "Contact the school", href: "/contact" },
    },
  ],
};
