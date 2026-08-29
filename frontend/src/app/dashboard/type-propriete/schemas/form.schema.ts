import { z } from 'zod';

export const propertyTypeFormSchema = z.object({
  title: z.string().min(1, { message: "Le nom du type est obligatoire" }),
  forrent: z.string({message : "obligatoire"}),
  isresidence: z.string().optional(),
  enable: z.boolean().default(true),
  icon: z.string().optional(),
  displaySurfaceOnMiniature: z.boolean().default(false),
});

export type PropertyTypeFormValues = z.infer<typeof propertyTypeFormSchema>;
