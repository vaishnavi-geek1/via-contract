import { z } from "zod";

export const OrganizationSchema = z.object({
  orgName: z
    .string()
    .min(1, "Partner Organization Name must be entered")
    .max(50, "Partner Organization Name must be less than 50 characters"),
  assignedTo: z.string().optional().or(z.literal("")),
  website: z
    .string()
    // .url("Invalid URL")
    .regex(
      new RegExp(
        /^(?:https?:\/\/(?:www\.)?|www\.)[a-z0-9]+(?:[-.][a-z0-9]+)*\.[a-z]{2,5}(?::[0-9]{1,5})?(?:\/\S*)?$/
      ),
      "Invalid URL"
    )
    .or(z.literal("")),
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
  addressDTO: z.object({
    address1: z.string(),
    address2: z.string(),
    city: z.string(),
    state: z.string(),
    country: z.string(),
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
