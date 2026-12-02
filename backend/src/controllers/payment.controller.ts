import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";

import Booking from "../models/booking.model.js";
import Payment from "../models/payment.model.js";
import Ticket from "../models/ticket.model.js";
import {
  getCurrentUser,
  isOwnerOrAdmin,
} from "../middlewares/auth.middleware.js";


// Thanh toán một booking
export const payBooking = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const user = getCurrentUser(res);
    const { bookingId, method, simulateFail } = req.body;

    // 1. Kiểm tra Booking ID
    if (!mongoose.isValidObjectId(bookingId)) {
      res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
      return;
    }

    // 2. Kiểm tra phương thức thanh toán
    if (typeof method !== "string" || !method.trim()) {
      res.status(400).json({
        success: false,
        message: "Payment method is required",
      });
      return;
    }

    // 3. Tìm Booking
    const booking = await Booking.findById(bookingId);

    if (!booking) {
      res.status(404).json({
        success: false,
        message: "Booking not found",
      });
      return;
    }

    // 4. Kiểm tra quyền thanh toán
    if (!isOwnerOrAdmin(booking.userId, user)) {
      res.status(403).json({
        success: false,
        message: "You do not have permission to pay for this booking",
      });
      return;
    }

    // 5. Booking phải đang chờ thanh toán
    if (booking.status !== "pending") {
      res.status(400).json({
        success: false,
        message: "This booking is not waiting for payment",
      });
      return;
    }

    // 6. Tạo mã giao dịch
    const transactionCode = "TX" + Date.now();

    // 7. Xử lý trường hợp thanh toán thất bại
    if (simulateFail === true) {
      const payment = await Payment.create({
        bookingId: booking._id,
        amount: booking.totalAmount,
        method: method.trim(),
        transactionCode,
        status: "failed",
      });

      res.status(402).json({
        success: false,
        message: "Payment failed, you can try again",
        data: payment,
      });
      return;
    }

    // 8. Bắt đầu MongoDB Transaction
    const session = await mongoose.startSession();

    try {
      let payment;
      let confirmedBooking;
      let tickets;

      await session.withTransaction(async () => {
        // Chỉ xác nhận nếu Booking vẫn đang pending
        confirmedBooking = await Booking.findOneAndUpdate(
          {
            _id: booking._id,
            status: "pending",
          },
          {
            $set: { status: "confirmed" },
          },
          {
            new: true,
            session,
          },
        );

        if (!confirmedBooking) {
          throw new Error("BOOKING_NOT_PENDING");
        }

        // Kiểm tra Booking đã có Ticket chưa
        const existingTickets = await Ticket.find({
          bookingId: booking._id,
        }).session(session);

        if (existingTickets.length > 0) {
          throw new Error("TICKETS_ALREADY_EXIST");
        }

        // Tạo Payment thành công
        const createdPayments = await Payment.create(
          [
            {
              bookingId: booking._id,
              amount: booking.totalAmount,
              method: method.trim(),
              transactionCode,
              status: "success",
              paidAt: new Date(),
            },
          ],
          { session },
        );

        payment = createdPayments[0];

        // Phát hành Ticket cho từng hành khách
        tickets = await Ticket.insertMany(
          booking.passengers.map((passenger, index) => ({
            ticketNumber: `${booking.bookingCode}-${index + 1}`,
            bookingId: booking._id,
            flightId: booking.flightId,
            passengerName: passenger.fullName,
            ticketClass: passenger.ticketClass,
          })),
          { session },
        );
      });

      res.status(200).json({
        success: true,
        message: "Payment successful",
        data: {
          payment,
          booking: confirmedBooking,
          tickets,
        },
      });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "BOOKING_NOT_PENDING") {
          res.status(409).json({
            success: false,
            message: "This booking has already been paid or processed",
          });
          return;
        }

        if (error.message === "TICKETS_ALREADY_EXIST") {
          res.status(409).json({
            success: false,
            message: "Tickets already exist for this booking",
          });
          return;
        }
      }

      throw error;
    } finally {
      await session.endSession();
    }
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

// Admin xem toàn bộ danh sách thanh toán
export const getAllPayments = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.max(1, Number(req.query.limit) || 10);
    const skip = (page - 1) * limit;

    const [payments, total] = await Promise.all([
      Payment.find()
        .populate("bookingId", "bookingCode totalAmount status")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Payment.countDocuments(),
    ]);

    res.status(200).json({
      success: true,
      count: payments.length,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      data: payments,
    });
  } catch (error) {
    next(error);
  }
};