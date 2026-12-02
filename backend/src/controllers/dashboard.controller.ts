
import type { Request, Response, NextFunction } from "express";

import Booking from "../models/booking.model.js";
import Ticket from "../models/ticket.model.js";
import Payment from "../models/payment.model.js";

export const getDashboardStats = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const [
      totalBookings,
      pendingBookings,
      confirmedBookings,
      cancelledBookings,

      totalTickets,
      issuedTickets,
      cancelledTickets,

      totalPayments,
      successfulPayments,
      failedPayments,
      pendingPayments,

      revenueResult,
      recentPayments,
    ] = await Promise.all([
      // Booking statistics
      Booking.countDocuments(),
      Booking.countDocuments({ status: "pending" }),
      Booking.countDocuments({ status: "confirmed" }),
      Booking.countDocuments({ status: "cancelled" }),

      // Ticket statistics
      Ticket.countDocuments(),
      Ticket.countDocuments({ status: "issued" }),
      Ticket.countDocuments({ status: "cancelled" }),

      // Payment statistics
      Payment.countDocuments(),
      Payment.countDocuments({ status: "success" }),
      Payment.countDocuments({ status: "failed" }),
      Payment.countDocuments({ status: "pending" }),

      // Revenue from successful payments only
      Payment.aggregate([
        { $match: { status: "success" } },
        {
          $group: {
            _id: null,
            totalRevenue: { $sum: "$amount" },
          },
        },
      ]),

      // Five most recent payments
      Payment.find()
        .populate("bookingId", "bookingCode totalAmount status")
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),
    ]);

    res.status(200).json({
      success: true,

      data: {
        bookings: {
          total: totalBookings,
          pending: pendingBookings,
          confirmed: confirmedBookings,
          cancelled: cancelledBookings,
        },

        tickets: {
          total: totalTickets,
          issued: issuedTickets,
          cancelled: cancelledTickets,
        },

        payments: {
          total: totalPayments,
          success: successfulPayments,
          failed: failedPayments,
          pending: pendingPayments,
          totalRevenue: revenueResult[0]?.totalRevenue || 0,
        },

        recentPayments,
      },
    });
  } catch (error) {
    next(error);
  }
};
