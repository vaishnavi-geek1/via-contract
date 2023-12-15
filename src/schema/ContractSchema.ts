import { z } from "zod";

export const ContractSchema = z.object({
  contractName: z.string().min(1, "Contract Name must be entered"),
  assignedTo: z.string().min(1, "Internal Assign must be entered"),
  contractType: z.string().min(1, "Contract Type must be entered"),
  totalValue:  z.string().optional(),
  // inComingBalance:  z.string().optional(),
  //inComingBalance: z.string().refine(v => { let n = Number(v); return !isNaN(n) && v?.length > 0}, {message: "Invalid number"}),
  inComingBalance: z.preprocess((x) => (x ? x : undefined), z.coerce.number().int().min(0).max(999999999).optional()),
  outGoingBalance:  z.preprocess((x) => (x ? x : undefined), z.coerce.number().int().min(0).max(999999999).optional()),
  // inComingBalance: z.number().max(999999999, "Invalid").optional(),
  // outGoingBalance: z.number().max(999999999, "Invalid").optional(),
});