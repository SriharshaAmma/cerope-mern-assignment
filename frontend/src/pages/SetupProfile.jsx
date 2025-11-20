// src/pages/SetupProfile.jsx
import React, { useState } from "react";
import axios from "../api/axiosClient";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

export default function SetupProfile() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    country: "",
    city: "",
    gender: "",
    phone: "",
    avatar: "",
  });

  const avatars = [
    "/images/avatar1.jpeg",
    "/images/avatar2.jpeg",
    "/images/avatar3.jpeg",
    "/images/avatar4.png",
    "/images/avatar5.jpeg",
    "/images/avatar6.jpeg",
  ];

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put("/user/setup", data);
    navigate("/profile");
  };
  
  return (
    <AuthLayout title="Set up your User account" image="/images/setup.jpg">
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* First & Last Name */}
        <div className="grid grid-cols-2 gap-4">
          <input
            name="firstName"
            placeholder="First Name"
            className="input-field"
            onChange={handleChange}
          />
          <input
            name="lastName"
            placeholder="Last Name"
            className="input-field"
            onChange={handleChange}
          />
        </div>

        {/* Avatar Picker */}
        <div>
          <label className="text-sm font-medium">Profile Picture</label>
          <select
            name="avatar"
            className="input-field"
            onChange={handleChange}
          >
            <option>Select Profile Picture</option>
            {avatars.map((av, i) => (
              <option key={i} value={av}>Avatar {i + 1}</option>
            ))}
          </select>
        </div>

        {/* Gender */}
        <div className="flex gap-4">
          {["Male", "Female", "Other"].map((g) => (
            <label key={g} className="flex items-center gap-2">
              <input
                type="radio"
                name="gender"
                value={g}
                onChange={handleChange}
              />
              {g}
            </label>
          ))}
        </div>

        {/* Date, Country, City */}
        <div className="grid grid-cols-2 gap-4">
          <input type="date" name="dob" className="input-field" onChange={handleChange} />
          <input name="country" placeholder="Country" className="input-field" onChange={handleChange} />
        </div>
        <input name="city" placeholder="City" className="input-field" onChange={handleChange} />

        <input name="phone" placeholder="Phone Number" className="input-field" onChange={handleChange} />

        {/* Submit Button */}
        <button className="btn-primary w-full">Continue</button>
      </form>
    </AuthLayout>
    
  );
}
