import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  // ✅ role: "Citizen" / "Admin" → compare lowercase
  const isAdmin = user?.role?.toLowerCase() === "admin";

  const menuItems = [
    // 🔐 Dashboard sirf Admin
    ...(isAdmin ? [{ name: "Dashboard", path: "/dashboard" }] : []),

    { name: "AI Waste Detection", path: "/waste-detection" },
    { name: "Sanitization Monitor", path: "/sanitization" },
    { name: "Chatbot & Feedback", path: "/chatbot" },

    { name: "Complaint & Report", path: "/complaints" },

    // 🔐 Admin-only Analytics
    ...(isAdmin ? [{ name: "Admin & Analytics", path: "/admin" }] : []),

    { name: "About Us", path: "/about" },
  ];

  return (
    <div className="w-64 min-h-screen bg-white/80 backdrop-blur-md shadow-lg p-4 border-r border-green-100 relative">
      <div className="text-2xl font-extrabold bg-gradient-to-r from-green-600 via-emerald-500 to-green-400 bg-clip-text text-transparent text-center mb-8">
        WasteSys
      </div>

      <nav className="space-y-3">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 relative 
              ${
                isActive
                  ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg scale-105"
                  : "text-slate-700 hover:bg-gradient-to-r hover:from-green-100 hover:to-emerald-50 hover:text-green-700"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      {user ? (
        <div className="absolute bottom-6 left-4 text-xs text-gray-500">
          Role:{" "}
          <span className="text-green-600 font-semibold">
            {isAdmin ? "Admin" : "Citizen"}
          </span>
        </div>
      ) : (
        <div className="absolute bottom-6 left-4 text-xs text-gray-500">
          Please Login
        </div>
      )}
    </div>
  );
}
