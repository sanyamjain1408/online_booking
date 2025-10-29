const express = require("express");
const router = express.Router();
const Appointment = require("../models/appointment");
const {createAppointment, getAppointments,updateStatus,deleteAppointment, } = require("../controllers/appointmentController");

// 🟢 Get all appointments
router.get("/",getAppointments );

// 🟢 Create new appointment
router.post("/", createAppointment);

// 🟢 Delete appointment
router.delete("/:id", deleteAppointment);

module.exports = router;
