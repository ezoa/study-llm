import { z } from 'zod';

export const ownerFormSchema = z.object({
  firstName: z.string().min(1, { message: "Prénom est requis" }),
  lastName: z.string().min(1, { message: "Nom de famille est requis" }),
  contact: z.string().min(10, { message: "Numéro de téléphone invalide" }),
  email: z.string().optional(),
  password: z.string().min(8, { message: "Le mot de passe doit contenir au moins 8 caractères" }),
  agency: z.string().optional(),
  userType: z.string().optional(),
  agencyStatus: z.string().optional(),
})

export type OwnerFormValues = z.infer<typeof ownerFormSchema>;
