"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { loginUser } from "../../services/api";

interface LoginFormData {
  email: string;
  password: string;
}

interface LoginFormErrors {
  email?: string;
  password?: string;
}

export default function LoginPage() {
  const router = useRouter();

  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof LoginFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Form validation
  const validateForm = (): LoginFormErrors => {
    const newErrors: LoginFormErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  // Handle login submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const result = await loginUser(formData.email, formData.password);

      // Store user info in localStorage
      localStorage.setItem("userEmail", formData.email.trim().toLowerCase());
      localStorage.setItem("userId", result.userId.toString());
      localStorage.setItem("userName", result.user.name);

      setMessage("✅ Login successful! Redirecting...");

      setTimeout(() => {
        router.push("/");
        router.refresh(); // refresh page after login
      }, 1500);
    } catch (error: any) {
      if (error.isNotVerified) {
        setMessage("⚠️ Account not verified. Redirecting to verification...");
        const emailToVerify = error.email || formData.email;
        setTimeout(() => {
          router.push(`/verify?email=${encodeURIComponent(emailToVerify)}`);
        }, 1500);
        return;
      }
      
      const errorMessage = error instanceof Error ? error.message : "Login failed";
      setMessage(`❌ ${errorMessage}`);
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Demo login
  const handleDemoLogin = async () => {
    setFormData({ email: "demo@example.com", password: "demo123" });
    setLoading(true);
    setMessage("Logging in demo user...");

    try {
      const result = await loginUser("demo@example.com", "demo123");
      localStorage.setItem("userEmail", "demo@example.com");
      localStorage.setItem("userId", result.userId.toString());
      localStorage.setItem("userName", result.user.name);

      setMessage("✅ Demo login successful! Redirecting...");
      setTimeout(() => {
        router.push("/");
        router.refresh();
      }, 1500);
    } catch {
      setMessage("❌ Demo login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">📰</div>
          <h1 className="text-3xl font-bold text-gray-800">Journalism Workshops</h1>
          <p className="text-gray-600 mt-2">Sign in to your account</p>
        </div>

        {/* Message */}
        {message && (
          <div
            className={`mb-6 p-4 rounded-lg text-center font-medium ${
              message.includes("✅") ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
            }`}
          >
            {message}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              aria-invalid={!!errors.email}
              className={`w-full px-4 py-2 rounded-lg border-2 focus:outline-none transition-colors ${
                errors.email ? "border-red-500 focus:border-red-600" : "border-gray-300 focus:border-blue-600"
              }`}
            />
            {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              aria-invalid={!!errors.password}
              className={`w-full px-4 py-2 rounded-lg border-2 focus:outline-none transition-colors ${
                errors.password ? "border-red-500 focus:border-red-600" : "border-gray-300 focus:border-blue-600"
              }`}
            />
            {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password}</p>}
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-2 rounded-lg transition-colors duration-300 mt-6"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Demo Button */}
        <button
          onClick={handleDemoLogin}
          type="button"
          className="w-full mt-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 rounded-lg transition-colors duration-300"
        >
          Use Demo Credentials
        </button>

        {/* Divider */}
        <div className="my-6 flex items-center">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-3 text-gray-500 text-sm">OR</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        {/* Create Account Section */}
        <div className="text-center mb-6">
          <p className="text-gray-700 font-medium mb-3">Dont have an account?</p>
          <Link
            href="/signup"
            className="w-full block bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition-colors duration-300"
          >
            Create Account
          </Link>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-gray-700">
          <p className="font-semibold mb-2">Demo Credentials:</p>
          <p className="text-xs">
            Email: <code className="bg-white px-2 py-1 rounded">demo@example.com</code>
          </p>
          <p className="text-xs">
            Password: <code className="bg-white px-2 py-1 rounded">demo123</code>
          </p>
        </div>

        {/* Back Button */}
        <button
          onClick={() => router.push("/")}
          className="w-full mt-6 text-blue-600 hover:text-blue-700 font-semibold py-2"
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
}