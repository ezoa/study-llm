import { z } from 'zod';


export const inscriptionAgencyFormSchema = z.object({
  
  // Agency fields
  title: z.string().min(1, { message: "Le nom de l'agence est requis" }),
  description: z.string().optional(),
  agencyContact: z.string().min(10, { message: "Numéro de téléphone de l'agence invalide" }).optional(),
  agencyEmail: z.string().email({ message: "Email de l'agence invalide" }).optional(),
  establismentDate: z.coerce.number().optional(),
  
  // Adhesion field
});



export const inscriptionAgencyUserFormSchema = z.object({
  // User fields
  firstName: z.string().min(1, { message: "Prénom est requis" }),
  lastName: z.string().min(1, { message: "Nom de famille est requis" }),
  contact: z.string().min(10, { message: "Numéro de téléphone invalide" }),
  email: z.string().email({ message: "Email invalide" }).optional(),
  password: z.string().min(6, { message: "Le mot de passe doit contenir au moins 6 caractères" }),
  confirmPassword: z.string().min(6, { message: "Confirmation du mot de passe requise" }),
  // Adhesion field
}).refine((data) => data.password === data.confirmPassword, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmPassword"],
});




export type InscriptionAgencyFormValues = z.infer<typeof inscriptionAgencyFormSchema>;

export type InscriptionAgencyUserFormValues = z.infer<typeof inscriptionAgencyUserFormSchema>;
