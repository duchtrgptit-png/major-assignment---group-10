import { Router } from "express";
import {
  createBooking,
  getMyBookings,
  getAllBookings,
  getBookingById,
  cancelBooking,
} from "../controllers/booking.controller.js";
import { requireUser, requireAdmin } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/", requireUser, createBooking);
router.get("/my", requireUser, getMyBookings); // phải đặt trước "/:id"
router.get("/", requireUser, requireAdmin, getAllBookings);
router.get("/:id", requireUser, getBookingById);
router.put("/:id/cancel", requireUser, cancelBooking);

export default router;
