
import { Router } from "express";

import {
  getAllTickets,
  getTicketById,
  cancelTicket,
} from "../controllers/ticket.controller.js";

import {
  requireUser,
  requireAdmin,
} from "../middlewares/auth.middleware.js";

const router = Router();

// Admin xem danh sách Ticket
router.get("/", requireUser, requireAdmin, getAllTickets);

// Admin xem chi tiết Ticket
router.get("/:id", requireUser, requireAdmin, getTicketById);

// Admin hủy Ticket
router.put("/:id/cancel", requireUser, requireAdmin, cancelTicket);

export default router;
