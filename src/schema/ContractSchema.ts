import { z } from "zod";

export const ContractSchema = z.object({
  contractName: z.string().min(1, "Contract Name must be entered"),
  //contractEffectiveDate: z.string().min(1, "Effective Date must be entered"),
  assignedTo: z.string().min(1, "Internal Assign must be entered"),
  contractType: z.string().min(1, "Contract Type must be entered"),
  //associatePartnerOrg: z.string().min(1, "Associate Partner must be entered"),
  
  // partnerOrganizationDetails: z.object({
  //   partnerOrgId: z.string().min(1, "Partner id must be entered"),
  //   primaryContactPersonId: z.string().min(1, "Contact Person id must be entered"),
  // }),

  totalValue:  z.string().optional(),
  inComingBalance:  z.string().optional(),
  outGoingBalance:  z.string().optional(),
});