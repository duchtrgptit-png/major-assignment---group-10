
import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";

import Aircraft from "../models/aircraft.model.js";
import Airline from "../models/airline.model.js";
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
// CREATE AIRCRAFT
// ==========================================

export const createAircraft = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const {
      airlineId,
      aircraftCode,
      model,
      manufacturer,
      totalSeats,
      seatConfiguration,
      status,
    } = req.body;

    if (
      typeof airlineId !== "string" ||
      !mongoose.isValidObjectId(airlineId)
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid airline ID",
      });
      return;
    }

    const airline = await Airline.findById(airlineId);

    if (!airline) {
      res.status(404).json({
        success: false,
        message: "Airline not found",
      });
      return;
    }

    if (airline.status !== "active") {
      res.status(400).json({
        success: false,
        message: "Cannot create aircraft for an inactive airline",
      });
      return;
    }

    const aircraft = await Aircraft.create({
      airlineId,
      aircraftCode,
      model,
      manufacturer,
      totalSeats,
      seatConfiguration,
      status,
    });

    res.status(201).json({
      success: true,
      message: "Aircraft created successfully",
      data: aircraft,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// GET ALL AIRCRAFTS
// ==========================================

export const getAllAircrafts = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const aircrafts = await Aircraft.find()
      .populate("airlineId", "name code")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: aircrafts.length,
      data: aircrafts,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// GET AIRCRAFT BY ID
// ==========================================

export const getAircraftById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = getValidId(req);

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Invalid aircraft ID",
      });
      return;
    }

    const aircraft = await Aircraft.findById(id).populate(
      "airlineId",
      "name code"
    );

    if (!aircraft) {
      res.status(404).json({
        success: false,
        message: "Aircraft not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: aircraft,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// UPDATE AIRCRAFT
// ==========================================

export const updateAircraft = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = getValidId(req);

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Invalid aircraft ID",
      });
      return;
    }

    const aircraftId = new mongoose.Types.ObjectId(id);

    const existingAircraft = await Aircraft.findById(aircraftId);

    if (!existingAircraft) {
      res.status(404).json({
        success: false,
        message: "Aircraft not found",
      });
      return;
    }

    // Chỉ cho phép cập nhật những trường hợp lệ
    const allowedFields = [
      "airlineId",
      "aircraftCode",
      "model",
      "manufacturer",
      "totalSeats",
      "seatConfiguration",
      "status",
    ] as const;

    const updateData: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    }

    // Kiểm tra Airline nếu người dùng thay đổi airlineId
    if (updateData.airlineId !== undefined) {
      const newAirlineId = updateData.airlineId;

      if (
        typeof newAirlineId !== "string" ||
        !mongoose.isValidObjectId(newAirlineId)
      ) {
        res.status(400).json({
          success: false,
          message: "Invalid airline ID",
        });
        return;
      }

      const airline = await Airline.findById(newAirlineId);

      if (!airline) {
        res.status(404).json({
          success: false,
          message: "Airline not found",
        });
        return;
      }

      if (airline.status !== "active") {
        res.status(400).json({
          success: false,
          message: "Cannot assign aircraft to an inactive airline",
        });
        return;
      }

      // Không đổi Airline nếu máy bay đã được sử dụng trong chuyến bay
      const hasFlights = await Flight.exists({
        aircraftId,
      });

      if (
        hasFlights &&
        String(newAirlineId) !== String(existingAircraft.airlineId)
      ) {
        res.status(409).json({
          success: false,
          message:
            "Cannot change airline because this aircraft is used by flights",
        });
        return;
      }
    }

    const updatedAircraft = await Aircraft.findByIdAndUpdate(
      aircraftId,
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    ).populate("airlineId", "name code");

    if (!updatedAircraft) {
      res.status(404).json({
        success: false,
        message: "Aircraft not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Aircraft updated successfully",
      data: updatedAircraft,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// DELETE AIRCRAFT
// ==========================================

export const deleteAircraft = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = getValidId(req);

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Invalid aircraft ID",
      });
      return;
    }

    const aircraftId = new mongoose.Types.ObjectId(id);

    const aircraft = await Aircraft.findById(aircraftId);

    if (!aircraft) {
      res.status(404).json({
        success: false,
        message: "Aircraft not found",
      });
      return;
    }

    // Không xóa máy bay đang được chuyến bay sử dụng
    const hasFlights = await Flight.exists({
      aircraftId,
    });

    if (hasFlights) {
      res.status(409).json({
        success: false,
        message: "Cannot delete aircraft because it is used by flights",
      });
      return;
    }

    await Aircraft.findByIdAndDelete(aircraftId);

    res.status(200).json({
      success: true,
      message: "Aircraft deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
