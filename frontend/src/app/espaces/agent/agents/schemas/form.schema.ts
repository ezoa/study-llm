import { z } from 'zod';

export const agentFormSchema = z.object({
  firstName: z.string().min(1, { message: "Prénom est requis" }),
  lastName: z.string().min(1, { message: "Nom de famille est requis" }),
  contact: z.string().min(10, { message: "Numéro de téléphone invalide" }),
  email: z.string().email({ message: "Email invalide" }).optional().or(z.literal("")),
  password: z.string().optional(),
  confirmPassword: z.string().optional(),
  experience: z.string().optional(),
  specializations: z.array(z.string()).optional(),
}).refine((data) => {
  // Only validate password if it's provided (for new agents)
  if (data.password && data.password.length > 0) {
    // Check minimum length
    if (data.password.length < 8) {
      return false;
    }
    // Check if passwords match
    return data.password === data.confirmPassword;
  }
  return true;
}, {
  message: "Le mot de passe doit contenir au moins 8 caractères et les mots de passe doivent correspondre",
  path: ["password"],
});

export type AgentFormValues = z.infer<typeof agentFormSchema>; 