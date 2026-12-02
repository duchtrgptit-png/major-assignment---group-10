
import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";

import Ticket from "../models/ticket.model.js";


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

    // Kiểm tra ID hợp lệ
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

    // Kiểm tra Booking và Flight tồn tại
    const Booking = mongoose.model("Booking");
    const Flight = mongoose.model("Flight");

    const booking = await Booking.findById(bookingId);
    const flight = await Flight.findById(flightId);

    if (!booking || !flight) {
      res.status(404).json({
        success: false,
        message: "Booking or Flight not found",
      });
      return;
    }

    // Tạo Ticket bằng Mongoose
    const ticket = await Ticket.create({
      ticketNumber,
      bookingId: new mongoose.Types.ObjectId(bookingId),
      flightId: new mongoose.Types.ObjectId(flightId),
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

    // 1. Lọc theo trạng thái
    const filter: any = {};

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

    // 2. Tìm kiếm Ticket
    if (typeof search === "string" && search.trim()) {
      const keyword = search.trim();

      const orConditions: any[] = [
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

      // Tìm thêm theo Booking ID và Flight ID nếu keyword là ObjectId
      if (mongoose.isValidObjectId(keyword)) {
        orConditions.push(
          { bookingId: new mongoose.Types.ObjectId(keyword) },
          { flightId: new mongoose.Types.ObjectId(keyword) },
        );
      }

      filter.$or = orConditions;
    }

    // 3. Phân trang
    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(100, Math.max(1, Number(limit) || 10));
    const skip = (currentPage - 1) * pageSize;

    // 4. Đếm tổng số Ticket
    const total = await Ticket.countDocuments(filter);

    // 5. Lấy danh sách Ticket
    const tickets = await Ticket.find(filter)
      .populate("bookingId", "bookingCode userId totalAmount status")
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

    // Kiểm tra ID hợp lệ
    if (!mongoose.isValidObjectId(ticketId)) {
      res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
      return;
    }

    // Tìm Ticket
    const ticket = await Ticket.findById(ticketId)
      .populate("bookingId", "bookingCode userId totalAmount status")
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

// ADMIN - Hủy Ticket
export const cancelTicket = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const ticketId = String(req.params.id);

    // Kiểm tra ID hợp lệ
    if (!mongoose.isValidObjectId(ticketId)) {
      res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
      return;
    }

    // Tìm Ticket
    const ticket = await Ticket.findById(ticketId);

    if (!ticket) {
      res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
      return;
    }

    // Kiểm tra trạng thái
    if (ticket.status === "cancelled") {
      res.status(400).json({
        success: false,
        message: "Ticket is already cancelled",
      });
      return;
    }

    // Cập nhật trạng thái
    ticket.status = "cancelled";
    await ticket.save();

    res.status(200).json({
      success: true,
      message: "Ticket cancelled successfully",
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};
