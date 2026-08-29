import { z } from 'zod';

const ObjetSchema = z.object({
  id: z.string()
}).optional().refine((val) => val != null && val != undefined, {
  message: "L'élément est obligatoire"
});

const LocationSchema = z.object({
  latitude: z.number(),
  longitude: z.number()
}).optional();

export const propertyFormSchema = z.object({
  title: z.string().min(1, { message: "Le titre est requis" }),
  propertyType: ObjetSchema,
  description: z.string().min(1, { message: "La description est requise" }),
  address: z.object({}).optional(), 
  addressDetail: z.string().optional(),
  coordinates: LocationSchema,
  price: z.coerce.number().min(1, { message: "Veuillez entrer un prix valide" }),
  rentalMode: z.string().optional(),
  floors: z.coerce.number().min(0, { message: "Le nombre d'étages doit être positif" }).default(1),
  squareFootage: z.coerce.number().min(1, { message: "Veuillez entrer une superficie valide" }),
  bedrooms: z.coerce.number().min(0, { message: "Veuillez entrer un nombre valide de chambres" }).optional(),
  bathrooms: z.coerce.number().min(0, { message: "Veuillez entrer un nombre valide de salles de bain" }).optional(),
  parkingSpaces: z.coerce.number().min(0, { message: "Le nombre de places de parking doit être valide" }).optional(),
  yearBuilt: z.string().optional(),
  contents: z.array(z.string()).optional(),
  features: z.array(z.string()).optional(),
  enable: z.boolean().default(true),
  forrent: z.boolean().optional(),
  agent: z.string().optional(),
  agency: z.string().optional(),
});

export type PropertyFormValues = z.infer<typeof propertyFormSchema>;
