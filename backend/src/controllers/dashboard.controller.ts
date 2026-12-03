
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

      successfulPaymentsResult,
      recentPayments,
    ] = await Promise.all([
      // BOOKING STATISTICS
      Booking.countDocuments(),
      Booking.countDocuments({ status: "pending" }),
      Booking.countDocuments({ status: "confirmed" }),
      Booking.countDocuments({ status: "cancelled" }),

      // TICKET STATISTICS
      Ticket.countDocuments(),
      Ticket.countDocuments({ status: "issued" }),
      Ticket.countDocuments({ status: "cancelled" }),

      // PAYMENT STATISTICS
      Payment.countDocuments(),
      Payment.countDocuments({ status: "success" }),
      Payment.countDocuments({ status: "failed" }),
      Payment.countDocuments({ status: "pending" }),

      // TOTAL SUCCESSFUL PAYMENTS
      // Bao gồm Payment thành công của cả Booking đã bị hủy.
      Payment.aggregate([
        {
          $match: {
            status: "success",
          },
        },
        {
          $group: {
            _id: null,
            totalSuccessfulPayments: {
              $sum: "$amount",
            },
          },
        },
      ]),

      // FIVE MOST RECENT PAYMENTS
      Payment.find()
        .populate(
          "bookingId",
          "bookingCode totalAmount status",
        )
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),
    ]);

    const totalSuccessfulPayments =
      successfulPaymentsResult[0]?.totalSuccessfulPayments ?? 0;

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
          totalSuccessfulPayments,
        },

        recentPayments,
      },
    });
  } catch (error) {
    next(error);
  }
};
