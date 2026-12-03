
import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";

import Flight from "../models/flight.model.js";
import Airline from "../models/airline.model.js";
import Aircraft from "../models/aircraft.model.js";
import Airport from "../models/airport.model.js";
import Booking from "../models/booking.model.js";

// ==========================================
// HELPER: VALIDATE OBJECT ID
// ==========================================

const getValidId = (req: Request): string | null => {
  const id: unknown = req.params.id;

  if (typeof id !== "string") return null;
  if (!mongoose.isValidObjectId(id)) return null;

  return id;
};

// ==========================================
// HELPER: PARSE DATE
// ==========================================

const parseFlightDate = (
  value: unknown,
  fallback: Date
): Date => {
  if (value === undefined) {
    return new Date(fallback);
  }

  if (value instanceof Date) {
    return new Date(value);
  }

  if (typeof value === "string" || typeof value === "number") {
    return new Date(value);
  }

  return new Date(NaN);
};

// ==========================================
// VALIDATE FLIGHT REFERENCES
// ==========================================

const validateFlightReferences = async (data: {
  airlineId: unknown;
  aircraftId: unknown;
  departureAirportId: unknown;
  arrivalAirportId: unknown;
}) => {
  const {
    airlineId,
    aircraftId,
    departureAirportId,
    arrivalAirportId,
  } = data;

  const ids = [
    airlineId,
    aircraftId,
    departureAirportId,
    arrivalAirportId,
  ];

  if (
    !ids.every(
      (id) => typeof id === "string" && mongoose.isValidObjectId(id)
    )
  ) {
    return {
      valid: false as const,
      message: "One or more IDs are invalid",
    };
  }

  const [airline, aircraft, departureAirport, arrivalAirport] =
    await Promise.all([
      Airline.findById(airlineId),
      Aircraft.findById(aircraftId),
      Airport.findById(departureAirportId),
      Airport.findById(arrivalAirportId),
    ]);

  if (!airline) {
    return { valid: false as const, message: "Airline not found" };
  }

  if (airline.status !== "active") {
    return { valid: false as const, message: "Selected airline is inactive" };
  }

  if (!aircraft) {
    return { valid: false as const, message: "Aircraft not found" };
  }

  if (aircraft.status !== "active") {
    return { valid: false as const, message: "Selected aircraft is not active" };
  }

  if (!departureAirport) {
    return {
      valid: false as const,
      message: "Departure airport not found",
    };
  }

  if (departureAirport.status !== "active") {
    return {
      valid: false as const,
      message: "Departure airport is inactive",
    };
  }

  if (!arrivalAirport) {
    return {
      valid: false as const,
      message: "Arrival airport not found",
    };
  }

  if (arrivalAirport.status !== "active") {
    return {
      valid: false as const,
      message: "Arrival airport is inactive",
    };
  }

  if (departureAirport._id.equals(arrivalAirport._id)) {
    return {
      valid: false as const,
      message: "Departure and arrival airports must be different",
    };
  }

  if (!aircraft.airlineId.equals(airline._id)) {
    return {
      valid: false as const,
      message: "Aircraft does not belong to the selected airline",
    };
  }

  return { valid: true as const };
};

// ==========================================
// CHECK AIRCRAFT SCHEDULE
// ==========================================

const checkAircraftSchedule = async (
  aircraftId: string,
  departureTime: Date,
  arrivalTime: Date,
  excludeFlightId?: string
) => {
  const filter: Record<string, unknown> = {
    aircraftId: new mongoose.Types.ObjectId(aircraftId),
    status: {
      $in: ["scheduled", "delayed"],
    },
    departureTime: {
      $lt: arrivalTime,
    },
    arrivalTime: {
      $gt: departureTime,
    },
  };

  if (excludeFlightId) {
    filter._id = {
      $ne: new mongoose.Types.ObjectId(excludeFlightId),
    };
  }

  return Flight.findOne(filter);
};

// ==========================================
// CREATE FLIGHT
// ==========================================

