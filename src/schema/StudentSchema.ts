import { z } from "zod";

export const StudentSchema = z.object({
  balanceType: z.string({ required_error: "Balance Type must be entered" }),
  balanceValue: z.string({ required_error: "Balance Value must be entered" }),
  studentEntrySourceId: z.string().optional(),
  studentInfo: z.object({
    firstName: z.string().min(1, "First Name must be entered").max(50),
    lastName: z.string().min(1, "First Name must be entered").max(50),
    email: z
      .string()
      .min(1, "Email must be entered")
      .max(50)
      .email("Invalid email address"),
    studentId: z.string().optional(),
    primaryMajor: z.string().max(255).optional(),
    primaryMinor: z.string().max(255).optional(),
    gpa: z.string().max(50).optional(),
    homeCampus: z.string().max(255).optional(),
  }),
});
