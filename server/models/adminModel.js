const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  employee: String,
  services: [String],
  slot: String,
  total: Number,
  bookingDate: String,
  time: String,
  status: { type: String, default: "pending" },
  adminTime: String,
  rejectReason: String,
});

module.exports = mongoose.models.Appointment || mongoose.model("Appointment", appointmentSchema);