export const createFlight = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const {
      flightNumber,
      airlineId,
      aircraftId,
      departureAirportId,
      arrivalAirportId,
      departureTime,
      arrivalTime,
      economyPrice,
      businessPrice,
      status,
    } = req.body;

    const referenceResult = await validateFlightReferences({
      airlineId,
      aircraftId,
      departureAirportId,
      arrivalAirportId,
    });

    if (!referenceResult.valid) {
      res.status(400).json({
        success: false,
        message: referenceResult.message,
      });
      return;
    }

    const departure = parseFlightDate(departureTime, new Date());
    const arrival = parseFlightDate(arrivalTime, new Date());

    if (
      Number.isNaN(departure.getTime()) ||
      Number.isNaN(arrival.getTime()) ||
      arrival <= departure
    ) {
      res.status(400).json({
        success: false,
        message: "Arrival time must be after departure time",
      });
      return;
    }

    const conflict = await checkAircraftSchedule(
      aircraftId,
      departure,
      arrival
    );

    if (conflict) {
      res.status(409).json({
        success: false,
        message: "Aircraft already has a flight scheduled during this time",
        conflictFlight: conflict.flightNumber,
      });
      return;
    }

    const flight = await Flight.create({
      flightNumber,
      airlineId,
      aircraftId,
      departureAirportId,
      arrivalAirportId,
      departureTime: departure,
      arrivalTime: arrival,
      economyPrice,
      businessPrice,
      status,
    });

    res.status(201).json({
      success: true,
      message: "Flight created successfully",
      data: flight,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// GET ALL FLIGHTS
// ==========================================

export const getAllFlights = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Không sử dụng mongoose.FilterQuery
    const filter: Record<string, unknown> = {};

    const {
      departureAirportId,
      arrivalAirportId,
      date,
      status,
      flightNumber,
      airlineId,
      minPrice,
      maxPrice,
      minBusinessPrice,
      maxBusinessPrice,
      departureFrom,
      departureTo,
    } = req.query;

    // Departure airport
    if (typeof departureAirportId === "string") {
      if (!mongoose.isValidObjectId(departureAirportId)) {
        res.status(400).json({
          success: false,
          message: "Invalid departureAirportId",
        });
        return;
      }

      filter.departureAirportId = new mongoose.Types.ObjectId(
        departureAirportId
      );
    }

    // Arrival airport
    if (typeof arrivalAirportId === "string") {
      if (!mongoose.isValidObjectId(arrivalAirportId)) {
        res.status(400).json({
          success: false,
          message: "Invalid arrivalAirportId",
        });
        return;
      }

      filter.arrivalAirportId = new mongoose.Types.ObjectId(
        arrivalAirportId
      );
    }

    // Departure date
    if (typeof date === "string") {
      const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date);
      const startDate = new Date(`${date}T00:00:00.000Z`);

      if (
        !validDate ||
        Number.isNaN(startDate.getTime()) ||
        startDate.toISOString().slice(0, 10) !== date
      ) {
        res.status(400).json({
          success: false,
          message: "Invalid date. Use YYYY-MM-DD",
        });
        return;
      }

      const endDate = new Date(startDate);
      endDate.setUTCDate(endDate.getUTCDate() + 1);

      filter.departureTime = {
        $gte: startDate,
        $lt: endDate,
      };
    }

    // Status
    if (typeof status === "string") {
      const allowedStatuses = [
        "scheduled",
        "delayed",
        "cancelled",
        "completed",
      ];

      if (!allowedStatuses.includes(status)) {
        res.status(400).json({
          success: false,
          message: "Invalid flight status",
        });
        return;
      }

      filter.status = status;
    }

    // Flight number
    if (typeof flightNumber === "string" && flightNumber.trim()) {
      const keyword = flightNumber.trim().replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.flightNumber = {
        $regex: keyword,
        $options: "i",
      };
    }

    // Airline
    if (typeof airlineId === "string") {
      if (!mongoose.isValidObjectId(airlineId)) {
        res.status(400).json({
          success: false,
          message: "Invalid airline ID",
        });
        return;
      }

      filter.airlineId = new mongoose.Types.ObjectId(airlineId);
    }

    // Economy price
    if (minPrice !== undefined || maxPrice !== undefined) {
      const min = minPrice !== undefined ? Number(minPrice) : 0;
      const max = maxPrice !== undefined ? Number(maxPrice) : Infinity;

      if (
        !Number.isFinite(min) ||
        min < 0 ||
        (maxPrice !== undefined && (!Number.isFinite(max) || max < 0))
      ) {
        res.status(400).json({
          success: false,
          message: "Invalid price range",
        });
        return;
      }

      if (min > max) {
        res.status(400).json({
          success: false,
          message: "minPrice cannot be greater than maxPrice",
        });
        return;
      }

      filter.economyPrice = {
        $gte: min,
        ...(maxPrice !== undefined && { $lte: max }),
      };
    }

    // Business price
    if (
      minBusinessPrice !== undefined ||
      maxBusinessPrice !== undefined
    ) {
      const min =
        minBusinessPrice !== undefined ? Number(minBusinessPrice) : 0;

      const max =
        maxBusinessPrice !== undefined
          ? Number(maxBusinessPrice)
          : Infinity;

      if (
        !Number.isFinite(min) ||
        min < 0 ||
        (maxBusinessPrice !== undefined && (!Number.isFinite(max) || max < 0))
      ) {
        res.status(400).json({
          success: false,
          message: "Invalid business price range",
        });
        return;
      }

      if (min > max) {
        res.status(400).json({
          success: false,
          message: "minBusinessPrice cannot be greater than maxBusinessPrice",
        });
        return;
      }

      filter.businessPrice = {
        $gte: min,
        ...(maxBusinessPrice !== undefined && { $lte: max }),
      };
    }

    // Departure time range
    if (departureFrom !== undefined || departureTo !== undefined) {
      const from =
        typeof departureFrom === "string"
          ? new Date(departureFrom)
          : undefined;

      const to =
        typeof departureTo === "string"
          ? new Date(departureTo)
          : undefined;

      if (
        (departureFrom !== undefined &&
          (!from || Number.isNaN(from.getTime()))) ||
        (departureTo !== undefined &&
          (!to || Number.isNaN(to.getTime())))
      ) {
        res.status(400).json({
          success: false,
          message: "Invalid departure time format",
        });
        return;
      }

      if (from && to && from > to) {
        res.status(400).json({
          success: false,
          message: "departureFrom cannot be greater than departureTo",
        });
        return;
      }

      filter.departureTime = {
        ...(typeof filter.departureTime === "object" &&
        filter.departureTime !== null
          ? filter.departureTime
          : {}),
        ...(from && { $gte: from }),
        ...(to && { $lte: to }),
      };
    }

    // Pagination
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    if (
      !Number.isInteger(page) ||
      !Number.isInteger(limit) ||
      page < 1 ||
      limit < 1 ||
      limit > 100
    ) {
      res.status(400).json({
        success: false,
        message: "Page must be >= 1 and limit must be between 1 and 100",
      });
      return;
    }

    const skip = (page - 1) * limit;

    // Sorting
    const sortBy =
      typeof req.query.sortBy === "string"
        ? req.query.sortBy
        : "departureTime";

    const order =
      typeof req.query.order === "string"
        ? req.query.order
        : "asc";

    const allowedSortFields = [
      "departureTime",
      "economyPrice",
      "businessPrice",
    ];

    if (!allowedSortFields.includes(sortBy)) {
      res.status(400).json({
        success: false,
        message: "Invalid sortBy field",
      });
      return;
    }

    if (!["asc", "desc"].includes(order)) {
      res.status(400).json({
        success: false,
        message: "Order must be asc or desc",
      });
      return;
    }

    const sortOrder: 1 | -1 = order === "asc" ? 1 : -1;

    const sortOptions: Record<string, 1 | -1> = {
      [sortBy]: sortOrder,
    };

    const [flights, total] = await Promise.all([
      Flight.find(filter)
        .populate("airlineId", "name code")
        .populate("aircraftId", "aircraftCode model manufacturer")
        .populate("departureAirportId", "name code city")
        .populate("arrivalAirportId", "name code city")
        .sort(sortOptions)
        .skip(skip)
        .limit(limit),

      Flight.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      count: flights.length,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      data: flights,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// GET FLIGHT BY ID
// ==========================================

export const getFlightById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = getValidId(req);

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Invalid flight ID",
      });
      return;
    }

    const flight = await Flight.findById(id)
      .populate("airlineId", "name code")
      .populate("aircraftId", "aircraftCode model manufacturer")
      .populate("departureAirportId", "name code city")
      .populate("arrivalAirportId", "name code city");

    if (!flight) {
      res.status(404).json({
        success: false,
        message: "Flight not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: flight,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// UPDATE FLIGHT
// ==========================================

export const updateFlight = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = getValidId(req);

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Invalid flight ID",
      });
      return;
    }

    const existingFlight = await Flight.findById(id);

    if (!existingFlight) {
      res.status(404).json({
        success: false,
        message: "Flight not found",
      });
      return;
    }

    const allowedFields = [
      "flightNumber",
      "airlineId",
      "aircraftId",
      "departureAirportId",
      "arrivalAirportId",
      "departureTime",
      "arrivalTime",
      "economyPrice",
      "businessPrice",
      "status",
    ] as const;

    const updateData: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    }

    const referenceResult = await validateFlightReferences({
      airlineId:
        updateData.airlineId ?? existingFlight.airlineId.toString(),

      aircraftId:
        updateData.aircraftId ?? existingFlight.aircraftId.toString(),

      departureAirportId:
        updateData.departureAirportId ??
        existingFlight.departureAirportId.toString(),

      arrivalAirportId:
        updateData.arrivalAirportId ??
        existingFlight.arrivalAirportId.toString(),
    });

    if (!referenceResult.valid) {
      res.status(400).json({
        success: false,
        message: referenceResult.message,
      });
      return;
    }

    const departureTime = parseFlightDate(
      updateData.departureTime,
      existingFlight.departureTime
    );

    const arrivalTime = parseFlightDate(
      updateData.arrivalTime,
      existingFlight.arrivalTime
    );

    if (
      Number.isNaN(departureTime.getTime()) ||
      Number.isNaN(arrivalTime.getTime()) ||
      arrivalTime <= departureTime
    ) {
      res.status(400).json({
        success: false,
        message: "Arrival time must be after departure time",
      });
      return;
    }

    // Validate prices
    for (const field of ["economyPrice", "businessPrice"] as const) {
      const price = updateData[field];

      if (
        price !== undefined &&
        (typeof price !== "number" ||
          !Number.isFinite(price) ||
          price < 0)
      ) {
        res.status(400).json({
          success: false,
          message: `${field} must be a valid non-negative number`,
        });
        return;
      }
    }

    const aircraftId =
      typeof updateData.aircraftId === "string"
        ? updateData.aircraftId
        : existingFlight.aircraftId.toString();

    const updatedStatus =
      updateData.status ?? existingFlight.status;

    if (
      updatedStatus !== "scheduled" &&
      updatedStatus !== "delayed" &&
      updatedStatus !== "cancelled" &&
      updatedStatus !== "completed"
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid flight status",
      });
      return;
    }

    if (
      updatedStatus === "scheduled" ||
      updatedStatus === "delayed"
    ) {
      const conflict = await checkAircraftSchedule(
        aircraftId,
        departureTime,
        arrivalTime,
        id
      );

      if (conflict) {
        res.status(409).json({
          success: false,
          message: "Aircraft already has a flight scheduled during this time",
          conflictFlight: conflict.flightNumber,
        });
        return;
      }
    }

    updateData.departureTime = departureTime;
    updateData.arrivalTime = arrivalTime;

    const flight = await Flight.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    )
      .populate("airlineId", "name code")
      .populate("aircraftId", "aircraftCode model manufacturer")
      .populate("departureAirportId", "name code city")
      .populate("arrivalAirportId", "name code city");

    if (!flight) {
      res.status(404).json({
        success: false,
        message: "Flight not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Flight updated successfully",
      data: flight,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// DELETE FLIGHT
// ==========================================

export const deleteFlight = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = getValidId(req);

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Invalid flight ID",
      });
      return;
    }

    const flight = await Flight.findById(id);

    if (!flight) {
      res.status(404).json({
        success: false,
        message: "Flight not found",
      });
      return;
    }

    const hasBookings = await Booking.exists({
      flightId: flight._id,
    });

    if (hasBookings) {
      res.status(409).json({
        success: false,
        message: "Cannot delete flight because it has existing bookings",
      });
      return;
    }

    await Flight.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Flight deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// CUSTOMER: SEARCH FLIGHTS
