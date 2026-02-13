"use client";
import { useEffect, useState } from "react";

/**
 * Notification Component
 * Displays success, error, and info messages with auto-dismiss
 *
 * Usage:
 * <Notification
 *   message="Registration successful!"
 *   type="success"
 *   duration={3000}
 * />
 */
export default function Notification({
  message,
  type = "info",
  duration = 3000,
  onClose,
}) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onClose?.();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  if (!isVisible) return null;

  const bgColor =
    {
      success: "bg-green-500",
      error: "bg-red-500",
      info: "bg-blue-500",
      warning: "bg-yellow-500",
    }[type] || "bg-blue-500";

  const icon =
    {
      success: "✅",
      error: "❌",
      info: "ℹ️",
      warning: "⚠️",
    }[type] || "ℹ️";

  return (
    <div
      className={`fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-slide-in z-50 max-w-md`}
    >
      <span className="text-xl">{icon}</span>
      <span className="font-medium">{message}</span>
      <button
        onClick={() => {
          setIsVisible(false);
          onClose?.();
        }}
        className="ml-auto text-white hover:text-gray-200 font-bold text-lg"
      >
        ✕
      </button>
    </div>
  );
}
