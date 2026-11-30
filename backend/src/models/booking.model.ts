import mongoose, { Schema, Types, Document } from "mongoose";

export interface IPassenger {
  fullName: string;
  dateOfBirth: Date;
  passportNumber: string;
  ticketClass: "economy" | "business";
}

export interface IBooking extends Document {
  bookingCode: string;
  userId: Types.ObjectId;
  flightId: Types.ObjectId;
  passengers: IPassenger[];
  totalAmount: number;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: Date;
  updatedAt: Date;
}

const passengerSchema = new Schema<IPassenger>(
  {
    fullName: {
      type: String,
      required: [true, "Passenger full name is required"],
      trim: true,
    },
    dateOfBirth: {
      type: Date,
      required: [true, "Passenger date of birth is required"],
    },
    passportNumber: {
      type: String,
      required: [true, "Passport number is required"],
      uppercase: true,
      trim: true,
    },
    ticketClass: {
      type: String,
      enum: ["economy", "business"],
      default: "economy",
    },
  },
  { _id: false },
);

const bookingSchema = new Schema<IBooking>(
  {
    bookingCode: {
      type: String,
      required: [true, "Booking code is required"],
      unique: true,
      uppercase: true,
      trim: true,
    },

    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User is required"],
    },

    flightId: {
      type: Schema.Types.ObjectId,
      ref: "Flight",
      required: [true, "Flight is required"],
    },

    passengers: {
      type: [passengerSchema],
      validate: {
        validator: (value: IPassenger[]) => value.length > 0,
        message: "At least one passenger is required",
      },
    },

    totalAmount: {
      type: Number,
      required: [true, "Total amount is required"],
      min: 0,
    },

    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
);

const Booking = mongoose.model<IBooking>("Booking", bookingSchema, "Bookings");

export default Booking;
