// src/pages/Profile.jsx
import React, { useEffect, useState } from "react";
import axios from "../api/axiosClient";
import ProtectedRoute from "../components/ProtectedRoute";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios.get("/user/me").then((res) => setUser(res.data));
  }, []);

  if (!user) return <p className="text-center mt-10">Loading...</p>;

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="min-h-screen bg-gray-100 flex justify-center py-10">
        <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg p-8">

          {/* Header */}
          <div className="flex justify-between items-center border-b pb-4 mb-6">
            <h2 className="text-3xl font-bold">My Profile</h2>
            <button
              onClick={() => navigate("/setup")}
              className="bg-black text-white px-5 py-2 rounded-lg"
            >
              Edit Profile
            </button>
          </div>

          {/* User Details */}
          <div className="flex gap-10">
            {/* Avatar */}
            <img
              src={user.avatar || "/images/avatar1.jpeg"}
              alt="Avatar"
              className="w-32 h-32 rounded-full shadow-md border"
            />

            {/* Info Section */}
            <div className="space-y-3">
              <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone || "Not set"}</p>
              <p><strong>Gender:</strong> {user.gender || "Not set"}</p>
              <p><strong>Country:</strong> {user.country || "Not set"}</p>
              <p><strong>City:</strong> {user.city || "Not set"}</p>
              <p><strong>Date of Birth:</strong> {user.dob || "Not set"}</p>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
