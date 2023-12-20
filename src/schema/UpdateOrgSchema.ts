import { z } from "zod";

export const UpdateOrgSchema = z.object({
  guid: z.string().optional(),
  orgName: z
    .string()
    .min(1, "Partner Organization Name must be entered")
    .max(50, "Partner Organization Name must be less than 50 characters"),
  website: z.string().url().optional().or(z.literal("")),
  primaryContact: z.object({
    value: z.string(),
  }),
  tagRequestDTOS: z.object({
    guid: z.array(z.string()),
  }),
  address: z.object({
    guid: z.string(),
    address1: z.string(),
    address2: z.string(),
    city: z.string(),
    state: z.string(),
    country: z.string(),
  }),
  assignedTo: z.object({ value: z.string() }),
});
