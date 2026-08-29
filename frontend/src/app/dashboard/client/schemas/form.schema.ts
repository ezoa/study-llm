import { z } from 'zod';

export const clientFormSchema = z.object({
  firstName: z.string().min(1, { message: "Prénom est requis" }),
  lastName: z.string().min(1, { message: "Nom de famille est requis" }),
  contact: z.string().min(10, { message: "Numéro de téléphone invalide" }),
  email: z.string().email({ message: "Email invalide" }).optional().or(z.literal("")),
  password: z.string().min(8, { message: "Le mot de passe doit contenir au moins 8 caractères" }).optional(),
  photo: z.string().optional(),
  enable: z.boolean().optional(),
})

export type ClientFormValues = z.infer<typeof clientFormSchema>;