// ==========================================

export const searchFlights = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const from =
      typeof req.query.from === "string"
        ? req.query.from.trim().toUpperCase()
        : "";

    const to =
      typeof req.query.to === "string"
        ? req.query.to.trim().toUpperCase()
        : "";

    const date =
      typeof req.query.date === "string"
        ? req.query.date.trim()
        : "";

    if (!from || !to || !date) {
      res.status(400).json({
        success: false,
        message:
          "Departure airport, arrival airport and date are required",
      });
      return;
    }

    if (!/^[A-Z]{3}$/.test(from) || !/^[A-Z]{3}$/.test(to)) {
      res.status(400).json({
        success: false,
        message: "Airport codes must contain exactly 3 letters",
      });
      return;
    }

    if (from === to) {
      res.status(400).json({
        success: false,
        message: "Departure and arrival airports must be different",
      });
      return;
    }

    const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date);
    const startDate = new Date(`${date}T00:00:00.000Z`);

    if (
      !validDate ||
      Number.isNaN(startDate.getTime()) ||
      startDate.toISOString().slice(0, 10) !== date
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid date. Use YYYY-MM-DD",
      });
      return;
    }

    const endDate = new Date(startDate);
    endDate.setUTCDate(endDate.getUTCDate() + 1);

    const [departureAirport, arrivalAirport] = await Promise.all([
      Airport.findOne({
        code: from,
        status: "active",
      }),

      Airport.findOne({
        code: to,
        status: "active",
      }),
    ]);

    if (!departureAirport || !arrivalAirport) {
      res.status(404).json({
        success: false,
        message:
          "Departure or arrival airport was not found or is inactive",
      });
      return;
    }

    const flights = await Flight.find({
      departureAirportId: departureAirport._id,
      arrivalAirportId: arrivalAirport._id,
      departureTime: {
        $gte: startDate,
        $lt: endDate,
      },
      status: {
        $in: ["scheduled", "delayed"],
      },
    })
      .populate("airlineId", "name code logo")
      .populate("aircraftId", "aircraftCode model manufacturer")
      .populate("departureAirportId", "name code city country")
      .populate("arrivalAirportId", "name code city country")
      .sort({ departureTime: 1 });

    res.status(200).json({
      success: true,
      count: flights.length,
      data: flights,
    });
  } catch (error) {
    next(error);
  }
};
