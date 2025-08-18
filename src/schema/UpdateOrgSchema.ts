import { z } from "zod";
const urlRegex = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/[^\s]*)?$/i;

export const UpdateOrgSchema = z.object({
  guid: z.string().optional(),
  orgName: z
    .string()
    .min(1, "Partner Organization Name must be entered")
    .max(50),
  // website: z.string().max(255).url().optional().or(z.literal("")),
  // otherUrl: z.string().max(255).url().optional().or(z.literal("")),
  website: z
  .string()
  .max(255, "URL must be 255 characters or less")
  .refine(
    (val) => !val || urlRegex.test(val),
    { message: "Invalid website URL" }
  )
  .optional(),
  
otherUrl: z
  .string()
  .max(255, "URL must be 255 characters or less")
  .refine(
    (val) => !val || urlRegex.test(val),
    { message: "Invalid other URL" }
  )
  .optional(),
  primaryContact: z
    .object({ value: z.string().optional().or(z.literal("")) })
    .optional(),
  tagRequestDTOS: z.object({
    guid: z.array(z.string()),
  }),
  address: z.object({
    guid: z.string(),
    physicalAddress1: z.string().max(100),
    physicalAddress2: z.string().max(100),
    physicalAddressCity: z.string().max(50),
    physicalAddressState: z.string().max(50),
    physicalAddressCountry: z.string().max(50),
    physicalAddressPostalCode: z.string(),
    mailingAddress1: z.string().max(100),
    mailingAddress2: z.string().max(100),
    mailingAddressCity: z.string().max(100),
    mailingAddressState: z.string().max(100),
    mailingAddressCountry: z.string().max(100),
    mailingAddressPostalCode:  z.string(),
    isMailingAddressSame: z.boolean().optional(),
  }),
  assignedTo: z.object({ value: z.string().optional() }).optional(),
});
