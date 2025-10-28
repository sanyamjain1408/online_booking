import React from "react";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="flex items-center justify-between bg-gray-100 shadow-md px-10 py-3 sticky top-0 z-10">
      {/* Left: App Name */}
      <h2 className="text-2xl font-semibold text-gray-800">BarBer</h2>

      {/* Center: Navigation */}
      <nav>
        <ul className="flex gap-16 list-none mr-32 p-0 ">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-orange-700 text-lg font-semibold"
                  : "text-gray-700 hover:text-orange-500"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "text-orange-700 text-lg font-semibold"
                  : "text-gray-700 hover:text-orange-500"
              }
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/services"
              className={({ isActive }) =>
                isActive
                 ? "text-orange-700 text-lg font-semibold"
                  : "text-gray-700 hover:text-orange-500"
              }
            >
              Services
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "text-orange-700 text-lg font-semibold"
                  : "text-gray-700 hover:text-orange-500"
              }
            >
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>

    
    </header>
  );
};

export default Header;
