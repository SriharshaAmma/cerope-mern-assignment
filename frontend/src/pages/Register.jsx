// src/pages/Register.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import AuthLayout from "../components/AuthLayout";

export default function Register() {
  const navigate = useNavigate();
  const [data, setData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post("/auth/register", data);
      navigate("/login");
    } catch {
      setError("Registration failed. Try again.");
    }
  };

  return (
<AuthLayout title="Set up Your Cerope Account" image="/login-image.jpg">
      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          type="text"
          placeholder="Full Name"
          className="input-field"
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email Address"
          className="input-field"
          onChange={handleChange}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="input-field"
          onChange={handleChange}
          required
        />

        <div className="flex items-start space-x-2 text-sm text-gray-600">
          <input type="checkbox" className="w-4 h-4 mt-1" required />
          <p>
            I agree to Cerope’s <span className="font-medium">Terms of Service</span> &
            <span className="font-medium"> Privacy Policy</span>.
          </p>
        </div>

        <button className="btn-primary w-full mt-2">Sign Up</button>

        <p className="text-sm text-center mt-4">
          Already a member?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
