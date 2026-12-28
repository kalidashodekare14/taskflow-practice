import { z } from "zod";
import { createUserSchema } from "../modules/user/user.validation";

const result = createUserSchema.safeParse({
  name: "  Rahim   ",
  age: 25,
  email: "KALIDASH@gmail.com",
  role: "admin",
});

// const result = createUserSchema.safeParse({
//   name: "   ",
//   age: -5,
//   email: "abc",
// });

if (!result.success) {
  console.log("Message:", result.error?.issues[0]?.message);
  console.log("Error:", z.flattenError(result.error));
}
