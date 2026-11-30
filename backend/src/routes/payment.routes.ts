import { Router } from "express";
import {
  payBooking,
  getPaymentsByBooking,
} from "../controllers/payment.controller.js";
import { requireUser } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/", requireUser, payBooking);
router.get("/booking/:bookingId", requireUser, getPaymentsByBooking);

export default router;
