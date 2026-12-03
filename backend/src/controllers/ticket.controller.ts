
import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";

import Ticket from "../models/ticket.model.js";
import Booking from "../models/booking.model.js";
import Flight from "../models/flight.model.js";
import { getCurrentUser } from "../middlewares/auth.middleware.js";

// ADMIN - Tạo Ticket
export const createTicket = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const {
      ticketNumber,
      bookingId,
      flightId,
      passengerName,
      seatNumber,
      ticketClass,
    } = req.body;

    if (
      !mongoose.isValidObjectId(bookingId) ||
      !mongoose.isValidObjectId(flightId)
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid Booking ID or Flight ID",
      });
      return;
    }

    const [booking, flight] = await Promise.all([
      Booking.findById(bookingId),
      Flight.findById(flightId),
    ]);

    if (!booking || !flight) {
      res.status(404).json({
        success: false,
        message: "Booking or Flight not found",
      });
      return;
    }

    const ticket = await Ticket.create({
      ticketNumber,
      bookingId: booking._id,
      flightId: flight._id,
      passengerName,
      seatNumber,
      ticketClass,
      status: "issued",
    });

    res.status(201).json({
      success: true,
      message: "Ticket created successfully",
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};

// USER - Xem danh sách Ticket của chính mình
export const getMyTickets = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const user = getCurrentUser(res);

    const bookings = await Booking.find({
      userId: user.id,
    }).select("_id");

    const bookingIds = bookings.map((booking) => booking._id);

    const tickets = await Ticket.find({
      bookingId: { $in: bookingIds },
    })
      .populate(
        "bookingId",
        "bookingCode userId totalAmount status",
      )
      .populate(
        "flightId",
        "flightNumber departureTime arrivalTime status",
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tickets.length,
      data: tickets,
    });
  } catch (error) {
    next(error);
  }
};

// ADMIN - Xem danh sách Ticket
export const getAllTickets = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const {
      status,
      search,
      page = "1",
      limit = "10",
    } = req.query;

    const filter: Record<string, unknown> = {};

    if (typeof status === "string") {
      if (!["issued", "cancelled"].includes(status)) {
        res.status(400).json({
          success: false,
          message: "Invalid ticket status",
        });
        return;
      }

      filter.status = status;
    }

    if (typeof search === "string" && search.trim()) {
      const keyword = search.trim();

      const orConditions: Record<string, unknown>[] = [
        {
          ticketNumber: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          passengerName: {
            $regex: keyword,
            $options: "i",
          },
        },
      ];

      if (mongoose.isValidObjectId(keyword)) {
        const objectId = new mongoose.Types.ObjectId(keyword);

        orConditions.push(
          { bookingId: objectId },
          { flightId: objectId },
        );
      }

      filter.$or = orConditions;
    }

    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(
      100,
      Math.max(1, Number(limit) || 10),
    );
    const skip = (currentPage - 1) * pageSize;

    const total = await Ticket.countDocuments(filter);

    const tickets = await Ticket.find(filter)
      .populate(
        "bookingId",
        "bookingCode userId totalAmount status",
      )
      .populate(
        "flightId",
        "flightNumber departureTime arrivalTime status",
      )
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(pageSize);

    res.status(200).json({
      success: true,
      count: tickets.length,
      total,
      page: currentPage,
      limit: pageSize,
      totalPages: Math.ceil(total / pageSize),
      data: tickets,
    });
  } catch (error) {
    next(error);
  }
};

// ADMIN - Xem chi tiết Ticket
export const getTicketById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const ticketId = String(req.params.id);

    if (!mongoose.isValidObjectId(ticketId)) {
      res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
      return;
    }

    const ticket = await Ticket.findById(ticketId)
      .populate(
        "bookingId",
        "bookingCode userId totalAmount status",
      )
      .populate(
        "flightId",
        "flightNumber departureTime arrivalTime status",
      );

    if (!ticket) {
      res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};

// ADMIN - Hủy Ticket và đồng bộ trạng thái Booking
export const cancelTicket = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const ticketId = String(req.params.id);

    if (!mongoose.isValidObjectId(ticketId)) {
      res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
      return;
    }

    const ticket = await Ticket.findById(ticketId);

    if (!ticket) {
      res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
      return;
    }

    if (ticket.status === "cancelled") {
      res.status(400).json({
        success: false,
        message: "Ticket is already cancelled",
      });
      return;
    }

    const booking = await Booking.findById(ticket.bookingId);

    if (!booking) {
      res.status(404).json({
        success: false,
        message: "Booking associated with this ticket not found",
      });
      return;
    }

    // Không tự động thay đổi trạng thái Booking đã bị hủy
    ticket.status = "cancelled";
    await ticket.save();

    // Kiểm tra còn Ticket nào đang được phát hành không
    const remainingIssuedTickets = await Ticket.countDocuments({
      bookingId: booking._id,
      status: "issued",
    });

    // Chỉ hủy Booking khi không còn Ticket issued
    if (
      remainingIssuedTickets === 0 &&
      booking.status !== "cancelled"
    ) {
      booking.status = "cancelled";
      await booking.save();
    }

    res.status(200).json({
      success: true,
      message: "Ticket cancelled successfully",
      data: {
        ticket,
        bookingStatus: booking.status,
      },
    });
  } catch (error) {
    next(error);
  }
};
