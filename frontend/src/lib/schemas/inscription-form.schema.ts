import { z } from 'zod';

export const inscriptionFormSchema = z.object({
  firstName: z.string().min(1, { message: "Prénom est requis" }),
  lastName: z.string().min(1, { message: "Nom de famille est requis" }),
  contact: z.string().min(10, { message: "Numéro de téléphone invalide" }),
  email: z.string().optional(),
  password: z.string().min(6, { message: "Le mot de passe doit contenir au moins 6 caractères" }),
  confirmPassword: z.string().min(6, { message: "Confirmation du mot de passe requise" }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmPassword"],
});


export const confirmOtpFormSchema = z.object({
  otp: z.string().min(1, { message: "Le otp est requis" }).max(6, { message: "La taille max est de 6 caracteres" })
});


export const confirmAgencyFormSchema = z.object({
  agency: z.string().min(1, { message: "l'agence est obligatoire" })
});


export type ConfirmAgencyFormValues = z.infer<typeof confirmAgencyFormSchema>;
export type InscriptionFormValues = z.infer<typeof inscriptionFormSchema>;
export type ConfirmOtpFormValues = z.infer<typeof confirmOtpFormSchema>;
