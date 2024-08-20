import { z } from "zod";

export const ContractSchema = z.object({
  // contractName: z.string().min(1, "Contract name is required").max(50),
  contractName: z.string().min(1, "Contract name is required").max(50000),
  assignedTo: z.string({ required_error: "Internal assign is required" }),
  contractType: z.string({ required_error: "Contract type is required" }),
  totalValue: z.coerce.number().int().min(0, "Invalid Value").optional(),
  inComingBalance: z.coerce
    .number()
    .int()
    .min(0)
    .max(999999999, "Invalid Value")
    .optional(),
  outGoingBalance: z.coerce
    .number()
    .int()
    .min(0)
    .max(999999999, "Invalid Value")
    .optional(),
});