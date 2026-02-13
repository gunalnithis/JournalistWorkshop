const express = require("express");
const router = express.Router();
const User = require("../models/User");

// GET /api/user/profile - Get user profile
// Note: For demo, we'll use email from query params or headers
// In production, use JWT token authentication
router.get("/profile", async (req, res) => {
  try {
    // For demo: get email from query param or header
    // In production, extract from JWT token
    const email = req.query.email || req.headers["x-user-email"];

    if (!email) {
      return res.status(401).json({ message: "Email required" });
    }

    const user = await User.findOne({ email })
      .populate("registeredWorkshops", "title date time location")
      .select("-password"); // Exclude password from response

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Format response to match frontend expectations
    // Convert ObjectId to string and map registeredWorkshops to string IDs
    res.status(200).json({
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      phone: user.phone,
      nic: user.nic,
      workplace: user.workplace || "",
      registeredWorkshops: (user.registeredWorkshops || []).map(workshop => {
        if (typeof workshop === 'object' && workshop._id) {
          return {
            id: workshop._id.toString(),
            title: workshop.title,
            date: workshop.date,
            time: workshop.time,
            location: workshop.location
          };
        }
        return { id: workshop.toString(), title: "Workshop #" + workshop.toString() };
      }),
      createdAt: user.createdAt,
    });
  } catch (error) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// POST /api/user/logout - Logout user (for demo, just returns success)
router.post("/logout", async (req, res) => {
  try {
    res.status(200).json({ success: true, message: "Logged out successfully" });
  } catch (error) {
    console.error("Error logging out:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
