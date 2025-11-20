import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm py-3 px-8 flex items-center justify-between rounded-b-2xl">

      {/* Left Logo */}
      <div className="flex itemsa-center space-x-2">
        <img src="/images/logo.jpeg" alt="Cerope Logo" className="w-8 h-8" />
        <span className="text-xl font-semibold tracking-wide">Cerope</span>
      </div>

      {/* Center Menu */}
      <div className="flex space-x-6 text-gray-700 font-medium">
        <Link to="/" className="hover:text-black">Home</Link>
        <Link to="/vibe" className="hover:text-black">Know My Vibe</Link>
        <Link to="/wardrobe" className="hover:text-black">My Wardrobe</Link>
        <Link to="/aipal" className="hover:text-black">Ask AI Pal</Link>
        <Link to="/plan" className="hover:text-black">Plan Outfit</Link>
      </div>

      {/* Right Side Buttons */}
      <div className="flex items-center space-x-4">

        {/* Explore More Button */}
        <button className="px-4 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md">
          Explore More ✨
        </button>

        {/* Profile Avatar */}
        <Link to="/profile">
          <img src="/images/avatar1.png" className="w-10 h-10 rounded-full border cursor-pointer" alt="User Avatar" />
        </Link>
      </div>

    </nav>
  );
}
