import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";

import Booking from "../models/booking.model.js";
import Payment from "../models/payment.model.js";
import Ticket from "../models/ticket.model.js";
import {
  getCurrentUser,
  isOwnerOrAdmin,
} from "../middlewares/auth.middleware.js";

// Thanh toán một booking (mô phỏng cổng thanh toán)
export const payBooking = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const user = getCurrentUser(res);
    const { bookingId, method, simulateFail } = req.body;

    if (!mongoose.isValidObjectId(bookingId)) {
      res.status(400).json({ success: false, message: "Invalid booking ID" });
      return;
    }

    if (typeof method !== "string" || !method.trim()) {
      res.status(400).json({
        success: false,
        message: "Payment method is required",
      });
      return;
    }

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      res.status(404).json({ success: false, message: "Booking not found" });
      return;
    }

    if (!isOwnerOrAdmin(booking.userId, user)) {
      res.status(403).json({
        success: false,
        message: "You do not have permission to pay for this booking",
      });
      return;
    }

    if (booking.status !== "pending") {
      res.status(400).json({
        success: false,
        message: "This booking is not waiting for payment",
      });
      return;
    }

    // Số tiền lấy từ booking, không lấy từ client
    const payment = await Payment.create({
      bookingId: booking._id,
      amount: booking.totalAmount,
      method: method.trim(),
      transactionCode: "TX" + Date.now(),
    });

    // Gửi "simulateFail": true để thử trường hợp thanh toán thất bại
    if (simulateFail === true) {
      payment.status = "failed";
      await payment.save();

      res.status(402).json({
        success: false,
        message: "Payment failed, you can try again",
        data: payment,
      });
      return;
    }

    payment.status = "success";
    payment.paidAt = new Date();
    await payment.save();

    booking.status = "confirmed";
    await booking.save();

    // Phát hành vé cho từng hành khách
    const tickets = await Ticket.insertMany(
      booking.passengers.map((p, index) => ({
        ticketNumber: `${booking.bookingCode}-${index + 1}`,
        bookingId: booking._id,
        flightId: booking.flightId,
        passengerName: p.fullName,
        ticketClass: p.ticketClass,
      })),
    );

    res.status(200).json({
      success: true,
      message: "Payment successful",
      data: { payment, booking, tickets },
    });
  } catch (error) {
    next(error);
  }
};

// Xem các lần thanh toán của một booking
export const getPaymentsByBooking = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const user = getCurrentUser(res);
    const bookingId = String(req.params.bookingId);

    if (!mongoose.isValidObjectId(bookingId)) {
      res.status(400).json({ success: false, message: "Invalid booking ID" });
      return;
    }

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      res.status(404).json({ success: false, message: "Booking not found" });
      return;
    }

    if (!isOwnerOrAdmin(booking.userId, user)) {
      res.status(403).json({
        success: false,
        message: "You do not have permission to view these payments",
      });
      return;
    }

    const payments = await Payment.find({ bookingId: booking._id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: payments.length,
      data: payments,
    });
  } catch (error) {
    next(error);
  }
};
