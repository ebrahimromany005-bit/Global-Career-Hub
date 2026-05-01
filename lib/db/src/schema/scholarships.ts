import { pgTable, serial, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const scholarshipsTable = pgTable("scholarships", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  university: text("university").notNull(),
  country: text("country").notNull(),
  level: text("level").notNull(),
  field: text("field").notNull(),
  fundingType: text("funding_type").notNull(),
  fundingAmount: text("funding_amount"),
  description: text("description").notNull(),
  requirements: text("requirements"),
  applyUrl: text("apply_url").notNull(),
  deadline: text("deadline"),
  isFeatured: boolean("is_featured").notNull().default(false),
  matchScore: integer("match_score"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertScholarshipSchema = createInsertSchema(scholarshipsTable).omit({ id: true, createdAt: true });
export type InsertScholarship = z.infer<typeof insertScholarshipSchema>;
export type Scholarship = typeof scholarshipsTable.$inferSelect;
