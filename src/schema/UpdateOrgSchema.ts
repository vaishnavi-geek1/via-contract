import { z } from "zod";

export const UpdateOrgSchema = z.object({
  guid: z.string().uuid(),
  orgName: z.string().min(1).max(255),
  website: z.string().url().max(255),
  primaryContact: z.object({
    guid: z.string().uuid(),
    firstName: z.string().min(1).max(255),
    lastName: z.string().min(1).max(255),
    email: z.string().email().max(255),
    contactNumber: z.string().max(255),
    jobTitle: z.string().max(255),
    department: z.string().max(255),
  }),
  tagRequestDTOS: z.object({
    guid: z.array(z.string().uuid()),
  }),
  address: z.object({
    guid: z.string().uuid(),
    address1: z.string(),
    address2: z.string(),
    city: z.string(),
    state: z.string(),
    country: z.string(),
  }),
  internalNote: z.object({
    content: z.string().optional(),
  }),
  assignedTo: z.string().uuid().optional(),
});
