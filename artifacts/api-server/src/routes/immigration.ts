import { Router } from "express";
import { db, immigrationTable } from "@workspace/db";
import { ListImmigrationProgramsQueryParams, GetImmigrationProgramParams } from "@workspace/api-zod";
import { eq, ilike, and, sql, type SQL } from "drizzle-orm";

const router = Router();

router.get("/immigration", async (req, res) => {
  const parsed = ListImmigrationProgramsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid query parameters" });
    return;
  }

  const { page, limit, country, type, search } = parsed.data;

  const conditions: SQL[] = [];
  if (country) conditions.push(eq(immigrationTable.country, country));
  if (type) conditions.push(eq(immigrationTable.type, type));
  if (search) conditions.push(ilike(immigrationTable.title, `%${search}%`));

  const where = conditions.length > 0 ? and(...conditions) : undefined;
  const offset = (page - 1) * limit;

  const [programs, countResult] = await Promise.all([
    db.select().from(immigrationTable).where(where).limit(limit).offset(offset).orderBy(immigrationTable.createdAt),
    db.select({ count: sql<number>`count(*)::int` }).from(immigrationTable).where(where),
  ]);

  const total = countResult[0]?.count ?? 0;

  res.json({
    programs: programs.map((p) => ({
      ...p,
      createdAt: p.createdAt.toISOString(),
    })),
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  });
});

router.get("/immigration/:id", async (req, res) => {
  const parsed = GetImmigrationProgramParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid program ID" });
    return;
  }

  const program = await db.select().from(immigrationTable).where(eq(immigrationTable.id, parsed.data.id)).limit(1);

  if (!program[0]) {
    res.status(404).json({ error: "Immigration program not found" });
    return;
  }

  res.json({ ...program[0], createdAt: program[0].createdAt.toISOString() });
});

export default router;
