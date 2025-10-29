import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ClientHome = () => {
  const navigate = useNavigate();

  const [employees] = useState(["Ramesh", "Suresh", "Ankit"]);
  const [services] = useState([
    { name: "Hair Cut", price: 200 },
    { name: "Beard Trim", price: 100 },
    { name: "Hair Wash", price: 150 },
    { name: "Waxing", price: 250 },
  ]);

  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [requests, setRequests] = useState([]);

  const API_BASE = "http://localhost:5000/api/appointments";

  const timeSlots = [
    "10:00 AM - 12:00 PM",
    "12:00 PM - 2:00 PM",
    "2:00 PM - 4:00 PM",
    "4:00 PM - 6:00 PM",
    "6:00 PM - 8:00 PM",
  ];

  // ✅ Check login
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/");
  }, [navigate]);

  // ✅ Fetch all user's bookings
  const fetchBookings = async () => {
    try {
      const res = await fetch(API_BASE);
      const data = await res.json();
      setRequests(data);
    } catch (err) {
      console.error("❌ Error fetching bookings:", err);
    }
  };

  // ✅ Auto refresh every 10 seconds (for updated admin status)
  useEffect(() => {
    fetchBookings();
    const interval = setInterval(fetchBookings, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const handleBack = () => {
    navigate("/");
  };

  const handleServiceChange = (service) => {
    if (selectedServices.includes(service.name)) {
      setSelectedServices(selectedServices.filter((s) => s !== service.name));
    } else {
      setSelectedServices([...selectedServices, service.name]);
    }
  };

  const totalPrice = services
    .filter((s) => selectedServices.includes(s.name))
    .reduce((acc, cur) => acc + cur.price, 0);

  // ✅ Submit new appointment request
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !phone || !selectedEmployee || !selectedServices.length || !selectedSlot || !selectedDate) {
      alert("Please fill all fields before submitting!");
      return;
    }

    const now = new Date();

    const bookingData = {
      name: name,
      phone: phone,
      employee: selectedEmployee,
      services: selectedServices,
      slot: selectedSlot,
      date: selectedDate,
      total: totalPrice,
    };

    try {
      const res = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      const data = await res.json();
      console.log("✅ Sent to backend:", data);

      alert("Appointment request sent successfully!");
      fetchBookings(); // refresh list
      setName("");
      setPhone("");
      setSelectedEmployee("");
      setSelectedServices([]);
      setSelectedSlot("");
      setSelectedDate("");
    } catch (error) {
      console.error("❌ Error sending data:", error);
      alert("Failed to send request. Check server connection.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
      setRequests(requests.filter((req) => req._id !== id));
    } catch (err) {
      console.error("❌ Delete failed:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#11120F] text-white relative p-6">
      {/* 🔙 Back button */}
      <button
        onClick={handleBack}
        className="absolute top-4 left-4 bg-gray-700 px-4 py-2 rounded-md hover:bg-gray-600"
      >
        ⬅ Back
      </button>

      {/* 🚪 Logout button */}
      <button
        onClick={handleLogout}
        className="absolute top-4 right-4 bg-red-600 px-4 py-2 rounded-md hover:bg-red-700"
      >
        Logout
      </button>

      {/* Booking Form */}
      <div className="max-w-3xl mx-auto bg-[#222222] rounded-2xl p-6 mt-16 shadow-lg">
        <h2 className="text-3xl font-bold text-center text-[#FBB034] mb-6">
          Book Your Salon Appointment 💈
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block mb-1 text-gray-300 font-medium">
              Your Name
            </label>
            <input
              type="text"
              className="w-full p-2 rounded-md bg-[#11120F] border border-gray-400"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block mb-1 text-gray-300 font-medium">
              Phone Number
            </label>
            <input
              type="text"
              className="w-full p-2 rounded-md bg-[#11120F] border border-gray-400"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
            />
          </div>

          {/* Employee */}
          <div>
            <label className="block mb-1 text-gray-300 font-medium">
              Select Barber / Employee
            </label>
            <select
              className="w-full p-2 rounded-md bg-[#11120F] border border-gray-400"
              value={selectedEmployee}
              onChange={(e) => setSelectedEmployee(e.target.value)}
            >
              <option value="">-- Select Employee --</option>
              {employees.map((emp, i) => (
                <option key={i} value={emp}>
                  {emp}
                </option>
              ))}
            </select>
          </div>

          {/* Services */}
          <div>
            <label className="block mb-1 text-gray-300 font-medium">
              Select Services
            </label>
            <div className="grid grid-cols-2 gap-2">
              {services.map((service, i) => (
                <label
                  key={i}
                  className="flex items-center space-x-2 bg-[#333333] p-2 rounded-md cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedServices.includes(service.name)}
                    onChange={() => handleServiceChange(service)}
                  />
                  <span>
                    {service.name} - ₹{service.price}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Date Picker */}
          <div>
            <label className="block mb-1 text-gray-300 font-medium">
              Select Date
            </label>
            <input
              type="date"
              className="w-full p-2 rounded-md bg-[#11120F] border border-gray-400 text-white"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          {/* Time Slots */}
          <div>
            <label className="block mb-1 text-gray-300 font-medium">
              Select Time Slot
            </label>
            <select
              className="w-full p-2 rounded-md bg-[#11120F] border border-gray-400"
              value={selectedSlot}
              onChange={(e) => setSelectedSlot(e.target.value)}
            >
              <option value="">-- Select Time Slot --</option>
              {timeSlots.map((slot, i) => (
                <option key={i} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          {/* Total */}
          <div className="text-xl font-semibold text-right">
            Total: ₹{totalPrice}
          </div>

          <button
            type="submit"
            className="w-full bg-[#FBB034] py-2 rounded-md font-semibold hover:bg-[#fc9c02]"
          >
            Send Appointment Request
          </button>
        </form>
      </div>

      {/* Appointment List */}
      <div className="max-w-3xl mx-auto mt-10 bg-[#1E1E1E] p-6 rounded-2xl">
        <h3 className="text-2xl font-semibold mb-4 text-[#FBB034]">
          Your Appointment Requests
        </h3>

        {requests.length === 0 ? (
          <p className="text-gray-400">No requests yet.</p>
        ) : (
          <ul className="space-y-3">
            {requests.map((req, index) => (
              <li
                key={index}
                className="bg-[#2C2C2C] p-3 rounded-md border border-gray-600"
              >
                <div className="flex justify-between text-sm text-gray-300 mb-1">
                  <span>
                    {req.status === "approved"
                      ? "✅ Approved"
                      : req.status === "rejected"
                      ? `❌ Rejected (${req.rejectReason || "No reason"})`
                      : "⏳ Pending Approval"}
                  </span>
                  <span>📅 {req.date}</span>
                </div>

                <p>
                  <strong>Barber:</strong> {req.employee}
                </p>
                <p>
                  <strong>Services:</strong>{" "}
                  {Array.isArray(req.services)
                    ? req.services.join(", ")
                    : req.services}
                </p>
                <p>
                  <strong>Slot:</strong> {req.slot}
                </p>
                <p>
                  <strong>Total:</strong> ₹{req.total}
                </p>
                {req.status === "approved" && req.approvedTime && (
                  <p>
                    <strong>Approved Time:</strong> {req.approvedTime}
                  </p>
                )}

                {req.status === "pending" && (
                  <button
                    onClick={() => handleDelete(req._id)}
                    className="mt-3 bg-red-600 px-3 py-1 rounded-md hover:bg-red-700"
                  >
                    Delete
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ClientHome;
