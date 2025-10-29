import React, { useEffect, useState } from "react";

export default function AdminPanel() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(""); // track id of current action
  const API_BASE = "http://localhost:5000/api/admin"; //  base URL corrected

  //  Fetch pending appointments from backend
  const fetchPending = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/pending`);
      if (!res.ok) throw new Error("Failed to fetch data");
      const data = await res.json();

      // add local fields for input handling
      const withLocal = data.map((b) => ({
        ...b,
        localAdminTime: "",
        localRejectReason: "",
      }));
      setBookings(withLocal);
    } catch (err) {
      console.error("Fetch error:", err);
      alert(" Failed to load bookings. Check backend or MongoDB connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  // Approve Appointment
  const handleApprove = async (id, adminTime) => {
    if (!adminTime) return alert("Please enter time before approving.");
    setActionLoading(id);
    try {
      const res = await fetch(`${API_BASE}/approve/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approvedTime: adminTime }),
      });
      if (!res.ok) throw new Error("Approve failed");
      await res.json();
      setBookings((prev) => prev.filter((b) => b._id !== id));
      alert("Booking approved successfully!");
    } catch (err) {
      console.error("Approve error:", err);
      alert(" Approve failed. Check server logs.");
    } finally {
      setActionLoading("");
    }
  };

  // Reject Appointment
  const handleReject = async (id, reason) => {
    if (!reason) return alert("Please enter rejection reason.");
    setActionLoading(id);
    try {
      const res = await fetch(`${API_BASE}/reject/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rejectReason: reason }),
      });
      if (!res.ok) throw new Error("Reject failed");
      await res.json();
      setBookings((prev) => prev.filter((b) => b._id !== id));
      alert("Booking rejected successfully!");
    } catch (err) {
      console.error("Reject error:", err);
      alert(" Reject failed. Check server logs.");
    } finally {
      setActionLoading("");
    }
  };

  // Update local input fields
  const setLocalField = (id, field, value) => {
    setBookings((prev) =>
      prev.map((b) => (b._id === id ? { ...b, [field]: value } : b))
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6">
          Admin Panel — Pending Appointments
        </h1>

        <div className="flex justify-between items-center mb-4">
          <button
            onClick={fetchPending}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            🔄 Refresh
          </button>
          <div className="text-sm text-gray-600">
            {loading ? "Loading..." : `${bookings.length} pending`}
          </div>
        </div>

        {/* Loader / Empty / Cards */}
        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading...</div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-12 text-gray-600">
            No pending bookings found.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {bookings.map((b) => (
              <div
                key={b._id}
                className="bg-white shadow rounded-xl p-5 border border-gray-200"
              >
                {/* Top Info */}
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold text-lg">{b.name || "Unnamed"}</p>
                    <p className="text-sm text-gray-600">
                      📞 {b.phone || b.number || "-"}
                    </p>
                  </div>
                  <div className="text-xs text-yellow-600 font-semibold">
                    ⏳ Pending
                  </div>
                </div>

                {/* Booking Details */}
                <div className="text-sm text-gray-700 mb-2">
                  <p>
                    🧾 <span className="font-medium">Services:</span>{" "}
                    {Array.isArray(b.services)
                      ? b.services.join(", ")
                      : b.services || "-"}
                  </p>
                  <p>
                    🕒 <span className="font-medium">Slot:</span> {b.slot || "-"}
                  </p>
                  <p>
                    🕒 <span className="font-medium">employee:</span> {b.employee || "-"}
                  </p>
                  <p>
                    📅 <span className="font-medium">Date:</span>{" "}
                    {b.date || b.bookingDate || "-"}
                  </p>
                  <p>
                    💰 <span className="font-medium">Total:</span>{" "}
                    {b.total ? `₹${b.total}` : "-"}
                  </p>
                </div>

                {/* Approve Section */}
                <div className="mt-3">
                  <label className="text-sm text-gray-600">
                    ⏰ Give Time (e.g. 2:30 PM)
                  </label>
                  <input
                    type="text"
                    value={b.localAdminTime}
                    onChange={(e) =>
                      setLocalField(b._id, "localAdminTime", e.target.value)
                    }
                    placeholder="Enter time to confirm"
                    className="w-full border rounded-md p-2 mt-1 mb-2 text-sm"
                  />
                  <button
                    onClick={() => handleApprove(b._id, b.localAdminTime)}
                    disabled={actionLoading === b._id}
                    className="w-full bg-green-600 text-white py-2 rounded-md mb-3 hover:bg-green-700 disabled:opacity-50"
                  >
                    {actionLoading === b._id ? "Approving..." : "✅ Accept"}
                  </button>

                  {/* Reject Section */}
                  <label className="text-sm text-gray-600">🚫 Reject Reason</label>
                  <input
                    type="text"
                    value={b.localRejectReason}
                    onChange={(e) =>
                      setLocalField(b._id, "localRejectReason", e.target.value)
                    }
                    placeholder="Enter reason"
                    className="w-full border rounded-md p-2 mt-1 mb-2 text-sm"
                  />
                  <button
                    onClick={() => handleReject(b._id, b.localRejectReason)}
                    disabled={actionLoading === b._id}
                    className="w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700 disabled:opacity-50"
                  >
                    {actionLoading === b._id ? "Rejecting..." : "Reject"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
