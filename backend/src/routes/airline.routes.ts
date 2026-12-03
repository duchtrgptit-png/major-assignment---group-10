
import { Router } from "express";

import {
  createAirline,
  getAllAirlines,
  getAirlineById,
  updateAirline,
  deleteAirline,
} from "../controllers/airline.controller.js";

import {
  requireUser,
  requireAdmin,
} from "../middlewares/auth.middleware.js";

const router = Router();

// PUBLIC - Xem danh sách hãng hàng không
router.get("/", getAllAirlines);

// PUBLIC - Xem chi tiết hãng hàng không
router.get("/:id", getAirlineById);

// ADMIN - Tạo hãng hàng không
router.post("/", requireUser, requireAdmin, createAirline);

// ADMIN - Cập nhật hãng hàng không
router.put("/:id", requireUser, requireAdmin, updateAirline);

// ADMIN - Xóa hãng hàng không
router.delete("/:id", requireUser, requireAdmin, deleteAirline);

export default router;
