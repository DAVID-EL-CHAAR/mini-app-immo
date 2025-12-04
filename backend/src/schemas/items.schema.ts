import { z } from "zod";

export const ItemSchema = z.object({
  title: z.string().min(1),
  city: z.string().min(1),
  price: z.number().min(0),
  surface: z.number().min(0)
});

// Pour POST et PUT
export type ItemCreateDTO = z.infer<typeof ItemSchema>;
