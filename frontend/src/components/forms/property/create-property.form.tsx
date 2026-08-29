import * as z from "zod";

// Schéma de validation pour le formulaire de propriété
export const propertyFormSchema = z.object({
  nom: z.string().min(3, "Le nom doit contenir au moins 3 caractères"),
  description: z.string().min(10, "La description doit contenir au moins 10 caractères"),
  typePropriete: z.string().min(1, "Veuillez sélectionner un type de propriété"),
  nombreChambres: z.number().min(0, "Le nombre de chambres doit être positif"),
  nombreSallesBain: z.number().min(0, "Le nombre de salles de bain doit être positif"),
  nombreSallesDouche: z.number().min(0, "Le nombre de salles de douche doit être positif"),
  nombreParking: z.number().min(0, "Le nombre de places de parking doit être positif"),
  contientPiscine: z.boolean().default(false),
  contientJacuzzi: z.boolean().default(false),
  surfaceHabitable: z.number().min(1, "La surface habitable doit être supérieure à 0"),
  surfaceTotale: z.number().min(1, "La surface totale doit être supérieure à 0"),
  anneeConstruction: z.number().min(1800, "L'année de construction doit être valide"),
  nombreNiveaux: z.number().min(1, "Le nombre de niveaux doit être supérieur à 0"),
  commodites: z.array(z.string()).default([]),
  contents: z.array(z.string()).min(1, "Au moins une image est requise"),
  localisation: z.object({
    placeId: z.string(),
    name: z.string().optional(),
    subtitle: z.string().optional(),
    formattedAddress: z.string().optional(),
    latitude: z.number().optional(),
    longitude: z.number().optional(),
    city: z.string().optional(),
    subLocality: z.string().optional(),
    country: z.string().optional(),
    areas: z.array(z.string()).optional(),
    googleMapsUri: z.string().optional(),
    timeZone: z.string().optional()
  }),
  agent: z.string().optional(),
  agency: z.string().optional()
});

export type PropertyFormValues = z.infer<typeof propertyFormSchema>;
