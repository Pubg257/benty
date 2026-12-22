import { int, varchar, timestamp, mysqlTable } from 'drizzle-orm/mysql-core';

export const users = mysqlTable("users", {
  usersId: int("usersId").autoincrement().primaryKey(),
  usersName: varchar("userName", { length: 255 }).notNull().unique(),
  usersEmail: varchar("userEmail", { length: 255 }).notNull(),
  usersPassword: varchar("usersPassword", { length: 255 }).notNull(),
  usersFullName: varchar("usersFullName", { length: 255 }).notNull(),
  createAt: timestamp("createdAt").defaultNow()
});