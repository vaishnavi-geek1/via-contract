import { z } from "zod";

export const StudentSchema = z.object({
    balanceType:'',
    studentEntrySourceId:'',
    studentInfo: z.object({
        firstName: z.string().min(1, "First Name must be entered"),
        lastName: z.string().min(1, "Last Name must be entered"),
        email: z.string().email().min(1, "Email must be entered"),
        studentId: "123456",
        primaryMajor: "Computer Science",
        primaryMinor: "Mathematics",
        gpa: "3.8",
        homeCampus: "Main Campus"
    }),
});
