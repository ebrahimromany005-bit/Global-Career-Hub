import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const applicationsTable = pgTable("applications", {
  id: serial("id").primaryKey(),
  sessionId: text("session_id").notNull(),
  opportunityType: text("opportunity_type").notNull(),
  opportunityId: integer("opportunity_id").notNull(),
  opportunityTitle: text("opportunity_title").notNull(),
  opportunityCompany: text("opportunity_company").notNull(),
  opportunityCountry: text("opportunity_country").notNull(),
  status: text("status").notNull().default("Applied"),
  notes: text("notes"),
  appliedAt: timestamp("applied_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertApplicationSchema = createInsertSchema(applicationsTable).omit({ id: true, appliedAt: true, updatedAt: true });
export type InsertApplication = z.infer<typeof insertApplicationSchema>;
export type Application = typeof applicationsTable.$inferSelect;
