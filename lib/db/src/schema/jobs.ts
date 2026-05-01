import { pgTable, serial, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const jobsTable = pgTable("jobs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  company: text("company").notNull(),
  location: text("location").notNull(),
  country: text("country").notNull(),
  state: text("state"),
  category: text("category").notNull(),
  salaryMin: integer("salary_min"),
  salaryMax: integer("salary_max"),
  salaryCurrency: text("salary_currency"),
  visaSponsorship: boolean("visa_sponsorship").notNull().default(false),
  jobType: text("job_type").notNull().default("Full-time"),
  description: text("description").notNull(),
  requirements: text("requirements"),
  applyUrl: text("apply_url").notNull(),
  deadline: text("deadline"),
  isFeatured: boolean("is_featured").notNull().default(false),
  matchScore: integer("match_score"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertJobSchema = createInsertSchema(jobsTable).omit({ id: true, createdAt: true });
export type InsertJob = z.infer<typeof insertJobSchema>;
export type Job = typeof jobsTable.$inferSelect;
