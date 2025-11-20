import React from "react";
import { Link } from "react-router-dom";

export default function AuthLayout({ title, children, image }) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-[#f9f1f5] via-[#eae9f6] to-[#d7e6ff]">

      {/* Top Navbar */}
      <header className="flex justify-between items-center px-10 py-4 bg-white shadow-sm">
        <div className="flex items-center space-x-2">
          <img src="/images/logo.jpeg" alt="logo" className="w-10 h-10 object-contain" />
          <span className="text-xl font-bold">Cerope</span>
        </div>
        <Link
          to="/explore"
          className="px-4 py-2 rounded-full border shadow-md bg-white text-sm hover:shadow-lg transition"
        >
          Explore More ✨
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex flex-col md:flex-row flex-grow items-center justify-center px-6 py-12">

        {/* Left - Form Section */}
        <div className="relative bg-white/80 backdrop-blur-md p-10 rounded-xl shadow-lg max-w-md w-full">

          {/* Watermark behind form inputs */}
          <img
            src="/images/watremark-img.jpeg"
            alt="watermark"
            className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none select-none"
          />

          <div className="relative z-10">
            <h2 className="text-3xl font-semibold mb-2">{title}</h2>
            <p className="text-gray-500 text-sm mb-6">Your personalized fashion journey awaits.</p>
            {children}
          </div>
        </div>

        {/* Right Section - Illustration */}
        <div className="hidden md:block ml-10">
          <img
            src={image}
            alt="Auth Visual"
            className="w-[430px] h-[530px] rounded-2xl object-cover shadow-md"
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black text-white py-10 px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          {/* Logo + Text */}
          <div className="flex items-center space-x-3">
            <img src="/images/logo.jpeg" alt="logo" className="w-10 h-10 rounded-full object-cover" />
            <div>
              <h3 className="text-lg font-bold mb-1">Cerope</h3>
              <p className="text-gray-300 text-sm">
                Revolutionizing fashion with AI-powered styling solutions.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-2">Quick Links</h4>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>Home</li>
              <li>Contact Us</li>
              <li>About</li>
              <li>Features</li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-2">Products</h4>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>User Styling</li>
              <li>Price Comparison</li>
              <li>Creator Space</li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-semibold mb-2">Policies</h4>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>Privacy Policy</li>
              <li>Cookie Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 text-center text-gray-500 text-xs">
          ©2025 Cerope. All rights reserved.
        </div>
      </footer>

    </div>
  );
}
