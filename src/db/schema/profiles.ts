import { integer, pgTable, text, varchar } from "drizzle-orm/pg-core";
import { userTable } from "@/db/schema/users";

export const profilesTable = pgTable("profiles", {
  id: integer().generatedAlwaysAsIdentity(),
  userId: integer("user_id")
    .notNull()
    .unique()
    .references(() => userTable.id, { onDelete: "cascade" }),
  bio: text(),
  avatarUrl: varchar("avatar_url", { length: 255 }),
});

export type Profile = typeof profilesTable.$inferSelect;
export type NewProfile = typeof profilesTable.$inferInsert;
