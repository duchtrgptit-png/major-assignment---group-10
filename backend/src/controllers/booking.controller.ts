import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";

import Booking, {
  type IPassenger,
  type IBooking,
} from "../models/booking.model.js";
import User from "../models/user.model.js";
import Ticket from "../models/ticket.model.js";
import Flight from "../models/flight.model.js";
import Aircraft from "../models/aircraft.model.js";
import {
  getCurrentUser,
  isOwnerOrAdmin,
} from "../middlewares/auth.middleware.js";

type TicketClass = "economy" | "business";

const generateBookingCode = (): string =>
  "BK" +
  Date.now().toString(36).toUpperCase() +
  Math.random().toString(36).slice(2, 5).toUpperCase();

// Đếm số ghế đã được giữ (booking pending + confirmed) theo từng hạng
const getBookedSeats = async (
  flightId: mongoose.Types.ObjectId,
): Promise<Record<TicketClass, number>> => {
  const rows = await Booking.aggregate<{ _id: TicketClass; count: number }>([
    { $match: { flightId, status: { $in: ["pending", "confirmed"] } } },
    { $unwind: "$passengers" },
    { $group: { _id: "$passengers.ticketClass", count: { $sum: 1 } } },
  ]);

  const booked: Record<TicketClass, number> = { economy: 0, business: 0 };
  for (const row of rows) {
    booked[row._id] += row.count;
  }
  return booked;
};

// CREATE
export const createBooking = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const user = getCurrentUser(res);
    const { flightId, passengers } = req.body;

    if (!mongoose.isValidObjectId(flightId)) {
      res.status(400).json({ success: false, message: "Invalid flight ID" });
      return;
    }

    if (!Array.isArray(passengers) || passengers.length === 0) {
      res.status(400).json({
        success: false,
        message: "At least one passenger is required",
      });
      return;
    }

    // 1. Kiểm tra chuyến bay
    const flight = await Flight.findById(flightId);

    if (!flight) {
      res.status(404).json({ success: false, message: "Flight not found" });
      return;
    }

    if (!["scheduled", "delayed"].includes(flight.status)) {
      res.status(400).json({
        success: false,
        message: "This flight is not available for booking",
      });
      return;
    }

    if (flight.departureTime <= new Date()) {
      res.status(400).json({
        success: false,
        message: "This flight has already departed",
      });
      return;
    }

    const aircraft = await Aircraft.findById(flight.aircraftId);

    if (!aircraft) {
      res.status(404).json({ success: false, message: "Aircraft not found" });
      return;
    }

    // 2. Kiểm tra hành khách và đếm số ghế cần theo hạng
    const requested: Record<TicketClass, number> = { economy: 0, business: 0 };
    const passengerList: IPassenger[] = [];

    for (const p of passengers) {
      if (!p || !p.fullName || !p.dateOfBirth || !p.passportNumber) {
        res.status(400).json({
          success: false,
          message:
            "Each passenger needs fullName, dateOfBirth and passportNumber",
        });
        return;
      }

      const rawClass = p.ticketClass ?? "economy";

      if (rawClass !== "economy" && rawClass !== "business") {
        res.status(400).json({
          success: false,
          message: "ticketClass must be economy or business",
        });
        return;
      }

      const ticketClass: TicketClass = rawClass;
      requested[ticketClass] += 1;

      passengerList.push({
        fullName: p.fullName,
        dateOfBirth: p.dateOfBirth,
        passportNumber: p.passportNumber,
        ticketClass,
      });
    }

    // 3. Kiểm tra còn đủ chỗ theo từng hạng
    const booked = await getBookedSeats(flight._id);

    for (const cls of ["economy", "business"] as const) {
      const remaining = aircraft.seatConfiguration[cls] - booked[cls];

      if (requested[cls] > remaining) {
        res.status(409).json({
          success: false,
          message: `Not enough ${cls} seats. Only ${Math.max(remaining, 0)} left`,
        });
        return;
      }
    }

    // 4. Tính tiền ở server (không tin dữ liệu từ client)
    const totalAmount =
      requested.economy * flight.economyPrice +
      requested.business * flight.businessPrice;

    const booking = await Booking.create({
      bookingCode: generateBookingCode(),
      userId: user.id,
      flightId: flight._id,
      passengers: passengerList,
      totalAmount,
    });

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

