"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { adminLogin } from "../../../services/adminApi";

export default function AdminLoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await adminLogin(formData.email, formData.password);
      
      // Store admin credentials and role
      localStorage.setItem("adminToken", result.token || "admin-token");
      localStorage.setItem("adminEmail", result.admin.email);
      localStorage.setItem("adminRole", result.admin.role); // <-- NEW

      // Role-based redirect (separate "side" after login)
      if (result.admin.role === "superadmin") {
        router.push("/admin");
      } else {
        router.push("/admin/workshops");
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Login failed. Please check your credentials.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🔐</div>
          <h1 className="text-3xl font-bold text-gray-800">Admin Login</h1>
          <p className="text-gray-600 mt-2">Access the admin dashboard</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-100 text-red-800 rounded-lg text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="admin@example.com"
              required
              className="w-full px-4 py-2 rounded-lg border-2 border-gray-300 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              placeholder="Enter password"
              required
              className="w-full px-4 py-2 rounded-lg border-2 border-gray-300 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition-colors duration-300"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-gray-700">
          <p className="font-semibold mb-2">Demo Credentials:</p>
          <div className="space-y-2">
            <div>
              <p className="font-semibold">Super Admin</p>
              <p>
                Email:{" "}
                <code className="bg-white px-2 py-1 rounded">
                  admin@example.com
                </code>
              </p>
              <p>
                Password:{" "}
                <code className="bg-white px-2 py-1 rounded">admin123</code>
              </p>
            </div>

            <div>
              <p className="font-semibold">Coordinator 1</p>
              <p>
                Email:{" "}
                <code className="bg-white px-2 py-1 rounded">
                  coordinator1@example.com
                </code>
              </p>
              <p>
                Password:{" "}
                <code className="bg-white px-2 py-1 rounded">
                  coordinator123
                </code>
              </p>
            </div>

            <div>
              <p className="font-semibold">Coordinator 2</p>
              <p>
                Email:{" "}
                <code className="bg-white px-2 py-1 rounded">
                  coordinator2@example.com
                </code>
              </p>
              <p>
                Password:{" "}
                <code className="bg-white px-2 py-1 rounded">
                  coordinator123
                </code>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
