import { z } from 'zod';

export const connexionFormSchema = z.object({
  username: z.string().min(1, { message: "Le numero de téléphone est obligatoire" }),
  password: z.string().min(6, { message: "Le mot de passe doit contenir au moins 6 caractères" }),
});




export type ConnexionFormValues = z.infer<typeof connexionFormSchema>;
