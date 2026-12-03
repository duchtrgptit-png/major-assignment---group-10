
import { Router } from "express";

import {
  createAircraft,
  getAllAircrafts,
  getAircraftById,
  updateAircraft,
  deleteAircraft,
} from "../controllers/aircraft.controller.js";

import {
  requireUser,
  requireAdmin,
} from "../middlewares/auth.middleware.js";

const router = Router();

// PUBLIC - Xem danh sách máy bay
router.get("/", getAllAircrafts);

// PUBLIC - Xem chi tiết máy bay
router.get("/:id", getAircraftById);

// ADMIN - Tạo máy bay
router.post("/", requireUser, requireAdmin, createAircraft);

// ADMIN - Cập nhật máy bay
router.put("/:id", requireUser, requireAdmin, updateAircraft);

// ADMIN - Xóa máy bay
router.delete("/:id", requireUser, requireAdmin, deleteAircraft);

export default router;
