import type { ProgramFAQData } from "@/types/program";

export const dayCareFaq: ProgramFAQData = {
  heading: "Frequently Asked Questions",
  description:
    "Find answers to common questions about our day care services, flexible care options and your child's daily experiences.",
  items: [
    {
      id: "care-options",
      question: "What day care options are available at Happy Bachpan School?",
      answer:
        "Happy Bachpan School offers monthly and hourly day care options to accommodate the different childcare needs of families.",
    },
    {
      id: "hourly-care",
      question: "Can I enrol my child for only a few hours?",
      answer:
        "Yes, hourly day care is available for families who require childcare for shorter periods, subject to availability.",
    },
    {
      id: "timings",
      question: "What are the timings of the Day Care Program?",
      answer:
        "Please contact Happy Bachpan School directly to confirm current day care timings and availability.",
    },
    {
      id: "meals",
      question: "Is nutritious food provided during day care?",
      answer:
        "Happy Bachpan School offers nutritious food and personal care as part of its day care services. Parents can contact the school for meal details and discuss any specific dietary requirements.",
    },
    {
      id: "activities",
      question: "What activities are included in the Day Care Program?",
      answer:
        "The proposed daily routine includes creative activities, free play, learning experiences, meal times, rest and indoor and outdoor activities. Contact the school to confirm the current routine.",
    },
    {
      id: "care",
      question: "How does the school take care of my child during day care?",
      answer:
        "Our day care focuses on providing a safe and hygienic environment, personal attention and comfortable care for children.",
    },
    {
      id: "enrolment",
      question: "How can I enrol my child in the Day Care Program?",
      answer:
        "Parents can complete the existing admission enquiry form or contact Happy Bachpan School at 9999331064 to discuss day care options and availability.",
      link: { label: "Send an admission enquiry", href: "/contact?program=Day+Care" },
    },
  ],
};
