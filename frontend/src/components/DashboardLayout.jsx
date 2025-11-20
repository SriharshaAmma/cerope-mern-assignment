// src/components/DashboardLayout.jsx
import React from "react";
import NavBar from "./NavBar";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar at the top */}
      <NavBar />

      {/* Content Area */}
      <div className="max-w-6xl mx-auto py-10 px-6">
        {children}
      </div>
    </div>
  );
}
