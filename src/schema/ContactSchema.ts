import { z } from "zod";

export const ContactSchema = z.object({
  firstName: z
    .string()
    .min(1, "First Name must be entered")
    .max(50, "First Name must be less than 50 characters"),
  lastName: z
    .string()
    .min(1, "Last Name must be entered")
    .max(50, "Last Name must be less than 50 characters"),
  email: z
    .string()
    .min(1, "Email must be entered")
    .email("Invalid email address"),
  contactNumber: z.string().optional(),
  jobTitle: z.string().optional(),
  department: z.string().optional().or(z.null()),
});
