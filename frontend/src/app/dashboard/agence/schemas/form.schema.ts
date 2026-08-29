import { z } from 'zod';

export const agencyFormSchema = z.object({
  title: z.string().min(1, { message: "Le nom est requis" }),
  email: z.string().optional(),
  contact: z.string().optional(),
  address: z.string().optional(),
  isActive: z.coerce.boolean().optional(),
  description: z.string().optional(),
  establismentDate: z.coerce.number().optional(),
  agencyType: z.enum(['AGENCY', 'PROMOTION', 'EXISTING']).optional(),
  promotionCompany: z.string().optional(),
})

export type AgencyFormValues = z.infer<typeof agencyFormSchema>;
