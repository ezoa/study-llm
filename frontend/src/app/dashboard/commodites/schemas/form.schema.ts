import { z } from 'zod';

export const commoditeFormSchema = z.object({
  title: z.string().min(1, { message: "Le nom du type est obligatoire" }),
 
});



export type CommoditeFormValues = z.infer<typeof commoditeFormSchema>;
