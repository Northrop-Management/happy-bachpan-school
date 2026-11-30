import { z } from "zod";

export const enquirySchema = z.object({
  parentName: z.string().trim().min(2, "Please enter your name."),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a 10-digit Indian mobile number."),
  childAge: z.string().trim().min(1, "Please share your child's age."),
  program: z.string().trim().min(1, "Please choose a program."),
  message: z
    .string()
    .trim()
    .max(500, "Please keep the message under 500 characters.")
    .optional(),
});

export type EnquiryValues = z.infer<typeof enquirySchema>;
