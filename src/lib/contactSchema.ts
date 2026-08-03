import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Введіть ім'я"),

  phone: z
    .string()
    .min(10, "Введіть номер телефону"),

  email: z
    .string()
    .email("Некоректний email"),
    
  message: z
    .string()
    .min(10, "Опишіть ваше питання"),
});

export type ContactSchema = z.infer<typeof contactSchema>;