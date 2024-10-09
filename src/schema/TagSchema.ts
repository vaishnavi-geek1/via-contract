import { z } from "zod";

export const TagSchema = z.object({
  name: z
    .string().trim()
    .min(1, "Tag name must be entered")
    .and(z.string().max(30, "Tag name must be less than 30 characters")),
  emoji: z.string().optional(),
  description: z
    .string()
    .min(0)
    .max(50, "Description must be less than 50 characters"),
  colorId: z.string().optional(),
});
