import mongoose from "mongoose";

const loadSchema = new mongoose.Schema({
  title: String,
  pickupLocation: String,
  deliveryLocation: String,
  assignedDriver: { type: mongoose.Schema.Types.ObjectId, ref: "Driver" },
  status: { type: String, default: "pending" },
  payment: Number,
  priority: String,
}, { timestamps: true });

export default mongoose.model("Load", loadSchema);