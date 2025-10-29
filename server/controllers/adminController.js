const Appointment = require("../models/appointment"); // ✅ Correct import

// 📌 Get all pending appointments
const getPendingAppointments = async (req, res) => {
  try {
    const pending = await Appointment.find({ status: "pending" }); // ✅ lowercase
    res.status(200).json(pending);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Approve appointment
const approveAppointment = async (req, res) => {
  try {
    const { approvedTime, employee } = req.body;
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: "approved", approvedTime ,employee},
      { new: true }
    );
    if (!appointment) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Approved successfully", appointment });
  } catch (error) {
    console.error("Approve error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ❌ Reject appointment
const rejectAppointment = async (req, res) => {
  try {
    const { rejectReason } = req.body;
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: "rejected", rejectReason },
      { new: true }
    );
    if (!appointment) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Rejected successfully", appointment });
  } catch (error) {
    console.error("Reject error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// 📜 Get appointment history (approved or rejected)
const getAppointmentHistory = async (req, res) => {
  try {
    const history = await Appointment.find({
      status: { $in: ["approved", "rejected"] },
    }).sort({ updatedAt: -1 }); // latest first
    res.status(200).json(history);
  } catch (error) {
    console.error("History fetch error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getPendingAppointments,
  approveAppointment,
  rejectAppointment,
  getAppointmentHistory
};
