const Appointment = require("../models/appointment");

// 📌 Create new appointment
const createAppointment = async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.status(201).json({ message: "Appointment request sent!", appointment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 📌 Get all appointments (for Admin)
const getAppointments = async (req, res) => {
  try {
    const data = await Appointment.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📌 Update status (Admin approves/rejects)
const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, approvedTime } = req.body;
    const updated = await Appointment.findByIdAndUpdate(
      id,
      { status, approvedTime },
      { new: true }
    );
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 📌 Delete appointment (optional)
const deleteAppointment =async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// ✅ CommonJS export
module.exports = {
  createAppointment,
  getAppointments,
  updateStatus,
  deleteAppointment,
  
};
