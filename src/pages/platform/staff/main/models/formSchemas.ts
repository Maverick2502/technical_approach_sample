import { z } from "zod";

export const createStaffSchema = z.object({
  email: z
    .string({ message: "Fill in the field" })
    .email({ message: "Invalid email" })
    .trim()
    .nonempty({ message: "Fill in the field" }),
  full_name: z.string({ message: "Fill in the field" }).trim().nonempty({ message: "Fill in the field" }),
  is_active: z.boolean().optional(),
  role: z.string({ message: "Select a role" }).trim().nonempty({ message: "Select a role" }),
});

export const updateStaffSchema = createStaffSchema;

export type CreateStaffSchema = z.infer<typeof createStaffSchema>;
export type UpdateStaffSchema = z.infer<typeof updateStaffSchema>;
