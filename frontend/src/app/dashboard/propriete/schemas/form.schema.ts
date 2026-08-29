import { z } from 'zod';


const ObjetSchema = z.object({
  id: z.string()
}).optional().refine((val) => val != null && val != undefined, {
  message: "L'element est obligatoire"
});


export const propertyFormSchema =  z.object({
 title: z.string().min(1, { message: "Prénom est requis" }),
   propertyType: ObjetSchema,
   description: z.string().min(1, { message: "La description est requise" }),
   address: z.object({}), 
   addressDetail: z.string().optional(),
   location: z.string().optional(),
   price: z.coerce.number().min(1, { message: "Veuillez entrer un prix valide" }),
   rentalMode: z.string().optional(),
   floors: z.coerce.number().min(0, { message: "Le nombre d'étages doit être positif" }),
   squareFootage: z.coerce.number().min(1, { message: "Veuillez entrer une superficie valide" }),
   saloon: z.coerce.number().min(0, { message: "Le nombre de salon doit être valide" }),
   maxPeople: z.coerce.number().min(0, { message: "Veuillez entrer un nombre valide de personnes max" }),
   bedrooms: z.coerce.number().min(0, { message: "Veuillez entrer un nombre valide de chambres" }),
   bathrooms: z.coerce.number().min(0, { message: "Veuillez entrer un nombre valide de salles de bain" }),
   parkingSpaces: z.coerce.number().optional(),
   yearBuilt:  z.coerce.number().optional(),
   forrent:  z.string().optional(),
   //maxPeople: z.array(z.string()).nonempty({ message: "Ajoutez au moins une caractéristique" }),
   contents: z.array(z.string()).optional(),
});



export type PropertyFormValues = z.infer<typeof propertyFormSchema>;
