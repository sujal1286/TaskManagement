import {
  datetime,
  mysqlEnum,
  mysqlTable,
  serial,
  text,
  timestamp,
  varchar
} from "drizzle-orm/mysql-core";

const taskStatuses = ["pending", "completed"] as const;

export const tasksTable = mysqlTable("tasks", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 120 }).notNull(),
  description: text("description").notNull(),
  status: mysqlEnum("status", taskStatuses).notNull().default("pending"),
  category: varchar("category", { length: 80 }),
  dueDate: datetime("due_date", { mode: "date" }),
  completedAt: datetime("completed_at", { mode: "date" }),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { mode: "date" })
    .defaultNow()
    .onUpdateNow()
    .notNull()
});

export type Task = typeof tasksTable.$inferSelect;
export type NewTask = typeof tasksTable.$inferInsert;
