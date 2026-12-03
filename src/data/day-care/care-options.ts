import type { DayCareOptionsContent } from "@/types/day-care";

export const dayCareOptions: DayCareOptionsContent = {
  heading: "Flexible Care for Every Family",
  enquiryProgram: "Day Care",
  items: [
    {
      id: "monthly-care",
      title: "Monthly Care",
      icon: "calendar-days",
      theme: "green",
      description:
        "Consistent day care support for families looking for regular childcare throughout the month.",
      buttonLabel: "Enquire Now",
      enquiryType: "monthly-care",
    },
    {
      id: "hourly-care",
      title: "Hourly Care",
      icon: "clock",
      theme: "yellow",
      description:
        "Flexible childcare for a few hours, designed around your family's individual needs.",
      buttonLabel: "Enquire Now",
      enquiryType: "hourly-care",
    },
  ],
};
