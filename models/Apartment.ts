import mongoose, { Schema } from "mongoose";

const apartmentSchema = new Schema(
  {
    apartmentNumber: {
      type: String,
    },
    priceOfApartment: {
      type: Number,
    },
    pricePerMeterSquare: {
      type: Number,
    },
    apartmentArea: {
      type: Number,
    },
    status: {
      type: String,
      enum: ["AVAILABLE", "RESERVED", "SOLD"],
      default: "AVAILABLE",
    },
    createdBy: {
      type: String,
    },
    investmentId: {
      type: Schema.Types.ObjectId,
      ref: "Investment",
    },
  },
  { timestamps: true },
);

export default mongoose.models.Apartment ||
  mongoose.model("Apartment", apartmentSchema);
