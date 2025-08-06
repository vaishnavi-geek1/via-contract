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
  sameAsPhysical: z.boolean().optional(),
  primaryContactDTO: z.object({
    firstName: z.string().min(1, "First Name must be entered"),
    lastName: z.string().min(1, "Last Name must be entered"),
    email: z
      .string()
      .min(1, "Email must be entered")
      .email("Invalid email address"),
    contactNumber: z.string(),
    jobTitle: z.string(),
  }),
  mailingAddressDTO: z.object({
    address1: z.string().optional(),
    address2: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    country: z.string().optional(),
    postalCode: z.string().optional(),
  }).optional(),
  addressDTO: z.object({
    address1: z.string().max(100),
    address2: z.string().max(100),
    city: z.string().max(50),
    state: z.string().max(50),
    country: z.string().max(50),
    postalCode: z.string()
  }),
  tags: z
    .object({
      guid: z.array(z.string()),
    })
    .optional(),
  internalNote: z.object({
    content: z.string().optional(),
  }),
});
