import { z } from "zod";

export const createUserSchema = z.object({
  name: z
    .string({
      error: "Name must be text, 1-255 characters",
    })
    .trim()
    .min(1, { error: "Name must be text, 1-255 characters" })
    .max(255, { error: "Name must be text, 1-255 characters" }),
  age: z
    .int({ error: "Age must be a whole number, 0 or more" })
    .min(0, { error: "Age must be a whole number, 0 or more" }),
  email: z
    .email({ error: "Email is not valid" })
    .max(255, { error: "Email is not valid" })
    .toLowerCase(),
});

export const updateUserShema = createUserSchema
  .exactPartial()
  .refine((data) => Object.keys(data).length > 0, {
    error: "Send at least one filed to update",
  });

export type createUserInputType = z.infer<typeof createUserSchema>;
export type updateUserInputType = z.infer<typeof updateUserShema>;
