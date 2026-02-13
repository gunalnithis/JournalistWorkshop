"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

/**
 * Signup/Registration Page
 * Users can create new accounts with: name, email, phone, NIC, password
 * Uses mock authentication for demo
 */
export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    nic: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Validate name
    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Validate phone
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (formData.phone.trim().length < 10) {
      newErrors.phone = "Please enter a valid phone number";
    }

    // Validate NIC
    if (!formData.nic.trim()) {
      newErrors.nic = "NIC/ID number is required";
    } else if (formData.nic.trim().length < 5) {
      newErrors.nic = "Please enter a valid NIC/ID number";
    }

    // Validate password
    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password = "Password must contain at least one uppercase letter";
    } else if (!/[0-9]/.test(formData.password)) {
      newErrors.password = "Password must contain at least one number";
    }

    // Validate confirm password
    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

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
      // Register user with Express.js backend API
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          nic: formData.nic.trim(),
          password: formData.password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Registration failed");
      }

      // Show success message
      setMessage(
        "✅ Account created successfully! Redirecting to verification..."
      );

      // Redirect to verification page
      setTimeout(() => {
        const verifyUrl = `/verify?email=${encodeURIComponent(formData.email.trim())}${result.verificationCode ? `&code=${result.verificationCode}` : ""}`;
        router.push(verifyUrl);
      }, 1500);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Signup failed. Please try again.";
      setMessage(`❌ ${errorMessage}`);
      console.error("Signup error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">📰</div>
          <h1 className="text-3xl font-bold text-gray-800">
            Create Account
          </h1>
          <p className="text-gray-600 mt-2">
            Join our journalism workshop community
          </p>
        </div>

        {/* Message */}
        {message && (
          <div
            className={`mb-6 p-4 rounded-lg text-center font-medium ${
              message.includes("✅")
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {message}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={`w-full px-4 py-2 rounded-lg border-2 focus:outline-none transition-colors ${
                errors.name
                  ? "border-red-500 focus:border-red-600"
                  : "border-gray-300 focus:border-green-600"
              }`}
            />
            {errors.name && (
              <p className="text-red-600 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              className={`w-full px-4 py-2 rounded-lg border-2 focus:outline-none transition-colors ${
                errors.email
                  ? "border-red-500 focus:border-red-600"
                  : "border-gray-300 focus:border-green-600"
              }`}
            />
            {errors.email && (
              <p className="text-red-600 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Phone Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1-555-0000 or 0300-1234567"
              className={`w-full px-4 py-2 rounded-lg border-2 focus:outline-none transition-colors ${
                errors.phone
                  ? "border-red-500 focus:border-red-600"
                  : "border-gray-300 focus:border-green-600"
              }`}
            />
            {errors.phone && (
              <p className="text-red-600 text-sm mt-1">{errors.phone}</p>
            )}
          </div>

          {/* NIC Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              NIC / ID Number
            </label>
            <input
              type="text"
              name="nic"
              value={formData.nic}
              onChange={handleChange}
              placeholder="Your national ID or passport number"
              className={`w-full px-4 py-2 rounded-lg border-2 focus:outline-none transition-colors ${
                errors.nic
                  ? "border-red-500 focus:border-red-600"
                  : "border-gray-300 focus:border-green-600"
              }`}
            />
            {errors.nic && (
              <p className="text-red-600 text-sm mt-1">{errors.nic}</p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="At least 6 characters, 1 uppercase, 1 number"
              className={`w-full px-4 py-2 rounded-lg border-2 focus:outline-none transition-colors ${
                errors.password
                  ? "border-red-500 focus:border-red-600"
                  : "border-gray-300 focus:border-green-600"
              }`}
            />
            {errors.password && (
              <p className="text-red-600 text-sm mt-1">{errors.password}</p>
            )}
            <p className="text-xs text-gray-500 mt-1">
              💡 Must have: 6+ chars, 1 uppercase letter, 1 number
            </p>
          </div>

          {/* Confirm Password Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              className={`w-full px-4 py-2 rounded-lg border-2 focus:outline-none transition-colors ${
                errors.confirmPassword
                  ? "border-red-500 focus:border-red-600"
                  : "border-gray-300 focus:border-green-600"
              }`}
            />
            {errors.confirmPassword && (
              <p className="text-red-600 text-sm mt-1">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-2 rounded-lg transition-colors duration-300 mt-6"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-3 text-gray-500 text-sm">OR</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        {/* Login Link */}
        <div className="text-center">
          <p className="text-gray-700 font-medium mb-3">
            Already have an account?
          </p>
          <Link
            href="/login"
            className="w-full block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors duration-300 text-center"
          >
            Sign In
          </Link>
        </div>

        {/* Demo Info Box */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-sm text-gray-700 mt-6">
          <p className="font-semibold mb-2">Demo Account (Already Exists):</p>
          <p className="text-xs">
            Email: <code className="bg-white px-2 py-1 rounded">
              demo@example.com
            </code>
          </p>
          <p className="text-xs">
            Password: <code className="bg-white px-2 py-1 rounded">
              demo123
            </code>
          </p>
          <p className="text-xs text-green-700 mt-2">
            ✓ Or create a new account above
          </p>
        </div>

        {/* Back Button */}
        <button
          onClick={() => router.push("/")}
          className="w-full mt-4 text-green-600 hover:text-green-700 font-semibold py-2"
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
}
