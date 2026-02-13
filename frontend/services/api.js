/**
 * API Service Layer
 * Handles all backend API calls for the Journalism Workshop Booking system
 * Base URL: http://localhost:5000/api (configure based on your backend)
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

/**
 * Helper function to safely parse JSON response
 * Checks if response is actually JSON before parsing
 */
const safeJsonParse = async (response) => {
  const contentType = response.headers.get("content-type");
  
  // Check if response is JSON
  if (!contentType || !contentType.includes("application/json")) {
    // Clone response to read text without consuming original
    const clonedResponse = response.clone();
    const text = await clonedResponse.text();
    // If it's HTML (error page), throw a more helpful error
    if (text.trim().startsWith("<!DOCTYPE") || text.trim().startsWith("<html")) {
      throw new Error(`Server returned HTML instead of JSON. Status: ${response.status}. The backend might be down or the endpoint doesn't exist.`);
    }
    throw new Error(`Expected JSON but got ${contentType}. Response: ${text.substring(0, 100)}`);
  }
  
  return response.json();
};

/**
 * Helper function to safely parse error response
 * Tries to parse JSON error, falls back to status text
 * Note: This consumes the response body, so don't try to read it again
 */
const parseErrorResponse = async (response) => {
  try {
    const contentType = response.headers.get("content-type");
    
    // Check if body has already been consumed
    if (response.bodyUsed) {
      return response.statusText || `Request failed with status ${response.status}`;
    }

    if (contentType && contentType.includes("application/json")) {
      const errorData = await response.json();
      return errorData.message || errorData.error || `Request failed with status ${response.status}`;
    } else {
      const text = await response.text();
      // If it's HTML, don't show the whole page
      if (text.trim().startsWith("<!DOCTYPE") || text.trim().startsWith("<html")) {
        return `Server error (${response.status}).`;
      }
      return text.substring(0, 100) || response.statusText || `Request failed with status ${response.status}`;
    }
  } catch (error) {
    return response.statusText || `Request failed with status ${response.status}`;
  }
};

/**
 * Fetch all workshops from backend
 * GET /api/workshops
 * Falls back to mock data when backend is unavailable
 */
export const fetchWorkshops = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/workshops`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch workshops: ${response.statusText}`);
    }
    
    return await safeJsonParse(response);
  } catch (error) {
    console.error("Error fetching workshops from API:", error);
    
    // Fallback: Return mock workshops data for demo
    console.log("Using mock workshops data (no backend available)");
    return [
      {
        id: 1,
        title: "Advanced Journalism Techniques",
        description: "Learn cutting-edge journalism techniques and best practices for modern newsrooms.",
        date: "2024-02-15",
        time: "10:00 AM",
        location: "Main Conference Hall",
        instructor: "Sarah Johnson",
        maxParticipants: 50,
        registeredCount: 32,
        isActive: true,
        category: "Reporting",
      },
      {
        id: 2,
        title: "Digital Media Storytelling",
        description: "Master the art of telling compelling stories using digital platforms and multimedia.",
        date: "2024-02-20",
        time: "2:00 PM",
        location: "Digital Lab",
        instructor: "Michael Chen",
        maxParticipants: 40,
        registeredCount: 28,
        isActive: true,
        category: "Digital Media",
      },
      {
        id: 3,
        title: "Investigative Reporting",
        description: "Deep dive into investigative journalism methodologies and ethical considerations.",
        date: "2024-02-25",
        time: "11:00 AM",
        location: "Research Center",
        instructor: "Emma Wilson",
        maxParticipants: 35,
        registeredCount: 25,
        isActive: true,
        category: "Reporting",
      },
      {
        id: 4,
        title: "Photography for Journalists",
        description: "Essential photography skills for news coverage and visual storytelling.",
        date: "2024-03-05",
        time: "3:00 PM",
        location: "Photography Studio",
        instructor: "David Brown",
        maxParticipants: 30,
        registeredCount: 20,
        isActive: true,
        category: "Photography",
      },
      {
        id: 5,
        title: "Audio Documentary Production",
        description: "Create professional audio documentaries and podcasts for news organizations.",
        date: "2024-03-10",
        time: "1:00 PM",
        location: "Audio Studio",
        instructor: "Lisa Anderson",
        maxParticipants: 25,
        registeredCount: 15,
        isActive: true,
        category: "Audio",
      },
    ];
  }
};

/**
 * Fetch only AVAILABLE workshops from backend
 * GET /api/workshops?isActive=true
 * Returns only workshops that are currently active/available for registration
 * Falls back to mock data when backend is unavailable
 */
