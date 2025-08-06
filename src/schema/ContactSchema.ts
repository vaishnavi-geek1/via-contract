import { z } from "zod";

export const ContactSchema = z.object({
  title: z.string().optional(),
  firstName: z.string().trim().min(1, "First Name must be entered").max(255),
  lastName: z.string().trim().min(1, "Last Name must be entered").max(255),
  email: z
    .string()
    .min(1, "Email must be entered")
    .max(255)
    .email("Invalid email address"),
  contactNumber: z.string().max(20).optional(),
  jobTitle: z.string().trim().max(50).optional(),
  department: z.string().trim().max(50).optional().or(z.null()),
});
