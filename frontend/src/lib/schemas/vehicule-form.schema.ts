import { z } from 'zod';

export const vehiculeFormSchema = z.object({
  marque: z.string().min(1, { message: "La marque est obligatoire" }),
  model: z.string().optional(),
  couleur: z.string().optional(),
  type: z.string().optional(),
  annee: z.string().optional(),
  immatriculation: z.string().optional(),
  places: z.string().optional(),
  acceptAnimal: z.boolean().optional(),
  coffreLarge: z.boolean().optional(),
  photo: z.string().optional(),
  photoCarteGrise: z.string().optional(),
});




export type VehiculeFormValues = z.infer<typeof vehiculeFormSchema>;
