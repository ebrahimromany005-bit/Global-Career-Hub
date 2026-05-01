import { Router } from "express";
import { db, blogPostsTable } from "@workspace/db";
import { ListBlogPostsQueryParams, GetBlogPostParams } from "@workspace/api-zod";
import { eq, ilike, and, sql, type SQL } from "drizzle-orm";

const router = Router();

router.get("/blog", async (req, res) => {
  const parsed = ListBlogPostsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid query parameters" });
    return;
  }

  const { page, limit, category, search } = parsed.data;

  const conditions: SQL[] = [];
  if (category) conditions.push(eq(blogPostsTable.category, category));
  if (search) conditions.push(ilike(blogPostsTable.title, `%${search}%`));

  const where = conditions.length > 0 ? and(...conditions) : undefined;
  const offset = (page - 1) * limit;

  const [posts, countResult] = await Promise.all([
    db.select().from(blogPostsTable).where(where).limit(limit).offset(offset).orderBy(blogPostsTable.publishedAt),
    db.select({ count: sql<number>`count(*)::int` }).from(blogPostsTable).where(where),
  ]);

  const total = countResult[0]?.count ?? 0;

  res.json({
    posts: posts.map((p) => ({
      ...p,
      publishedAt: p.publishedAt.toISOString(),
      updatedAt: p.updatedAt.toISOString(),
    })),
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  });
});

router.get("/blog/:slug", async (req, res) => {
  const parsed = GetBlogPostParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid slug" });
    return;
  }

  const post = await db
    .select()
    .from(blogPostsTable)
    .where(eq(blogPostsTable.slug, parsed.data.slug))
    .limit(1);

  if (!post[0]) {
    res.status(404).json({ error: "Blog post not found" });
    return;
  }

  res.json({
    ...post[0],
    publishedAt: post[0].publishedAt.toISOString(),
    updatedAt: post[0].updatedAt.toISOString(),
  });
});

export default router;