// READ - bookings của chính mình
export const getMyBookings = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const user = getCurrentUser(res);

    const bookings = await Booking.find({ userId: user.id })
      .populate("flightId", "flightNumber departureTime arrivalTime status")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    next(error);
  }
};

// READ - lấy toàn bộ vé của người dùng đang đăng nhập
export const getMyTickets = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const user = getCurrentUser(res);

    // 1. Lấy danh sách Booking của người dùng
    const bookings = await Booking.find({
      userId: user.id,
    }).select("_id");

    const bookingIds = bookings.map((booking) => booking._id);

    // 2. Lấy tất cả Ticket thuộc những Booking đó
    const tickets = await Ticket.find({
      bookingId: { $in: bookingIds },
    })
      .populate("bookingId", "bookingCode status totalAmount")
      .populate(
        "flightId",
        "flightNumber departureTime arrivalTime status",
      )
      .sort({ createdAt: -1 });

    // 3. Trả kết quả
    res.status(200).json({
      success: true,
      count: tickets.length,
      data: tickets,
    });
  } catch (error) {
    next(error);
  }
};

// READ ALL - Admin xem danh sách Booking
export const getAllBookings = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    // 1. Lọc theo trạng thái
    const filter: { status?: IBooking["status"] } = {};
    const { status, search, page = "1", limit = "10" } = req.query;

    if (typeof status === "string") {
      if (!["pending", "confirmed", "cancelled"].includes(status)) {
        res.status(400).json({
          success: false,
          message: "Invalid booking status",
        });
        return;
      }

      filter.status = status as IBooking["status"];
    }

    // 2. Tìm kiếm theo mã Booking
    if (typeof search === "string" && search.trim()) {
      const matchingUsers = await User.find({
        $or: [
          { fullName: { $regex: search.trim(), $options: "i" } },
          { email: { $regex: search.trim(), $options: "i" } },
        ],
      }).select("_id");

      const userIds = matchingUsers.map((user) => user._id);

      Object.assign(filter, {
        $or: [
          { bookingCode: { $regex: search.trim(), $options: "i" } },
          { userId: { $in: userIds } },
        ],
      });
    }

    // 3. Phân trang
    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(100, Math.max(1, Number(limit) || 10));
    const skip = (currentPage - 1) * pageSize;

    // 4. Đếm tổng số Booking phù hợp
    const total = await Booking.countDocuments(filter);

    

    // 5. Lấy danh sách Booking
    const bookings = await Booking.find(filter)
      .populate("userId", "fullName email phone")
      .populate(
        "flightId",
        "flightNumber departureTime arrivalTime status",
      )
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(pageSize);

    // 6. Trả kết quả
    res.status(200).json({
      success: true,
      count: bookings.length,
      total,
      page: currentPage,
      limit: pageSize,
      totalPages: Math.ceil(total / pageSize),
      data: bookings,
    });
  } catch (error) {
    next(error);
  }
};

// READ ONE - kèm danh sách vé
export const getBookingById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const user = getCurrentUser(res);
    const id = String(req.params.id);

    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({ success: false, message: "Invalid booking ID" });
      return;
    }

    const booking = await Booking.findById(id).populate(
      "flightId",
      "flightNumber departureTime arrivalTime status economyPrice businessPrice",
    );

    if (!booking) {
      res.status(404).json({ success: false, message: "Booking not found" });
      return;
    }

    if (!isOwnerOrAdmin(booking.userId, user)) {
      res.status(403).json({
        success: false,
        message: "You do not have permission to view this booking",
      });
      return;
    }

    const tickets = await Ticket.find({ bookingId: booking._id });

    res.status(200).json({
      success: true,
      data: { booking, tickets },
    });
  } catch (error) {
    next(error);
  }
};

// CANCEL
export const cancelBooking = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const user = getCurrentUser(res);
    const id = String(req.params.id);

    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({ success: false, message: "Invalid booking ID" });
      return;
    }

    const booking = await Booking.findById(id);

    if (!booking) {
      res.status(404).json({ success: false, message: "Booking not found" });
      return;
    }

    if (!isOwnerOrAdmin(booking.userId, user)) {
      res.status(403).json({
        success: false,
        message: "You do not have permission to cancel this booking",
      });
      return;
    }

    if (booking.status === "cancelled") {
      res.status(400).json({
        success: false,
        message: "Booking is already cancelled",
      });
      return;
    }

    booking.status = "cancelled";
    await booking.save();

    await Ticket.updateMany(
      { bookingId: booking._id },
      { status: "cancelled" },
    );

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};
