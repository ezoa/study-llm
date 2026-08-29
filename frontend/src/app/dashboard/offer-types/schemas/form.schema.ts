import { z } from 'zod';

export const offerTypeFormSchema = z.object({
  title: z.string().min(1, { message: "Le nom du type est obligatoire" }),
  discountPercent: z.number().optional(),
  monthAggregate: z.string().optional(),
});



export type OfferTypeFormValues = z.infer<typeof offerTypeFormSchema>;
