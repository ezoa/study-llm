import { z } from 'zod';

export const agencyFormSchema =  z.object({
  title: z.string().min(1, { message: "Titre est requis" }),
  description: z.string().min(1, { message: "La description est requise" }),
  email: z.string().optional(),
  contact: z.string().optional(),
  address: z.string().optional(),
  establismentDate:  z.coerce.number().optional(),
  agencyType: z.enum(['AGENCY', 'PROMOTION', 'EXISTING']).optional(),
  promotionCompany: z.string().optional(),
  logo: z.string().optional(),
  banniere: z.string().optional(),
});

export type AgencyFormValues = z.infer<typeof agencyFormSchema>;
