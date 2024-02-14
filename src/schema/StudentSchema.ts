import { z } from "zod";

export const StudentSchema = z.object({
    balanceType: z.string({  required_error: "Balance Type must be entered"}),
    balanceValue: z.string({  required_error: "Balance Value must be entered"}),
    studentEntrySourceId:z.string().optional(), 
    studentInfo: z.object({
        firstName: z.string()
            .min(1, "First Name must be entered")
            .max(50, "First Name must be less than 50 characters"),
        lastName: z.string()
            .min(1, "First Name must be entered")
            .max(50, "First Name must be less than 50 characters"),
        email: z.string().min(1, "Email must be entered").email("Invalid email address"),
        studentId: z.string().optional(),
        primaryMajor: z.string().optional(),
        primaryMinor: z.string().optional(),
        gpa: z.string().optional(),
        homeCampus: z.string().optional(),
    }),
});
