import mongoose from "mongoose";

const driverSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  status: { type: String, default: "active" },
  location: String,
  rating: Number,
  experience: Number,
}, { timestamps: true });

export default mongoose.model("Driver", driverSchema);