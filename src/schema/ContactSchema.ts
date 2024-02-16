import { z } from "zod";

export const ContactSchema = z.object({
  firstName: z.string().min(1, "First Name must be entered").max(255),
  lastName: z.string().min(1, "Last Name must be entered").max(255),
  email: z
    .string()
    .min(1, "Email must be entered")
    .max(255)
    .email("Invalid email address"),
  contactNumber: z.string().max(20).optional(),
  jobTitle: z.string().max(50).optional(),
  department: z.string().max(50).optional().or(z.null()),
});
