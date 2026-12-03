
import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";

import Airport from "../models/airport.model.js";
import Flight from "../models/flight.model.js";

// Lấy và kiểm tra ID từ URL
const getValidId = (req: Request): string | null => {
  const id: unknown = req.params.id;

  if (typeof id !== "string") {
    return null;
  }

  if (!mongoose.isValidObjectId(id)) {
    return null;
  }

  return id;
};

// ==========================================
// CREATE AIRPORT
// ==========================================

export const createAirport = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const {
      name,
      code,
      city,
      country,
      address,
      status,
    } = req.body;

    const airport = await Airport.create({
      name,
      code,
      city,
      country,
      address,
      status,
    });

    res.status(201).json({
      success: true,
      message: "Airport created successfully",
      data: airport,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// GET ALL AIRPORTS
// ==========================================

export const getAllAirports = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const airports = await Airport.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: airports.length,
      data: airports,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// GET AIRPORT BY ID
// ==========================================

export const getAirportById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = getValidId(req);

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Invalid airport ID",
      });
      return;
    }

    const airport = await Airport.findById(id);

    if (!airport) {
      res.status(404).json({
        success: false,
        message: "Airport not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: airport,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// UPDATE AIRPORT
// ==========================================

export const updateAirport = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = getValidId(req);

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Invalid airport ID",
      });
      return;
    }

    // Chỉ cho phép cập nhật các trường có trong Airport Model
    const allowedFields = [
      "name",
      "code",
      "city",
      "country",
      "address",
      "status",
    ] as const;

    const updateData: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    }

    const airport = await Airport.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!airport) {
      res.status(404).json({
        success: false,
        message: "Airport not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Airport updated successfully",
      data: airport,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// DELETE AIRPORT
// ==========================================

export const deleteAirport = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = getValidId(req);

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Invalid airport ID",
      });
      return;
    }

    const airport = await Airport.findById(id);

    if (!airport) {
      res.status(404).json({
        success: false,
        message: "Airport not found",
      });
      return;
    }

    // Kiểm tra sân bay có đang được chuyến bay sử dụng không
    const hasFlights = await Flight.exists({
      $or: [
        { departureAirportId: airport._id },
        { arrivalAirportId: airport._id },
      ],
    });

    if (hasFlights) {
      res.status(409).json({
        success: false,
        message:
          "Cannot delete airport because it is used by flights",
      });
      return;
    }

    await Airport.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Airport deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
