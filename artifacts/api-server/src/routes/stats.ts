import { Router } from "express";
import { db, jobsTable, scholarshipsTable, immigrationTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";

const router = Router();

router.get("/stats/dashboard", async (req, res) => {
  const [
    jobCount,
    scholarshipCount,
    immigrationCount,
    visaCount,
    featuredJobCount,
    featuredScholarshipCount,
    jobCountries,
    recentJobCount,
  ] = await Promise.all([
    db.select({ count: sql<number>`count(*)::int` }).from(jobsTable),
    db.select({ count: sql<number>`count(*)::int` }).from(scholarshipsTable),
    db.select({ count: sql<number>`count(*)::int` }).from(immigrationTable),
    db.select({ count: sql<number>`count(*)::int` }).from(jobsTable).where(eq(jobsTable.visaSponsorship, true)),
    db.select({ count: sql<number>`count(*)::int` }).from(jobsTable).where(eq(jobsTable.isFeatured, true)),
    db.select({ count: sql<number>`count(*)::int` }).from(scholarshipsTable).where(eq(scholarshipsTable.isFeatured, true)),
    db.selectDistinct({ country: jobsTable.country }).from(jobsTable),
    db.select({ count: sql<number>`count(*)::int` }).from(jobsTable).where(sql`created_at > NOW() - INTERVAL '7 days'`),
  ]);

  res.json({
    totalJobs: jobCount[0]?.count ?? 0,
    totalScholarships: scholarshipCount[0]?.count ?? 0,
    totalImmigrationPrograms: immigrationCount[0]?.count ?? 0,
    totalCountries: jobCountries.length,
    visaSponsoredJobs: visaCount[0]?.count ?? 0,
    featuredOpportunities: (featuredJobCount[0]?.count ?? 0) + (featuredScholarshipCount[0]?.count ?? 0),
    recentlyAdded: recentJobCount[0]?.count ?? 0,
  });
});

router.get("/stats/countries", async (req, res) => {
  const [jobsByCountry, scholarshipsByCountry, immigrationByCountry] = await Promise.all([
    db
      .select({ country: jobsTable.country, count: sql<number>`count(*)::int` })
      .from(jobsTable)
      .groupBy(jobsTable.country),
    db
      .select({ country: scholarshipsTable.country, count: sql<number>`count(*)::int` })
      .from(scholarshipsTable)
      .groupBy(scholarshipsTable.country),
    db
      .select({ country: immigrationTable.country, count: sql<number>`count(*)::int` })
      .from(immigrationTable)
      .groupBy(immigrationTable.country),
  ]);

  const countryMap: Record<string, { jobCount: number; scholarshipCount: number; immigrationCount: number }> = {};

  for (const { country, count } of jobsByCountry) {
    if (!countryMap[country]) countryMap[country] = { jobCount: 0, scholarshipCount: 0, immigrationCount: 0 };
    countryMap[country]!.jobCount = count;
  }
  for (const { country, count } of scholarshipsByCountry) {
    if (!countryMap[country]) countryMap[country] = { jobCount: 0, scholarshipCount: 0, immigrationCount: 0 };
    countryMap[country]!.scholarshipCount = count;
  }
  for (const { country, count } of immigrationByCountry) {
    if (!countryMap[country]) countryMap[country] = { jobCount: 0, scholarshipCount: 0, immigrationCount: 0 };
    countryMap[country]!.immigrationCount = count;
  }

  const result = Object.entries(countryMap).map(([country, stats]) => ({ country, ...stats }));
  res.json(result);
});

router.get("/stats/categories", async (req, res) => {
  const categories = await db
    .select({ category: jobsTable.category, count: sql<number>`count(*)::int` })
    .from(jobsTable)
    .groupBy(jobsTable.category)
    .orderBy(sql`count(*) DESC`);

  res.json(categories);
});

export default router;