export const fetchAvailableWorkshops = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/workshops?isActive=true`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch available workshops: ${response.statusText}`);
    }
    
    const data = await safeJsonParse(response);
    // Handle both array and object responses
    return Array.isArray(data) ? data : data.workshops || [];
  } catch (error) {
    console.error("Error fetching available workshops from API:", error);
    
    // Fallback: Return mock workshops data for demo
    console.log("Using mock workshops data (no backend available)");
    return [
      {
        id: 1,
        title: "Advanced Journalism Techniques",
        description: "Learn cutting-edge journalism techniques and best practices for modern newsrooms.",
        date: "2024-02-15",
        time: "10:00 AM",
        location: "Main Conference Hall",
        instructor: "Sarah Johnson",
        maxParticipants: 50,
        registeredCount: 32,
        isActive: true,
        category: "Reporting",
      },
      {
        id: 2,
        title: "Digital Media Storytelling",
        description: "Master the art of telling compelling stories using digital platforms and multimedia.",
        date: "2024-02-20",
        time: "2:00 PM",
        location: "Digital Lab",
        instructor: "Michael Chen",
        maxParticipants: 40,
        registeredCount: 28,
        isActive: true,
        category: "Digital Media",
      },
      {
        id: 3,
        title: "Investigative Reporting",
        description: "Deep dive into investigative journalism methodologies and ethical considerations.",
        date: "2024-02-25",
        time: "11:00 AM",
        location: "Research Center",
        instructor: "Emma Wilson",
        maxParticipants: 35,
        registeredCount: 25,
        isActive: true,
        category: "Reporting",
      },
      {
        id: 4,
        title: "Photography for Journalists",
        description: "Essential photography skills for news coverage and visual storytelling.",
        date: "2024-03-05",
        time: "3:00 PM",
        location: "Photography Studio",
        instructor: "David Brown",
        maxParticipants: 30,
        registeredCount: 20,
        isActive: true,
        category: "Photography",
      },
      {
        id: 5,
        title: "Audio Documentary Production",
        description: "Create professional audio documentaries and podcasts for news organizations.",
        date: "2024-03-10",
        time: "1:00 PM",
        location: "Audio Studio",
        instructor: "Lisa Anderson",
        maxParticipants: 25,
        registeredCount: 15,
        isActive: true,
        category: "Audio",
      },
    ];
  }
};

/**
 * Fetch workshop registration statistics
 * GET /api/workshops/:id/stats
 * @param {string} workshopId
 */
export const fetchWorkshopStats = async (workshopId) => {
  // Handle mock "Workshop Withdrawal" card
  if (workshopId === "withdrawal-card") {
    return { totalRegistrations: 42, maleCount: 20, femaleCount: 22, unknownCount: 0 };
  }

  try {
    const response = await fetch(`${API_BASE_URL}/workshops/${workshopId}/stats`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      // Return null or 0s on error rather than throwing to avoid breaking UI
      console.warn(`Failed to fetch stats for workshop ${workshopId}`);
      return { totalRegistrations: 0, maleCount: 0, femaleCount: 0, unknownCount: 0 };
    }

    return await safeJsonParse(response);
  } catch (error) {
    console.error("Error fetching workshop stats:", error);
    return { totalRegistrations: 0, maleCount: 0, femaleCount: 0, unknownCount: 0 };
  }
};

/**
 * Register a user for a workshop
 * POST /api/workshops/register
 * @param {Object} userData - { name, email, phone, workshopId, workPlace, workshopTitle }
 */
