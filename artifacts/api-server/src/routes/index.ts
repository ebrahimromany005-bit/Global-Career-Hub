import { Router, type IRouter } from "express";
import healthRouter from "./health";
import jobsRouter from "./jobs";
import scholarshipsRouter from "./scholarships";
import immigrationRouter from "./immigration";
import applicationsRouter from "./applications";
import blogRouter from "./blog";
import aiRouter from "./ai";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use(jobsRouter);
router.use(scholarshipsRouter);
router.use(immigrationRouter);
router.use(applicationsRouter);
router.use(blogRouter);
router.use(aiRouter);
router.use(statsRouter);

export default router;
