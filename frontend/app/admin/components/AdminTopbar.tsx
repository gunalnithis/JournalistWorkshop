"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminTopbar() {
  const [adminEmail, setAdminEmail] = useState<string>("Admin");
  const router = useRouter();

  // Load admin email from localStorage
  useEffect(() => {
    const email = localStorage.getItem("adminEmail");
    if (email) {
      setAdminEmail(email);
    } else {
      setAdminEmail("Admin");
    }
  }, []);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");
    localStorage.removeItem("adminRole");
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 h-16 shadow-sm">
      <div className="px-6 py-4 flex items-center justify-between">
        {/* Logo / Title */}
        <div className="flex items-center">
          <h1 className="text-xl font-bold text-gray-800">Admin Dashboard</h1>
        </div>

        {/* Admin Info */}
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">
            <span className="font-medium">Welcome,</span>{" "}
            <span className="text-blue-600">{adminEmail}</span>
          </div>

          {/* Avatar Circle */}
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
            {adminEmail.charAt(0).toUpperCase()}
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="ml-2 px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded transition-colors duration-200"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}