const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Workshop = require("../models/Workshop");
const Trainer = require("../models/Trainer");
const User = require("../models/User");

// Helper function to derive gender from NIC
const getGenderFromNIC = (nic) => {
  if (!nic) return "unknown";
  
  nic = nic.toString().trim().toUpperCase();
  let days = 0;

  // Old NIC format (9 digits + V/X)
  if (nic.length === 10) {
    days = parseInt(nic.substring(2, 5));
  } 
  // New NIC format (12 digits)
  else if (nic.length === 12) {
    days = parseInt(nic.substring(4, 7));
  }

  // In SL NIC: Days > 500 means Female
  if (days > 500) {
    return "Female";
  } else if (days > 0 && days < 367) {
    return "Male";
  }
  
  return "unknown";
};

// GET /api/workshops - Get all workshops
// Query params: ?isActive=true to filter active workshops
router.get("/", async (req, res) => {
  try {
    const { isActive } = req.query;
    let query = {};

    // Filter by isActive if provided
    if (isActive === "true") {
      query.isActive = true;
    }

    const workshops = await Workshop.find(query).sort({ date: 1 });

    // Transform MongoDB _id to id and map fields for frontend compatibility
    const transformedWorkshops = workshops.map(workshop => {
      const workshopObj = workshop.toObject();
      return {
        ...workshopObj,
        id: workshopObj._id.toString(),
        trainer: workshopObj.instructor || workshopObj.trainer, // Map instructor to trainer
        image: workshopObj.image || `https://via.placeholder.com/400x200?text=${encodeURIComponent(workshopObj.title)}`, // Add default image
        _id: undefined, // Remove _id from response
      };
    });

    res.status(200).json(transformedWorkshops);
  } catch (error) {
    console.error("Error fetching workshops:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// POST /api/workshops/register - Register user for a workshop
// IMPORTANT: This route must come BEFORE /:id to avoid route conflicts
router.post("/register", async (req, res) => {
  try {
    const { name, email, phone, workPlace, workshopId, workshopTitle } = req.body;

    // Validate required fields
    if (!name || !email || !phone || !workPlace || !workshopId) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Validate workshopId format
    if (!mongoose.Types.ObjectId.isValid(workshopId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid workshop ID format",
      });
    }

    // Find workshop
    const workshop = await Workshop.findById(workshopId);
    if (!workshop) {
      return res.status(404).json({
        success: false,
        message: "Workshop not found",
      });
    }

    // Check if workshop is active
    if (!workshop.isActive) {
      return res.status(400).json({
        success: false,
        message: "This workshop is not currently available for registration",
      });
    }

    // Check if workshop is full
    if (workshop.registeredCount >= workshop.maxParticipants) {
      return res.status(400).json({
        success: false,
        message: "This workshop is full",
      });
    }

    // Find user by email
    let user = await User.findOne({ email: email.trim().toLowerCase() });

    // If user doesn't exist, create a basic user (without password/NIC for workshop-only registration)
    if (!user) {
      // For demo purposes, create user with minimal info
      // In production, you might want to require full signup first
      user = new User({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        workplace: workPlace.trim(),
        password: "temp", // Temporary password - user should sign up properly
        nic: `temp-${Date.now()}`, // Temporary NIC - user should sign up properly
        registeredWorkshops: [],
      });
      await user.save();
    } else {
      // Update user info if provided
      if (name) user.name = name.trim();
      if (phone) user.phone = phone.trim();
      if (workPlace) user.workplace = workPlace.trim();
    }

    // Check if user is already registered for this workshop
    // Convert ObjectIds to strings for comparison
    const isRegistered = user.registeredWorkshops.some(
      (registeredId) => registeredId.toString() === workshop._id.toString()
    );
    if (isRegistered) {
      return res.status(400).json({
        success: false,
        message: "You are already registered for this workshop",
      });
    }

    // Add workshop to user's registered workshops
    user.registeredWorkshops.push(workshop._id);
    await user.save();

    // Increment workshop registered count (atomic update, avoids full-document validation)
    await Workshop.findByIdAndUpdate(
      workshop._id,
      { $inc: { registeredCount: 1 } },
      { new: false }
    );

    res.status(200).json({
      success: true,
      message: "Successfully registered for workshop",
      workshopId: workshop._id.toString(),
      workshopTitle: workshop.title || workshopTitle,
    });
  } catch (error) {
    console.error("Error registering for workshop:", error);
    
    // Handle duplicate key errors
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Registration failed due to duplicate entry",
      });
    }

    // Handle validation errors
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error. Please try again later.",
    });
  }
});

