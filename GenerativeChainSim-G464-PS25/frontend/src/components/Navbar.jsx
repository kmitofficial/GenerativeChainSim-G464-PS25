// src/components/Navbar.js
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) return null; // hide navbar on login/signup pages

  const roleColors = {
    operations: "bg-blue-600",
    finance: "bg-yellow-600",
    sustainability: "bg-green-600",
    executive: "bg-purple-700",
    analyst: "bg-pink-600",
  };

  return (
    <nav
      className={`${roleColors[user.role] || "bg-gray-700"} text-white p-3 flex justify-between items-center shadow-lg`}
    >
      <div
        className="text-xl font-bold cursor-pointer"
        onClick={() => navigate(`/${user.role === "operations" ? "ops" : user.role}`)}
      >
        ⚙️ Sim-to-Dec Platform
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm font-medium">
          {user.name} <span className="opacity-80">({user.role})</span>
        </span>
        <button
          onClick={handleLogout}
          className="bg-white text-gray-800 px-3 py-1 rounded hover:bg-gray-200 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
