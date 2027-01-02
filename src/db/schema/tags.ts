import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const tagsTable = pgTable("tags", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull().unique(),
});

export type Tags = typeof tagsTable.$inferSelect;
export type NewTags = typeof tagsTable.$inferInsert;
