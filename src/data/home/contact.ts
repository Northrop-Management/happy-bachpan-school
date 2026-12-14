import { school } from "@/data/school";
import { programs } from "@/data/programs";
import { services } from "@/data/home/services";

const interestOptions = [
  ...programs.map((program) => program.name),
  ...services.map((service) => service.title),
  "Not sure yet",
];

export function enquiryOptions() {
  return interestOptions;
}

export const contactIntro = {
  title: "Admission Enquiry",
  description: `Call ${school.phoneDisplay} or submit your details below. You'll receive a confirmation email and our team will follow up shortly.`,
};
