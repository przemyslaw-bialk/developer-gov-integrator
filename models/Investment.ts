import mongoose, { Schema } from "mongoose";

const investmentSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  lat: {
    type: Number,
    required: true,
  },
  lng: {
    type: Number,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  prospectus: {
    type: String,
  },
  userId: {
    type: String,
    required: true,
  },
});

export default mongoose.models.Investment ||
  mongoose.model("Investment", investmentSchema);
