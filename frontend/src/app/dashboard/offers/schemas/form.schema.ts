import { z } from 'zod';

export const offerFormSchema = z.object({
  title: z.string().min(1, { message: "Le nom du type est obligatoire" }),
  propertyNumber: z.coerce.number().optional(),
  durationValidityDays: z.coerce.number().optional(),
  cooldownPeriodInDays: z.coerce.number().optional(),
  description: z.string().optional(),
  hideAnnounceOnPlanTermination: z.string().optional(),
  price: z.coerce.number({message : "Le prix est obligatoire"}),
});



export type OfferFormValues = z.infer<typeof offerFormSchema>;
