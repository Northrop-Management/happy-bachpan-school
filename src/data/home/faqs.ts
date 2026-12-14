import { school } from "@/data/school";
import type { FaqItem } from "@/types/home";

export const faqContent = {
  badge: "Frequently Asked Questions",
  title: "Questions families often ask",
  description: "A short guide to programs, care, tuition, and how to enquire.",
};

export const faqs: FaqItem[] = [
  {
    id: "age",
    question: "What is the admission age?",
    answer:
      "Programs are grouped from 1.5 years through kindergarten (4–6 years). Share your child's age when you call so the team can suggest a suitable group.",
  },
  {
    id: "programs",
    question: "Which programs are available?",
    answer:
      "Happy Bachpan offers Toddlers (1.5+ years), Play Group (1.5–2.5 years), Pre-Nursery (2.5–3 years), Nursery (3–4 years), and Kindergarten (4–6 years).",
  },
  {
    id: "daycare",
    question: "Is day care available?",
    answer:
      "Day care is offered with monthly and hourly options in a safe and hygienic setting, with nutritious food and personal care. Call the school to confirm current availability.",
  },
  {
    id: "tuition",
    question: "Do you offer tuition classes?",
    answer:
      "Tuition classes cover Nursery to Class 5, including Abacus and Vedic Maths. Call to ask about the current batch and timings.",
  },
  {
    id: "location",
    question: "Where is the school located?",
    answer: `${school.name} is at ${school.address.line}.`,
  },
  {
    id: "enquire",
    question: "How do I enquire for admission?",
    answer: `Submit the online Admission Enquiry form on any page or visit the Contact page to receive an instant email confirmation, or call ${school.phoneDisplay} to speak with the school team directly.`,
  },
];
