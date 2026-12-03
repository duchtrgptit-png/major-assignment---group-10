
import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";

import Airline from "../models/airline.model.js";
import Aircraft from "../models/aircraft.model.js";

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
// CREATE AIRLINE
// ==========================================

export const createAirline = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const {
      name,
      code,
      logo,
      description,
      status,
    } = req.body;

    const airline = await Airline.create({
      name,
      code,
      logo,
      description,
      status,
    });

    res.status(201).json({
      success: true,
      message: "Airline created successfully",
      data: airline,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// GET ALL AIRLINES
// ==========================================

export const getAllAirlines = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const airlines = await Airline.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: airlines.length,
      data: airlines,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// GET AIRLINE BY ID
// ==========================================

export const getAirlineById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = getValidId(req);

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Invalid airline ID",
      });
      return;
    }

    const airline = await Airline.findById(id);

    if (!airline) {
      res.status(404).json({
        success: false,
        message: "Airline not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: airline,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// UPDATE AIRLINE
// ==========================================

export const updateAirline = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = getValidId(req);

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Invalid airline ID",
      });
      return;
    }

    // Chỉ cho phép cập nhật các trường có trong Airline Model
    const allowedFields = [
      "name",
      "code",
      "logo",
      "description",
      "status",
    ] as const;

    const updateData: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    }

    const airline = await Airline.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!airline) {
      res.status(404).json({
        success: false,
        message: "Airline not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Airline updated successfully",
      data: airline,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// DELETE AIRLINE
// ==========================================

export const deleteAirline = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = getValidId(req);

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Invalid airline ID",
      });
      return;
    }

    const airline = await Airline.findById(id);

    if (!airline) {
      res.status(404).json({
        success: false,
        message: "Airline not found",
      });
      return;
    }

    // Không xóa Airline nếu còn Aircraft tham chiếu
    const hasAircraft = await Aircraft.exists({
      airlineId: airline._id,
    });

    if (hasAircraft) {
      res.status(409).json({
        success: false,
        message:
          "Cannot delete airline because it still has aircraft",
      });
      return;
    }

    await Airline.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Airline deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
