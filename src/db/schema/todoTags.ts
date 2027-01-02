import { integer, pgTable, primaryKey } from "drizzle-orm/pg-core";
import { todosTable } from "./todos";

export const todoTags = pgTable(
  "todo_tags",
  {
    todoId: integer("todo_id")
      .notNull()
      .references(() => todosTable.id, {
        onDelete: "cascade",
      }),
    tagId: integer("tag_id")
      .notNull()
      .references(() => todosTable.id, {
        onDelete: "cascade",
      }),
  },
  (t) => [primaryKey({ columns: [t.todoId, t.tagId] })],
);

export const TodoTag = typeof todoTags.$inferSelect;
export const NewTodoTag = typeof todoTags.$inferInsert;
