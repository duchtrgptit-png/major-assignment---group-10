
import { Router } from "express";

import {
  createTicket,
  getMyTickets,
  getAllTickets,
  getTicketById,
  cancelTicket,
} from "../controllers/ticket.controller.js";

import {
  requireUser,
  requireAdmin,
} from "../middlewares/auth.middleware.js";

const router = Router();

// USER - Xem vé của chính mình
router.get("/my", requireUser, getMyTickets);

// ADMIN - Tạo Ticket
router.post("/", requireUser, requireAdmin, createTicket);

// ADMIN - Xem danh sách Ticket
router.get("/", requireUser, requireAdmin, getAllTickets);

// ADMIN - Xem chi tiết Ticket
router.get("/:id", requireUser, requireAdmin, getTicketById);

// ADMIN - Hủy Ticket
router.put("/:id/cancel", requireUser, requireAdmin, cancelTicket);

export default router;
