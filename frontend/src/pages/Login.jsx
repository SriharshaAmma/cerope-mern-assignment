import React, { useState } from "react";
import AuthLayout from "../components/AuthLayout";
import axiosClient from "../api/axiosClient";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosClient.post("/auth/login", { email, password });
      localStorage.setItem("cerope_token", res.data.token);
      localStorage.setItem("cerope_user", JSON.stringify(res.data.user));
      navigate("/profile");
    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <AuthLayout title="Welcome Back to Cerope" image="/login.jpg">
      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="email"
          placeholder="Email Address"
          className="input-field"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="input-field"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="btn-primary w-full mt-2">Sign In</button>

        <p className="text-sm text-center mt-3">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </p>
        <button
  onClick={() => (window.location.href = "http://localhost:5000/api/auth/google")}
  className="w-full bg-black text-white flex items-center justify-center gap-3 py-3 rounded-lg shadow hover:bg-gray-800 transition-all duration-300"
>
  <img
    src="/images/google-icon.png"
    alt="Google"
    className="w-5 h-5"
  />
  Sign in with Google
</button>


      </form>
    </AuthLayout>
  );
}
