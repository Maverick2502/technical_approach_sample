import { z } from "zod";

export const loginFormSchema = z.object({
  email: z.string().trim().min(1),
  password: z.string().trim().min(1),
});

export type LoginFormSchemaType = z.infer<typeof loginFormSchema>;
