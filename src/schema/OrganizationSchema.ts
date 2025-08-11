import { z } from "zod";

export const OrganizationSchema = z.object({
  orgName: z
    .string()
    .min(1, "Partner Organization Name must be entered")
    .max(50),
  assignedTo: z.string().optional().or(z.literal("")),
  website: z
    .string()
    .max(255)
    // .url("Invalid URL")
    .regex(
      new RegExp(
        /^(?:https?:\/\/(?:www\.)?|www\.)[a-z0-9]+(?:[-.][a-z0-9]+)*\.[a-z]{2,5}(?::[0-9]{1,5})?(?:\/\S*)?$/
      ),
      "Invalid URL"
    )
    .or(z.literal("")),
  otherUrl: z.string().optional(),
  primaryContactDTO: z
  .object({
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    email: z.string().optional(),
    contactNumber: z.string().optional(),
    jobTitle: z.string().optional(),
  })
  .optional(),
  addressDTO: z.object({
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
    mailingAddressPostalCode: z.string(),
    isMailingAddressSame: z.boolean().optional(),
  }),
  phoneNumber: z.string().optional(),
  // tags: z
  //   .object({
  //     guid: z.array(z.string()),
  //   })
  //   .optional(),
  // internalNote: z.object({
  //   content: z.string().optional(),
  // }),
});
