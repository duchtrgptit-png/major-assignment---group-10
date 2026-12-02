import { Router } from "express";

import { getDashboardStats } from "../controllers/dashboard.controller.js";
import { requireUser, requireAdmin } from "../middlewares/auth.middleware.js";

const router = Router();

// Admin lấy thống kê Dashboard
router.get("/", requireUser, requireAdmin, getDashboardStats);

export default router;