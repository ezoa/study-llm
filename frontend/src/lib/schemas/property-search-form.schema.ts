import { z } from 'zod';


export const propertySearchFormSchema =  z.object({
  type: z.string().optional(),
  city: z.string().optional(),
  priceRange: z.array(z.coerce.number()).optional(),
  bedroom: z.coerce.number().optional(),
  bath: z.coerce.number().optional(),
 
});



export type PropertySearchFormValues = z.infer<typeof propertySearchFormSchema>;
