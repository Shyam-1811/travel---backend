// bookingModel.js

import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    fullName: {
      type: String,
      required: true,
    },
    tourName: {
      type: String,
      required: true,
    },
    totalPrice: {
      type: Number,
      required: true,
    },
    maxGroupSize: {
      type: Number,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);
// backend/models/Booking.js (extend existing)
const BookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  tourId: { type: mongoose.Schema.Types.ObjectId, ref: "Tour" },
  passengers: [{ name: String, age: Number }],
  flight: { type: mongoose.Schema.Types.ObjectId, ref: "Flight" },
  transport: [String], // ids or string names
  guide: { type: mongoose.Schema.Types.ObjectId, ref: "Guide" },
  grossPrice: Number,
  status: { type: String, default: "pending" }
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);