// POST /api/workshops/cancel - Cancel workshop registration
// IMPORTANT: This route must come BEFORE /:id to avoid route conflicts
router.post("/cancel", async (req, res) => {
  try {
    const { email, workshopId } = req.body;

    // Validate required fields
    if (!email || !workshopId) {
      return res.status(400).json({
        success: false,
        message: "Email and workshop ID are required",
      });
    }

    // Validate workshopId format
    if (!mongoose.Types.ObjectId.isValid(workshopId)) {
      return res.status(400).json({
        success: false,
        message: `Invalid workshop ID format: ${workshopId}`,
      });
    }

    // Find user
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Find workshop
    const workshop = await Workshop.findById(workshopId);
    if (!workshop) {
      return res.status(404).json({
        success: false,
        message: "Workshop not found",
      });
    }

    // Check if user is registered for this workshop
    // Convert ObjectIds to strings for comparison
    const workshopIndex = user.registeredWorkshops.findIndex(
      (registeredId) => registeredId.toString() === workshop._id.toString()
    );
    if (workshopIndex === -1) {
      return res.status(400).json({
        success: false,
        message: "You are not registered for this workshop",
      });
    }

    // Remove workshop from user's registered workshops
    user.registeredWorkshops.splice(workshopIndex, 1);
    await user.save();

    // Decrement workshop registered count (atomic update, avoids full-document validation)
    await Workshop.findByIdAndUpdate(
      workshop._id,
      { $inc: { registeredCount: -1 } },
      { new: false }
    );

    res.status(200).json({
      success: true,
      message: "Registration cancelled successfully",
      workshopId: workshop._id.toString(),
    });
  } catch (error) {
    console.error("Error cancelling workshop registration:", error);
    res.status(500).json({
      success: false,
      message: "Server error. Please try again later.",
    });
  }
});

// GET /api/workshops/:id/stats - Get registration statistics for a workshop
// IMPORTANT: This route must come BEFORE /:id to avoid route conflicts
router.get("/:id/stats", async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid workshop ID format" });
    }

    // Find all users registered for this workshop
    const users = await User.find({ registeredWorkshops: id });

    let maleCount = 0;
    let femaleCount = 0;
    let unknownCount = 0;

    users.forEach(user => {
      const gender = getGenderFromNIC(user.nic);
      if (gender === "Male") maleCount++;
      else if (gender === "Female") femaleCount++;
      else unknownCount++;
    });

    res.status(200).json({
      totalRegistrations: users.length,
      maleCount,
      femaleCount,
      unknownCount
    });
  } catch (error) {
    console.error("Error fetching workshop stats:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// GET /api/workshops/trainers - Fetch all trainers for public display
router.get("/trainers", async (req, res) => {
  try {
    const trainers = await Trainer.find().sort({ name: 1 });
    res.json(trainers);
  } catch (error) {
    console.error("Error fetching trainers:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// GET /api/workshops/:id - Get single workshop
// IMPORTANT: This route must come AFTER /register, /cancel AND /trainers to avoid route conflicts
router.get("/:id", async (req, res) => {
  try {
    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid workshop ID format" });
    }
    
    const workshop = await Workshop.findById(req.params.id);
    if (!workshop) {
      return res.status(404).json({ message: "Workshop not found" });
    }
    
    // Transform MongoDB _id to id and map fields for frontend compatibility
    const workshopObj = workshop.toObject();
    const transformedWorkshop = {
      ...workshopObj,
      id: workshopObj._id.toString(),
      trainer: workshopObj.instructor || workshopObj.trainer, // Map instructor to trainer
      image: workshopObj.image || `https://via.placeholder.com/400x200?text=${encodeURIComponent(workshopObj.title)}`, // Add default image
      _id: undefined, // Remove _id from response
    };
    
    res.status(200).json(transformedWorkshop);
  } catch (error) {
    console.error("Error fetching workshop:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
