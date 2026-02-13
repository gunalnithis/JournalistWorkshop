"use client";
import { useState, useEffect } from "react";
import { registerWorkshop } from "../../services/api.js";

export default function RegisterModal({
  workshop,
  userProfile = null,
  onClose,
  onRegistrationSuccess,
  onError,
}) {
  // Handle both id and _id formats for workshop ID
  const getWorkshopId = () => {
    return workshop.id?.toString() || workshop._id?.toString() || workshop._id;
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    workPlace: "",
    workshopId: getWorkshopId(),
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  /**
   * Pre-populate form with user profile data
   */
  useEffect(() => {
    if (userProfile) {
      setFormData((prev) => ({
        ...prev,
        name: userProfile.name || "",
        email: userProfile.email || "",
        phone: userProfile.phone || "",
        workPlace: userProfile.workplace || "",
      }));
    }
  }, [userProfile]);

  /**
   * Form field change handler
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  /**
   * Validate form data
   * Returns object with validation errors (empty if valid)
   */
  const validateForm = () => {
    const newErrors = {};

    // Validate name
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    // Validate phone
    const phoneRegex = /^[0-9\-\+\(\)\s]{10,}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    // Validate workplace
    if (!formData.workPlace.trim()) {
      newErrors.workPlace = "Workplace is required";
    }

    return newErrors;
  };

  /**
   * Handle form submission
   * Validates form and calls API to register user
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      // Call backend API to register workshop
      await registerWorkshop({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        workPlace: formData.workPlace,
        workshopId: formData.workshopId,
        workshopTitle: workshop.title,
      });

      // Store user email in localStorage for future reference
      localStorage.setItem("userEmail", formData.email);

      // Success callback
      onRegistrationSuccess?.();
      onClose();
    } catch (error) {
      const errorMessage = error.message || "Failed to register for workshop";
      onError?.(errorMessage);
      console.error("Registration error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40 p-4">
      <div className="bg-white rounded-lg w-full max-w-md shadow-xl">
        {/* Header */}
        <div className="bg-green-600 text-white p-4 rounded-t-lg">
          <h2 className="text-xl font-bold">Register for {workshop.title}</h2>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Name Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-600 ${
                errors.name ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-600 ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Phone Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number *
            </label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-600 ${
                errors.phone ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
            )}
          </div>

          {/* Workplace Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Workplace / Organization *
            </label>
            <input
              type="text"
              name="workPlace"
              placeholder="Where do you work?"
              value={formData.workPlace}
              onChange={handleChange}
              className={`w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-600 ${
                errors.workPlace ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.workPlace && (
              <p className="text-red-500 text-sm mt-1">{errors.workPlace}</p>
            )}
          </div>

          {/* Workshop Display */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Selected Workshop
            </label>
            <div className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2">
              <span className="text-gray-800 font-medium">
                {workshop.title}
              </span>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold px-4 py-2 rounded-lg transition-colors duration-300"
            >
              {loading ? "Registering..." : "Register"}
            </button>

            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 bg-gray-400 hover:bg-gray-500 disabled:bg-gray-300 text-white font-semibold px-4 py-2 rounded-lg transition-colors duration-300"
            >
              Cancel
            </button>
          </div>

          {/* Required Fields Note */}
          <p className="text-xs text-gray-500 text-center">
            * All fields are required
          </p>
        </form>
      </div>
    </div>
  );
}
