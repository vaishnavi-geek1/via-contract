import { z } from "zod";

export const UpdateOrgSchema = z.object({
  guid: z.string().optional(),
  orgName: z
    .string()
    .min(1, "Partner Organization Name must be entered")
    .max(50),
  website: z.string().max(255).url().optional().or(z.literal("")),
  primaryContact: z.object({ value: z.string() }),
  tagRequestDTOS: z.object({
    guid: z.array(z.string()),
  }),
  address: z.object({
    guid: z.string(),
    address1: z.string().max(100),
    address2: z.string().max(100),
    city: z.string().max(50),
    state: z.string().max(50),
    country: z.string().max(50),
  }),
  assignedTo: z.object({ value: z.string().optional() }).optional(),
});
