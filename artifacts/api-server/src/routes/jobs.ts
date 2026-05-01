import { Router } from "express";
import { db, jobsTable } from "@workspace/db";
import { ListJobsQueryParams, GetJobParams } from "@workspace/api-zod";
import { eq, ilike, and, gte, sql, type SQL } from "drizzle-orm";

const router = Router();

router.get("/jobs", async (req, res) => {
  const parsed = ListJobsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid query parameters" });
    return;
  }

  const { page, limit, country, state, category, salaryMin, visaSponsorship, search, featured } = parsed.data;

  const conditions: SQL[] = [];
  if (country) conditions.push(eq(jobsTable.country, country));
  if (state) conditions.push(eq(jobsTable.state, state));
  if (category) conditions.push(eq(jobsTable.category, category));
  if (salaryMin !== undefined) conditions.push(gte(jobsTable.salaryMin, salaryMin));
  if (visaSponsorship !== undefined) conditions.push(eq(jobsTable.visaSponsorship, visaSponsorship));
  if (search) conditions.push(ilike(jobsTable.title, `%${search}%`));
  if (featured) conditions.push(eq(jobsTable.isFeatured, featured));

  const where = conditions.length > 0 ? and(...conditions) : undefined;

  const offset = (page - 1) * limit;
  const [jobs, countResult] = await Promise.all([
    db.select().from(jobsTable).where(where).limit(limit).offset(offset).orderBy(jobsTable.createdAt),
    db.select({ count: sql<number>`count(*)::int` }).from(jobsTable).where(where),
  ]);

  const total = countResult[0]?.count ?? 0;

  res.json({
    jobs: jobs.map((j) => ({
      ...j,
      createdAt: j.createdAt.toISOString(),
    })),
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  });
});

router.get("/jobs/:id", async (req, res) => {
  const parsed = GetJobParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid job ID" });
    return;
  }

  const job = await db.select().from(jobsTable).where(eq(jobsTable.id, parsed.data.id)).limit(1);

  if (!job[0]) {
    res.status(404).json({ error: "Job not found" });
    return;
  }

  res.json({ ...job[0], createdAt: job[0].createdAt.toISOString() });
});

export default router;
