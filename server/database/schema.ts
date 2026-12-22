import { int, varchar, text, timestamp, mysqlTable } from 'drizzle-orm/mysql-core';

export const users = mysqlTable("users", {
  usersId: int("usersId").autoincrement().primaryKey(),
  usersName: varchar("userName", { length: 255 }).notNull().unique(),
  usersEmail: varchar("userEmail", { length: 255 }).notNull(),
  usersPassword: varchar("usersPassword", { length: 255 }).notNull(),
  usersFullName: varchar("usersFullName", { length: 255 }).notNull(),
  createAt: timestamp("createdAt").defaultNow()
});

export const dormMembers = mysqlTable("dorm_members", {
  memberId: int("memberId").autoincrement().primaryKey(),
  userType: varchar("userType", { length: 50 }).notNull(),
  fullName: varchar("fullName", { length: 255 }).notNull(),
  roomNumber: varchar("roomNumber", { length: 50 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  idCardLast4: varchar("idCardLast4", { length: 4 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow()
});

export const dormRecords = mysqlTable("dorm_records", {
  recordId: int("recordId").autoincrement().primaryKey(),
  memberId: int("memberId").notNull(),
  roomNumber: varchar("roomNumber", { length: 50 }).notNull(),
  fullName: varchar("fullName", { length: 255 }).notNull(),
  userType: varchar("userType", { length: 50 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  detail: text("detail").notNull(),
  status: varchar("status", { length: 50 }).notNull().default("รอดำเนินการ"),
  createdAt: timestamp("createdAt").defaultNow()
});

