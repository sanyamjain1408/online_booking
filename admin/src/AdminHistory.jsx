import React, { useEffect, useState } from "react";

const AdminHistory = () => {
  const [history, setHistory] = useState([]);

  const fetchHistory = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/history");
      const data = await res.json();
      setHistory(data);
    } catch (err) {
      console.error("Error fetching history:", err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        ✅ Admin History — Approved & Rejected Bookings
      </h1>

      {history.length === 0 ? (
        <p className="text-center text-gray-600">No history found.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {history.map((item) => (
            <div
              key={item._id}
              className="bg-white p-5 rounded-xl shadow border border-gray-200"
            >
              <h3 className="font-semibold text-lg">{item.name}</h3>
              <p>📞 {item.phone}</p>
              <p>🧾 Services: {item.services?.join(", ")}</p>
               <p>📅 Employee: {item.employee}</p>
              <p>📅 Date: {item.date}</p>
              <p>🕒 Slot: {item.slot}</p>
              <p>💰 Total: ₹{item.total}</p>
              <p>
                🏷️ Status:{" "}
                <span
                  className={
                    item.status === "approved"
                      ? "text-green-600 font-semibold"
                      : "text-red-600 font-semibold"
                  }
                >
                  {item.status}
                </span>
              </p>
              {item.status === "approved" && (
                <p>⏰ Approved Time: {item.approvedTime}</p>
              )}
              {item.status === "rejected" && (
                <p>🚫 Reason: {item.rejectReason}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminHistory;
