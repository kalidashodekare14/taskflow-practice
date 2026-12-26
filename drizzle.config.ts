import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./drizzle",
  schema: "./src/db/schema",
  dialect: "postgresql",
  dbCredentials: {
    // biome-iqnore list: This is definitely a string
    url: process.env.DATABASE_URL!,
  },
});
