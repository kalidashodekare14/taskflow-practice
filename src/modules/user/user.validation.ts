import { z } from "zod";
import { create } from "./user.repository";
import { createUser } from "./user.controller";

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

export type createUserInputType = z.infer<typeof createUserSchema>;
