import { z } from "zod";

export const UpdateOrgSchema = z.object({
  guid: z.string().optional(),
  orgName: z
    .string()
    .min(1, "Partner Organization Name must be entered")
    .max(50, "Partner Organization Name must be less than 80 characters"),
  website: z.string().url().optional().or(z.literal("")),
  primaryContact: z.object({ value: z.string() }),
  tagRequestDTOS: z.object({
    guid: z.array(z.string()),
  }),
  address: z.object({
    guid: z.string(),
    address1: z.string().max(80, "Address 1 must be less than 80 characters"),
    address2: z.string().max(80, "Address 2 must be less than 80 characters"),
    city: z.string().max(30, "City must be less than 30 characters"),
    state: z.string().max(30, "State must be less than 30 characters"),
    country: z.string().max(30, "Country must be less than 30 characters"),
  }),
  assignedTo: z.object({ value: z.string() }),
});
