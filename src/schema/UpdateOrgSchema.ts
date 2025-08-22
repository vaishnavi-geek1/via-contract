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
  // primaryContact: z
  //   .object({ value: z.string().optional().or(z.literal("")) })
  //   .optional(),
primaryContact: z
  .object({
    value: z.string().optional().or(z.literal("")),
    label: z.string().optional(),
  })
  .nullable() 
  .optional(),
  // tagRequestDTOS: z.object({
  //   guid: z.array(z.string()),
  // }),
  tagRequestDTOS: z
  .object({
    guid: z.array(z.string()).optional(),
  })
  .optional(),
 address: z
  .object({
    guid: z.string().optional(),
    physicalAddress1: z.string().max(100).optional(),
    physicalAddress2: z.string().max(100).optional(),
    physicalAddressCity: z.string().max(50).optional(),
    physicalAddressState: z.string().max(50).optional(),
    physicalAddressCountry: z.string().max(50).optional(),
    physicalAddressPostalCode: z.string().optional(),
    mailingAddress1: z.string().max(100).optional(),
    mailingAddress2: z.string().max(100).optional(),
    mailingAddressCity: z.string().max(100).optional(),
    mailingAddressState: z.string().max(100).optional(),
    mailingAddressCountry: z.string().max(100).optional(),
    mailingAddressPostalCode: z.string().optional(),
    isMailingAddressSame: z.boolean().optional(),
  })
  .optional(),
  //assignedTo: z.object({ value: z.string().optional() }).optional(),
  assignedTo: z
  .object({ value: z.string().optional() })
  .nullable()
  .optional(),
});
