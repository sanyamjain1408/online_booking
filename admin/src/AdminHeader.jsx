import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function AdminHeader() {
  const location = useLocation();

  return (
    <header className="bg-gray-900 text-white py-4 shadow-md">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Left: App Name */}
        <h1 className="text-2xl font-bold tracking-wide">
          Barber <span className="text-yellow-400">Admin Panel</span>
        </h1>

        {/* Right: Navigation */}
        <nav className="space-x-8 text-lg font-medium">
          <Link
            to="/"
            className={`hover:text-yellow-400 ${
              location.pathname === "/admin" ? "text-yellow-400" : ""
            }`}
          >
            Home
          </Link>
          <Link
            to="/adminhistory"
            className={`hover:text-yellow-400 ${
              location.pathname === "/admin/history" ? "text-yellow-400" : ""
            }`}
          >
            History
          </Link>
        </nav>
      </div>
    </header>
  );
}
