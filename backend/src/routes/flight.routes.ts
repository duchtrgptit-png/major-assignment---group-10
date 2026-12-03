
import { Router } from "express";

import {
  createFlight,
  getAllFlights,
  getFlightById,
  updateFlight,
  deleteFlight,
  searchFlights,
} from "../controllers/flight.controller.js";

import {
  requireUser,
  requireAdmin,
} from "../middlewares/auth.middleware.js";

const router = Router();

// ==========================================
// CUSTOMER - PUBLIC APIs
// ==========================================

// Lấy danh sách chuyến bay
router.get("/", getAllFlights);

// Tìm kiếm chuyến bay
// Phải đặt trước /:id
router.get("/search", searchFlights);

// Xem chi tiết chuyến bay
router.get("/:id", getFlightById);

// ==========================================
// ADMIN - PROTECTED APIs
// ==========================================

// Tạo chuyến bay
router.post("/", requireUser, requireAdmin, createFlight);

// Cập nhật chuyến bay
router.put("/:id", requireUser, requireAdmin, updateFlight);

// Xóa chuyến bay
router.delete("/:id", requireUser, requireAdmin, deleteFlight);

export default router;
