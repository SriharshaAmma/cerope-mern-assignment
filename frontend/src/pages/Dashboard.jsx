import React from "react";
import ProtectedRoute from "../components/ProtectedRoute";
import DashboardLayout from "../components/DashboardLayout";

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <h2 className="text-3xl font-bold mb-4">Welcome to your Dashboard</h2>
        <p className="text-gray-600">Here you can access your wardrobe, style preferences, and AI assistant.</p>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
