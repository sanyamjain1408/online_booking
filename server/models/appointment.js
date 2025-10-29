const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  name: String,
  phone: String,
  employee: String,
  services: [String],
  slot: String,
  date: String,
  total: Number,
  status: {
    type: String,
    default: "pending", // default when client books
  },
  approvedTime: String,
  rejectReason: String,
},{timestamps:true});

module.exports = mongoose.model("Appointment", appointmentSchema);
