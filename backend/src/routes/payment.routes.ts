import { Router } from "express";
import {
  payBooking,
  getPaymentsByBooking,
  getAllPayments,
} from "../controllers/payment.controller.js";

import {
  requireUser,
  requireAdmin,
} from "../middlewares/auth.middleware.js";

const router = Router();

// Thanh toán Booking
router.post("/", requireUser, payBooking);

// Admin xem toàn bộ Payment
router.get("/", requireUser, requireAdmin, getAllPayments);

// Xem Payment theo Booking
router.get("/booking/:bookingId", requireUser, getPaymentsByBooking);

export default router;