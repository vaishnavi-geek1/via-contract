import { z } from "zod";

export const UpdateOrgSchema = z.object({
  // guid: z.string().uuid(),
  orgName: z.string().min(1, "Organization Name must be entered").max(255),
  website: z.string().url().optional().or(z.literal("")),
  primaryContact: z.object({
    guid: z.string().uuid(),
    firstName: z.string().min(1, "First Name must be entered"),
    lastName: z.string().min(1, "Last Name must be entered"),
    email: z.string().email().min(1, "Email must be entered"),
    contactNumber: z.string().max(255),
    jobTitle: z.string().max(255),
    department: z.string().max(255),
  }),
  tagRequestDTOS: z.object({
    guid: z.array(z.string().uuid()),
  }),
  address: z.object({
    // guid: z.string().uuid(),
    address1: z.string(),
    address2: z.string(),
    city: z.string(),
    state: z.string(),
    country: z.string(),
  }),
  assignedTo: z.string().uuid().optional(),
});
