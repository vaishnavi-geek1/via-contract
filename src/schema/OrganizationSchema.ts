import { z } from "zod";

export const OrganizationSchema = z.object({
  orgName: z.string().min(1, "Partner Organization Name must be entered"),
  assignedTo: z.string().min(1, "Partner Organization must be assigned"),
  website: z.string().url().optional().or(z.literal("")),
  primaryContactDTO: z.object({
    firstName: z.string().min(1, "First Name must be entered"),
    lastName: z.string().min(1, "Last Name must be entered"),
    email: z.string().email().min(1, "Email must be entered"),
    contactNumber: z.string(),
    jobTitle: z.string(),
  }),
  addressDTO: z.object({
    address1: z.string(),
    address2: z.string(),
    city: z.string(),
    state: z.string(),
    country: z.string(),
  }),
  tags: z.object({
    guid: z.array(z.string()),
  }).optional(),
  internalNote: z.object({
    content: z.string().optional(),
  }),
});
