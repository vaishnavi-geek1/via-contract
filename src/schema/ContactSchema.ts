import { z } from "zod";

export const ContactSchema = z.object({
  firstName: z.string().min(1, "First Name must be entered"),
  lastName: z.string().min(1, "Last Name must be entered"),
  email: z.string().email().min(1, "Email must be entered"),
  contactNumber: z.string().optional(),
  jobTitle: z.string().optional(),
  department: z.string().optional().or(z.null()),
});
