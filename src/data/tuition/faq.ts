import { school } from "@/data/school";
import type { ProgramFAQData } from "@/types/program";

export const tuitionFaq: ProgramFAQData = {
  heading: "Frequently Asked Questions",
  description:
    "Find answers to common questions about our tuition classes and learning programs.",
  items: [
    {
      id: "classes-covered",
      question: "Which classes are covered under tuition at Happy Bachpan School?",
      answer:
        "Happy Bachpan School offers tuition classes from Nursery to Class 5.",
    },
    {
      id: "subjects",
      question: "What subjects are covered in the tuition classes?",
      answer:
        "Parents can contact the school to confirm the subjects available for their child's class and individual learning requirements.",
    },
    {
      id: "abacus-available",
      question: "Are Abacus classes available?",
      answer:
        "Yes, Happy Bachpan School offers Abacus classes. Please contact the school for eligibility, batch timings and availability.",
    },
    {
      id: "vedic-maths",
      question: "What is Vedic Maths?",
      answer:
        "Vedic Maths introduces mathematical techniques that can help simplify arithmetic calculations and encourage mental mathematics practice.",
    },
    {
      id: "abacus-benefits",
      question: "What are the benefits of Abacus learning?",
      answer:
        "Abacus activities can help children practise number recognition, arithmetic calculations, concentration and numerical understanding.",
    },
    {
      id: "timings-and-fees",
      question: "What are the tuition class timings and fees?",
      answer:
        "Please contact Happy Bachpan School directly to confirm current tuition timings, fees and batch availability.",
    },
    {
      id: "enrolment",
      question: "How can I enrol my child in tuition classes?",
      answer: `Parents can submit an enquiry through the website or contact Happy Bachpan School at ${school.phoneDisplay} for further information.`,
      link: {
        label: "Send a tuition enquiry",
        href: "/contact?program=Tuition+Classes",
      },
    },
  ],
};
