import { z } from "zod";

export const ContractSchema = z.object({
  contractName: z.string().min(1, "Contract Name must be entered"),
  assignedTo: z.string().min(1, "Internal Assign must be entered"),
  contractType: z.string().min(1, "Contract Type must be entered"),
  // totalValue:  z.string().optional(),
  //inComingBalance: z.string().max(9, "Invalid value").optional(),
  // outGoingBalance: z.string().max(9, "Invalid value").optional(),
  totalValue:  z.coerce.number().int().min(0,"Invalid Value").optional(),
  inComingBalance: z.coerce.number().int().min(0).max(999999999,"Invalid Value").optional(),
  outGoingBalance: z.coerce.number().int().min(0).max(999999999,"Invalid Value").optional(),
});