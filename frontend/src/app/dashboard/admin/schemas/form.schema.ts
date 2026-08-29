import { z } from 'zod';

export const adminFormSchema = z.object({
  firstName: z.string().min(1, { message: "Prénom est requis" }),
  lastName: z.string().min(1, { message: "Nom de famille est requis" }),
  contact: z.string().optional(),
  email: z.string().email(),
  password: z.string().min(8, { message: "Le mot de passe doit contenir au moins 8 caractères" }),
})


export type AdminFormValues = z.infer<typeof adminFormSchema>;
