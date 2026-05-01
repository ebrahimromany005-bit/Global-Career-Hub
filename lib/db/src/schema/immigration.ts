import { pgTable, serial, text, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const immigrationTable = pgTable("immigration_programs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  country: text("country").notNull(),
  type: text("type").notNull(),
  description: text("description").notNull(),
  requirements: text("requirements"),
  processingTime: text("processing_time"),
  fee: text("fee"),
  applyUrl: text("apply_url").notNull(),
  isFeatured: boolean("is_featured").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertImmigrationSchema = createInsertSchema(immigrationTable).omit({ id: true, createdAt: true });
export type InsertImmigration = z.infer<typeof insertImmigrationSchema>;
export type ImmigrationProgram = typeof immigrationTable.$inferSelect;