export const registerWorkshop = async (userData) => {
  // Handle mock "Workshop Withdrawal" card
  if (userData.workshopId === "withdrawal-card") {
    console.log("Mock registration for Workshop Withdrawal card");
    return { success: true, message: "Successfully registered for workshop (Mock)" };
  }

  try {
    const response = await fetch(`${API_BASE_URL}/workshops/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    // Store status and statusText before consuming response body
    const status = response.status;
    const statusText = response.statusText;

    // Check if response is ok before parsing
    if (!response.ok) {
      // Parse error response (this consumes the body)
      try {
        const errorMessage = await parseErrorResponse(response);
        throw new Error(errorMessage || "Failed to register for workshop");
      } catch (parseError) {
        // If parseErrorResponse itself fails, use stored status info
        throw new Error(`Failed to register for workshop: ${status} ${statusText || "Unknown error"}`);
      }
    }

    // Parse successful response (only reached if response.ok is true)
    return await safeJsonParse(response);
  } catch (error) {
    console.error("Error registering for workshop:", error);
    
    // Re-throw with better error message if it's a network error
    if (error.message && (error.message.includes("Failed to fetch") || error.message.includes("NetworkError") || error.message.includes("Network request failed"))) {
      throw new Error("Unable to connect to server. Please check if the backend is running.");
    }
    
    // If error is already an Error object with message, re-throw it
    if (error instanceof Error) {
      throw error;
    }
    
    // Otherwise, wrap in Error
    throw new Error(error.message || "Failed to register for workshop");
  }
};

/**
 * Cancel a workshop registration
 * POST /api/workshops/cancel
 * @param {Object} userData - { email, workshopId }
 */
export const cancelWorkshop = async (userData) => {
  // Handle mock "Workshop Withdrawal" card
  if (userData.workshopId === "withdrawal-card") {
    console.log("Mock cancellation for Workshop Withdrawal card");
    return { success: true, message: "Registration cancelled successfully (Mock)" };
  }

  try {
    const response = await fetch(`${API_BASE_URL}/workshops/cancel`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    // Store status and statusText before consuming response body
    const status = response.status;
    const statusText = response.statusText;

    if (!response.ok) {
      try {
        const errorMessage = await parseErrorResponse(response);
        throw new Error(errorMessage || "Failed to cancel registration");
      } catch (parseError) {
        // If the error we just threw is an Error object, rethrow it
        if (parseError instanceof Error && parseError.message !== "Failed to cancel registration") {
             throw parseError; // Rethrow the specific error message from parseErrorResponse
        }
        // Fallback if parsing failed completely
         throw new Error(`Failed to cancel registration: ${status} ${statusText || "Unknown error"}`);
      }
    }

    return await safeJsonParse(response);
  } catch (error) {
    console.error("Error canceling workshop:", error);
    
    // Re-throw with better error message if it's a network error
    if (error.message && (error.message.includes("Failed to fetch") || error.message.includes("NetworkError"))) {
      throw new Error("Unable to connect to server. Please check if the backend is running.");
    }
    
    if (error instanceof Error) {
      throw error;
    }
    
    throw new Error(error.message || "Failed to cancel registration");
  }
};

/**
 * Get user registrations (optional - for checking if user is registered)
 * GET /api/registrations/:email
 */
export const getUserRegistrations = async (email) => {
  try {
    const response = await fetch(`${API_BASE_URL}/registrations/${email}`);
    if (!response.ok) {
      throw new Error("Failed to fetch user registrations");
    }
    return await safeJsonParse(response);
  } catch (error) {
    console.error("Error fetching user registrations:", error);
    throw error;
  }
};

/**
 * Verify email with OTP
 * POST /api/auth/verify-email
 * @param {string} email
 * @param {string} code
 */
export const verifyEmail = async (email, code) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/verify-email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, code }),
    });

    if (!response.ok) {
      const errorMessage = await parseErrorResponse(response);
      throw new Error(errorMessage || "Verification failed");
    }

    return await safeJsonParse(response);
  } catch (error) {
    console.error("Error verifying email:", error);
    throw error;
  }
};

/**
 * Resend OTP for email verification
 * POST /api/auth/resend-otp
 * @param {string} email
 */
export const resendOTP = async (email) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/resend-otp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      const errorMessage = await parseErrorResponse(response);
      throw new Error(errorMessage || "Failed to resend OTP");
    }

    return await safeJsonParse(response);
  } catch (error) {
    console.error("Error resending OTP:", error);
    throw error;
  }
};

/**
 * Fetch user profile information
 * GET /api/user/profile?email=...
 * Returns: { id, name, email, phone, workplace, registeredWorkshops }
 * Falls back to mock auth for demo
 */
export const fetchUserProfile = async () => {
  try {
    // Get email from localStorage
    const email = typeof window !== "undefined" ? localStorage.getItem("userEmail") : null;
    
    if (!email) {
      // No email in localStorage, return null (user not logged in)
      return null;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/user/profile?email=${encodeURIComponent(email)}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        if (response.status === 401 || response.status === 404) {
          return null;
        }
        console.warn(`Profile fetch returned status ${response.status}`);
        return null;
      }

      return await safeJsonParse(response);
    } catch (fetchError) {
      console.error("Network error fetching user profile:", fetchError);
      // Fallback to mock profile if backend is completely down
      const { mockFetchUserProfile } = await import("../utils/mockAuth.js");
      return await mockFetchUserProfile();
    }
  } catch (error) {
    console.error("Unexpected error in fetchUserProfile:", error);
    return null;
  }
};

/**
 * Login user
 * POST /api/auth/login
 * @param {string} email
 * @param {string} password
 * Returns: { success, userId, user }
 * Falls back to mock auth for demo
 */
export const loginUser = async (email, password) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    // Store status and statusText before consuming response body
    const status = response.status;
    const statusText = response.statusText;

    if (!response.ok) {
      // Handle unverified account specifically
      if (response.status === 403) {
        const errorData = await response.json();
        if (errorData.isNotVerified) {
          const error = new Error(errorData.message || "Email not verified");
          error.isNotVerified = true;
          error.email = errorData.email;
          throw error;
        }
      }

      const errorMessage = await parseErrorResponse(response);
      throw new Error(errorMessage || `Login failed (${response.status})`);
    }

    return await safeJsonParse(response);
  } catch (error) {
    console.error("Error logging in:", error);
    
    // If it's the unverified error, rethrow it immediately (don't try mock auth)
    if (error.isNotVerified) {
      throw error;
    }

    // Re-throw with better error message if it's a network error
    if (error.message && (error.message.includes("Failed to fetch") || error.message.includes("NetworkError") || error.message.includes("Network request failed"))) {
      // Fallback to mock auth for demo
      try {
        const { mockLogin } = await import("../utils/mockAuth.js");
        const result = await mockLogin(email, password);
        console.log("Using mock login (no backend)");
        return result;
      } catch (mockError) {
        console.error("Mock login fallback failed:", mockError);
        throw new Error("Unable to connect to server. Please check if the backend is running.");
      }
    }
    
    // Fallback: Use mock auth for demo (for other errors)
    try {
      const { mockLogin } = await import("../utils/mockAuth.js");
      const result = await mockLogin(email, password);
      console.log("Using mock login (no backend)");
      return result;
    } catch (mockError) {
      console.error("Mock login fallback failed:", mockError);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error(error.message || "Login failed");
    }
  }
};

/**
 * Logout user
 * POST /api/user/logout
 */
export const logoutUser = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/user/logout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("Failed to logout");
    }

    return await safeJsonParse(response);
  } catch (error) {
    console.error("Error logging out:", error);
    
    // Fallback: Clear localStorage for demo
    try {
      const { mockLogout } = await import("../utils/mockAuth.js");
      await mockLogout();
      localStorage.removeItem("userEmail");
      localStorage.removeItem("userId");
      localStorage.removeItem("userName");
      console.log("Using mock logout (no backend)");
      return { success: true, message: "Logged out" };
    } catch (mockError) {
      console.error("Mock logout fallback failed:", mockError);
      throw error;
    }
  }
};

/**
 * Fetch all trainers for public display
 * GET /api/workshops/trainers
 */
export const fetchTrainers = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/workshops/trainers`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      console.warn(`Trainers API returned ${response.status}, using fallback data`);
      // Don't throw - fall through to return fallback
      return getFallbackTrainers();
    }

    const data = await safeJsonParse(response);
    
    // If database is empty, use fallback
    if (!data || data.length === 0) {
      console.warn("No trainers in database, using fallback data");
      return getFallbackTrainers();
    }
    
    return data;
  } catch (error) {
    console.error("Error fetching trainers:", error);
    return getFallbackTrainers();
  }
};

// Helper function for fallback data
function getFallbackTrainers() {
  return [
    {
      name: "Dr. Alistair Vance",
      role: "Investigative Lead",
      bio: "Pulitzer Prize-winning journalist with over 20 years of experience uncovering high-profile corruption.",
      specialty: "Investigative Reporting",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      name: "Elena Rodriguez",
      role: "Multimedia Visionary",
      bio: "Pioneer in mobile journalism. Elena has trained newsrooms across five continents on how to produce cinematic news using entry-level equipment.",
      specialty: "Digital Media",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      name: "Marcus Thorne",
      role: "Ethics & Policy Expert",
      bio: "Former chief editor with a deep focus on the intersection of media law and digital ethics. Guardian of truth in the age of misinformation.",
      specialty: "Media Ethics",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      name: "Sarah Jenkins",
      role: "Visual Storyteller",
      bio: "Award-winning photojournalist known for capturing the human element in conflict zones. Expert in visual narrative and composition.",
      specialty: "Photojournalism",
      image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=400&h=400"
    }
  ];
}

