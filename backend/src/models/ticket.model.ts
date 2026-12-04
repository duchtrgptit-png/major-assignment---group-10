import mongoose, { Schema, Types, Document } from "mongoose";

export interface ITicket extends Document {
  ticketNumber: string;
  bookingId: Types.ObjectId;
  flightId: Types.ObjectId;
  passengerName: string;
  seatNumber: string;
  ticketClass: "economy" | "business";
  status: "issued" | "cancelled";
  createdAt: Date;
  updatedAt: Date;
}

const ticketSchema = new Schema<ITicket>(
  {
    ticketNumber: {
      type: String,
      required: [true, "Ticket number is required"],
      unique: true,
      uppercase: true,
      trim: true,
    },

    bookingId: {
      type: Schema.Types.ObjectId,
      ref: "Booking",
      required: [true, "Booking is required"],
    },

    flightId: {
      type: Schema.Types.ObjectId,
      ref: "Flight",
      required: [true, "Flight is required"],
    },

    passengerName: {
      type: String,
      required: [true, "Passenger name is required"],
      trim: true,
    },

    seatNumber: {
    type: String,
    required: [true, "Seat number is required"],
    uppercase: true,
    trim: true,
  },

    ticketClass: {
      type: String,
      enum: ["economy", "business"],
      default: "economy",
    },

    status: {
      type: String,
      enum: ["issued", "cancelled"],
      default: "issued",
    },
  },
  {
    timestamps: true,
  },
);

ticketSchema.index(
  { flightId: 1, seatNumber: 1 },
  {
    unique: true,
    partialFilterExpression: {
      status: "issued",
      seatNumber: { $type: "string" },
    },
  },
);

const Ticket = mongoose.model<ITicket>("Ticket", ticketSchema, "Tickets");

export default Ticket;
