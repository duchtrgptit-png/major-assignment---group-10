
import { Router } from "express";

import {
  createAirport,
  getAllAirports,
  getAirportById,
  updateAirport,
  deleteAirport,
} from "../controllers/airport.controller.js";

import {
  requireUser,
  requireAdmin,
} from "../middlewares/auth.middleware.js";

const router = Router();

// PUBLIC - Xem danh sách sân bay
router.get("/", getAllAirports);

// PUBLIC - Xem chi tiết sân bay
router.get("/:id", getAirportById);

// ADMIN - Tạo sân bay
router.post("/", requireUser, requireAdmin, createAirport);

// ADMIN - Cập nhật sân bay
router.put("/:id", requireUser, requireAdmin, updateAirport);

// ADMIN - Xóa sân bay
router.delete("/:id", requireUser, requireAdmin, deleteAirport);

export default router;
