import mongoose, { Schema, Types, Document } from "mongoose";

export interface IPayment extends Document {
  bookingId: Types.ObjectId;
  amount: number;
  method: string;
  status: "pending" | "success" | "failed";
  transactionCode?: string;
  paidAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const paymentSchema = new Schema<IPayment>(
  {
    bookingId: {
      type: Schema.Types.ObjectId,
      ref: "Booking",
      required: [true, "Booking is required"],
    },

    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: 0,
    },

    method: {
      type: String,
      required: [true, "Payment method is required"],
      trim: true,
    },

    status: {
      type: String,
      enum: ["pending", "success", "failed"],
      default: "pending",
    },

    transactionCode: {
      type: String,
      trim: true,
    },

    paidAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

const Payment = mongoose.model<IPayment>("Payment", paymentSchema, "Payments");

export default Payment;
