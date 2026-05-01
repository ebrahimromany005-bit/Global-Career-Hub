import { Router } from "express";
import { db, applicationsTable } from "@workspace/db";
import { ListApplicationsQueryParams, CreateApplicationBody, UpdateApplicationBody, UpdateApplicationParams, DeleteApplicationParams, GetApplicationParams } from "@workspace/api-zod";
import { eq, and, sql } from "drizzle-orm";

const router = Router();

router.get("/applications", async (req, res) => {
  const parsed = ListApplicationsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid query parameters" });
    return;
  }

  const { sessionId, status } = parsed.data;

  const conditions = [eq(applicationsTable.sessionId, sessionId)];
  if (status) conditions.push(eq(applicationsTable.status, status));

  const applications = await db
    .select()
    .from(applicationsTable)
    .where(and(...conditions))
    .orderBy(applicationsTable.appliedAt);

  const byStatus: Record<string, number> = {};
  for (const app of applications) {
    byStatus[app.status] = (byStatus[app.status] ?? 0) + 1;
  }

  res.json({
    applications: applications.map((a) => ({
      ...a,
      appliedAt: a.appliedAt.toISOString(),
      updatedAt: a.updatedAt.toISOString(),
    })),
    total: applications.length,
    byStatus,
  });
});

router.post("/applications", async (req, res) => {
  const parsed = CreateApplicationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid application data" });
    return;
  }

  const [app] = await db
    .insert(applicationsTable)
    .values({ ...parsed.data, status: "Applied" })
    .returning();

  if (!app) {
    res.status(500).json({ error: "Failed to create application" });
    return;
  }

  res.status(201).json({
    ...app,
    appliedAt: app.appliedAt.toISOString(),
    updatedAt: app.updatedAt.toISOString(),
  });
});

router.get("/applications/:id", async (req, res) => {
  const parsed = GetApplicationParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid application ID" });
    return;
  }

  const app = await db
    .select()
    .from(applicationsTable)
    .where(eq(applicationsTable.id, parsed.data.id))
    .limit(1);

  if (!app[0]) {
    res.status(404).json({ error: "Application not found" });
    return;
  }

  res.json({
    ...app[0],
    appliedAt: app[0].appliedAt.toISOString(),
    updatedAt: app[0].updatedAt.toISOString(),
  });
});

router.patch("/applications/:id", async (req, res) => {
  const paramsParsed = UpdateApplicationParams.safeParse(req.params);
  if (!paramsParsed.success) {
    res.status(400).json({ error: "Invalid application ID" });
    return;
  }

  const bodyParsed = UpdateApplicationBody.safeParse(req.body);
  if (!bodyParsed.success) {
    res.status(400).json({ error: "Invalid update data" });
    return;
  }

  const updates: Record<string, unknown> = { updatedAt: new Date() };
  if (bodyParsed.data.status !== undefined) updates.status = bodyParsed.data.status;
  if (bodyParsed.data.notes !== undefined) updates.notes = bodyParsed.data.notes;

  const [app] = await db
    .update(applicationsTable)
    .set(updates)
    .where(eq(applicationsTable.id, paramsParsed.data.id))
    .returning();

  if (!app) {
    res.status(404).json({ error: "Application not found" });
    return;
  }

  res.json({
    ...app,
    appliedAt: app.appliedAt.toISOString(),
    updatedAt: app.updatedAt.toISOString(),
  });
});

router.delete("/applications/:id", async (req, res) => {
  const parsed = DeleteApplicationParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid application ID" });
    return;
  }

  await db.delete(applicationsTable).where(eq(applicationsTable.id, parsed.data.id));

  res.status(204).send();
});

export default router;
