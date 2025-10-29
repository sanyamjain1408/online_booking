const express = require("express");
const router = express.Router();
const Appointment = require("../models/appointment");

const { getPendingAppointments,approveAppointment,rejectAppointment,getAppointmentHistory} = require("../controllers/adminController");

// 🧠 GET all pending appointments
router.get("/pending",getPendingAppointments);

// ✅ APPROVE appointment
router.put("/approve/:id",approveAppointment );

// ❌ REJECT appointment
router.put("/reject/:id", rejectAppointment);

// 📜 GET appointment history (approved + rejected)
router.get("/history", getAppointmentHistory);

module.exports = router;
