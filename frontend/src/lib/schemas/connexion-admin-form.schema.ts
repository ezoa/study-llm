import { z } from 'zod';

export const connexionAdminFormSchema = z.object({
  username: z.string().min(1, { message: "L'email est obligatoire" }),
  password: z.string().min(6, { message: "Le mot de passe doit contenir au moins 6 caractères" }),
});




export type ConnexionAdminFormValues = z.infer<typeof connexionAdminFormSchema>;
