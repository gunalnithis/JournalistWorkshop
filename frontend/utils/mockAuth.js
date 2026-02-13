/**
 * Mock Auth Service
 * For development/demo purposes only.
 * In production, use a real backend authentication API.
 */

// In-memory mock database
const MOCK_USERS = {
  "demo@example.com": {
    id: 1,
    name: "Demo User",
    email: "demo@example.com",
    phone: "+1-555-0000",
    workplace: "Demo News Agency",
    password: "demo123", // Only for demo! Never store passwords in frontend.
    registeredWorkshops: [1, 3],
  },
  "john@example.com": {
    id: 2,
    name: "John Doe",
    email: "john@example.com",
    phone: "+1-555-1234",
    workplace: "New York Times",
    password: "password123",
    registeredWorkshops: [2],
  },
};

/**
 * Mock login function
 * @param {string} email
 * @param {string} password
 * @returns {Promise<Object>}
 */
export const mockLogin = async (email, password) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const user = MOCK_USERS[email];

  if (!user) throw new Error("User not found");
  if (user.password !== password) throw new Error("Invalid password");

  return {
    success: true,
    userId: user.id.toString(),
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      workplace: user.workplace,
      registeredWorkshops: user.registeredWorkshops,
    },
  };
};

/**
 * Mock logout function
 */
export const mockLogout = async () => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { success: true, message: "Logged out" };
};

/**
 * Mock fetch user profile
 */
export const mockFetchUserProfile = async () => {
  const userEmail = localStorage.getItem("userEmail");
  if (!userEmail || !MOCK_USERS[userEmail]) return null;

  await new Promise((resolve) => setTimeout(resolve, 300));

  const user = MOCK_USERS[userEmail];
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    workplace: user.workplace,
    registeredWorkshops: user.registeredWorkshops,
  };
};

/**
 * Mock register user function
 * @param {Object} userData - {name, email, phone, nic, password, workplace}
 */
export const mockRegisterUser = async (userData) => {
  const { name, email, phone, password, nic, workplace } = userData;

  await new Promise((resolve) => setTimeout(resolve, 800));

  if (MOCK_USERS[email]) {
    throw new Error("Email already registered. Please login or use a different email.");
  }

  if (!name || !email || !phone || !password || !nic) {
    throw new Error("All fields are required");
  }

  const newUser = {
    id: Object.keys(MOCK_USERS).length + 1,
    name,
    email,
    phone,
    nic,
    workplace: workplace || "",
    password, // In production, hash this!
    registeredWorkshops: [],
    createdAt: new Date().toISOString(),
  };

  MOCK_USERS[email] = newUser;

  return {
    success: true,
    message: "Account created successfully. You can now login.",
    userId: newUser.id.toString(),
  };
};