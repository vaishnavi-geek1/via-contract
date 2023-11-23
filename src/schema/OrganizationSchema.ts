import { z } from "zod";

export const OrganizationSchema = z.object({
  orgName: z.string().min(1, "Partner Organization Name must be entered"),
  website: z.string().url().optional().or(z.literal('')),
  primaryContactDTO: z.object({
    firstName: z.string(),
    lastName: z.string(),
    email: z.string().email().optional().or(z.literal('')),
    contactNumber: z.string(),
  }),
  addressDTO: z.object({
    address1: z.string(),
    address2: z.string(),
    city: z.string(),
    state: z.string(),
    country: z.string(),
  }),
  tags: z.array(z.object({ guid: z.string() })).optional(),
  internalNote: z.object({
    content: z.string(),
  }),
});
