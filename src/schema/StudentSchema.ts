import { z } from "zod";

export const StudentSchema = z.object({
    balanceType:z.string().optional(),
    //balanceType: z.string().min(1, "Please Select balance type"),
    studentEntrySourceId:z.string().optional(), 
    studentInfo: z.object({
        firstName: z.string().min(1, "First Name must be entered"),
        lastName: z.string().min(1, "Last Name must be entered"),
        email: z.string().email().min(1, "Email must be entered"),
        studentId: z.string().optional(),
        primaryMajor: z.string().optional(),
        primaryMinor: z.string().optional(),
        gpa: z.string().optional(),
        homeCampus: z.string().optional(),
    }),
});
