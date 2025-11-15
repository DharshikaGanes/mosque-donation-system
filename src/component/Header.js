import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Header() {
  const handleLogout = async () => {
    await signOut(auth);
    window.location.href = "/"; // redirect to login
  };

  return (
    <nav className="w-full bg-indigo-700 text-white flex items-center justify-between px-6 py-4 shadow-md sticky top-0 z-50">
      {/* Brand */}
      <div className="text-lg md:text-xl font-semibold tracking-wide flex items-center gap-2">
        🕌 <span className="font-bold">Mosque</span>
        <span className="text-indigo-200">Donation</span>
        <span className="hidden sm:inline text-sm text-indigo-200">| Admin Dashboard</span>
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 shadow-sm"
      >
        🚪 Logout
      </button>
    </nav>
  );
}
