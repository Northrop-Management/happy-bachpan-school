import { z } from "zod";

export const enquirySchema = z.object({
  parentName: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(160, "Email is too long."),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a 10-digit Indian mobile number."),
  childAge: z.string().trim().min(1, "Please share your child's age.").max(50, "Please keep age under 50 characters."),
  program: z.string().trim().min(1, "Please choose a program.").max(100, "Invalid program selection."),
  message: z
    .string()
    .trim()
    .max(500, "Please keep the message under 500 characters.")
    .optional(),
  source: z.string().trim().max(120).optional(),
  website: z.string().max(200).optional(),
});

export type EnquiryValues = z.infer<typeof enquirySchema>;
