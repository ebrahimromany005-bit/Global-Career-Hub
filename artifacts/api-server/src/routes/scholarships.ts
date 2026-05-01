import { Router } from "express";
import { db, scholarshipsTable } from "@workspace/db";
import { ListScholarshipsQueryParams, GetScholarshipParams } from "@workspace/api-zod";
import { eq, ilike, and, sql, type SQL } from "drizzle-orm";

const router = Router();

router.get("/scholarships", async (req, res) => {
  const parsed = ListScholarshipsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid query parameters" });
    return;
  }

  const { page, limit, country, level, field, fundingType, search } = parsed.data;

  const conditions: SQL[] = [];
  if (country) conditions.push(eq(scholarshipsTable.country, country));
  if (level) conditions.push(eq(scholarshipsTable.level, level));
  if (field) conditions.push(eq(scholarshipsTable.field, field));
  if (fundingType) conditions.push(eq(scholarshipsTable.fundingType, fundingType));
  if (search) conditions.push(ilike(scholarshipsTable.title, `%${search}%`));

  const where = conditions.length > 0 ? and(...conditions) : undefined;
  const offset = (page - 1) * limit;

  const [scholarships, countResult] = await Promise.all([
    db.select().from(scholarshipsTable).where(where).limit(limit).offset(offset).orderBy(scholarshipsTable.createdAt),
    db.select({ count: sql<number>`count(*)::int` }).from(scholarshipsTable).where(where),
  ]);

  const total = countResult[0]?.count ?? 0;

  res.json({
    scholarships: scholarships.map((s) => ({
      ...s,
      createdAt: s.createdAt.toISOString(),
    })),
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  });
});

router.get("/scholarships/:id", async (req, res) => {
  const parsed = GetScholarshipParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid scholarship ID" });
    return;
  }

  const scholarship = await db.select().from(scholarshipsTable).where(eq(scholarshipsTable.id, parsed.data.id)).limit(1);

  if (!scholarship[0]) {
    res.status(404).json({ error: "Scholarship not found" });
    return;
  }

  res.json({ ...scholarship[0], createdAt: scholarship[0].createdAt.toISOString() });
});

export default router;
