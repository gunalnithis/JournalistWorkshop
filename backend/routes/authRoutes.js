const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { sendVerificationEmail } = require("../utils/emailService");

// Helper to generate custom User ID (SLPI + YY + Sequence)
const generateUserId = async () => {
  const currentYear = new Date().getFullYear().toString().slice(-2); // e.g., "24" for 2024
  const prefix = `SLPI${currentYear}`;
  
  // Find the last user with this prefix
  const lastUser = await User.findOne({ userId: new RegExp(`^${prefix}`) })
    .sort({ userId: -1 })
    .select("userId");

  let sequence = 1;
  if (lastUser && lastUser.userId) {
    const lastSequence = parseInt(lastUser.userId.replace(prefix, ""));
    if (!isNaN(lastSequence)) {
      sequence = lastSequence + 1;
    }
  }

  // Format sequence to 4 digits (e.g., 0001)
  return `${prefix}${sequence.toString().padStart(4, "0")}`;
};

// REGISTER - POST /api/register
router.post("/register", async (req, res) => {
  try {
    const { name, email, phone, nic, password } = req.body;

    // Validate required fields
    if (!name || !email || !phone || !nic || !password) {
      return res.status(400).json({ 
        success: false,
        message: "All fields are required" 
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      if (existingUser.isVerified) {
        return res.status(400).json({ 
          success: false,
          message: "User with this email already exists" 
        });
      }

      // User exists but is not verified - Resend OTP and redirect to verification
      const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
      const verificationCodeExpires = new Date(Date.now() + 30 * 1000); // 30 seconds expiry

      existingUser.verificationCode = verificationCode;
      existingUser.verificationCodeExpires = verificationCodeExpires;
      // Update other fields if provided (optional, but good practice if they changed details)
      if(name) existingUser.name = name;
      if(phone) existingUser.phone = phone;
      if(nic) existingUser.nic = nic;
      if(password) existingUser.password = password; 
      
      await existingUser.save();

      // Send verification email
      try {
        if(process.env.BREVO_SMTP_KEY) {
          await sendVerificationEmail(existingUser.email, verificationCode);
        } else {
          console.warn("Brevo API key not found. OTP is:", verificationCode);
        }
      } catch (emailErr) {
        console.error("Failed to send verification email:", emailErr);
      }

      return res.status(200).json({
        success: true,
        message: "Account exists but not verified. Verification code sent. It will expire in 30 seconds.",
        userId: existingUser.userId,
        email: existingUser.email,
        verificationCode: verificationCode, // Return for frontend notification
        isResend: true
      });
    }

    // Check if NIC already exists
    const existingNIC = await User.findOne({ nic });
    if (existingNIC) {
      return res.status(400).json({ 
        success: false,
        message: "User with this NIC/ID already exists" 
      });
    }

    // Generate Custom User ID
    const userId = await generateUserId();

    // Generate 6-digit OTP
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    const verificationCodeExpires = new Date(Date.now() + 30 * 1000); // 30 seconds expiry

    // Create new user
    const user = new User({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      nic: nic.trim(),
      password: password, // Plain text for demo purposes
      userId: userId,
      isVerified: false,
      verificationCode: verificationCode,
      verificationCodeExpires: verificationCodeExpires,
    });

    await user.save();

    // Send verification email
    // Don't await strictly to avoid blocking response if SMTP is slow, but good for error catching
    // For now, we log the error if it fails but still return success message instructing user to check email
    try {
      if(process.env.BREVO_SMTP_KEY) {
        await sendVerificationEmail(user.email, verificationCode);
      } else {
        console.warn("Brevo API key not found in env. OTP not sent via email. OTP is:", verificationCode);
      }
    } catch (emailErr) {
      console.error("Failed to send verification email:", emailErr);
    }

    res.status(201).json({
      success: true,
      message: "Registration successful. Verification code sent. It will expire in 30 seconds.",
      userId: user.userId,
      email: user.email, 
      verificationCode: verificationCode, // Return for frontend notification
    });
  } catch (err) {
    console.error("Registration error:", err);
    
    // Handle duplicate key errors
    if (err.code === 11000) {
      const field = Object.keys(err.keyPattern)[0];
      return res.status(400).json({ 
        success: false,
        message: `${field} already exists` 
      });
    }

    // Handle validation errors
    if (err.name === "ValidationError") {
      return res.status(400).json({ 
        success: false,
        message: err.message 
      });
    }

    // Generic server error
    res.status(500).json({ 
      success: false,
      message: "Server error. Please try again later." 
    });
  }
});

// VERIFY EMAIL - POST /api/auth/verify-email
router.post("/verify-email", async (req, res) => {
  try {
    const { email, code } = req.body;

    if (!email || !code) {
      return res.status(400).json({
        success: false,
        message: "Email and verification code are required",
      });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isVerified) {
      return res.status(200).json({
        success: true,
        message: "Email already verified",
      });
    }

    if (user.verificationCode !== code) {
      return res.status(400).json({
        success: false,
        message: "Invalid verification code",
      });
    }

    if (user.verificationCodeExpires < Date.now()) {
      return res.status(400).json({
        success: false,
        message: "Verification code has expired. Please request a new one.",
      });
    }

    // Mark as verified and clear OTP
    user.isVerified = true;
    user.verificationCode = undefined;
    user.verificationCodeExpires = undefined;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Email verified successfully",
    });

  } catch (err) {
    console.error("Verification error:", err);
    res.status(500).json({
      success: false,
      message: "Server error during verification",
    });
  }
});

// RESEND OTP - POST /api/auth/resend-otp
router.post("/resend-otp", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isVerified) {
      return res.status(400).json({
        success: false,
        message: "Account already verified",
      });
    }

    // Generate new OTP
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    const verificationCodeExpires = new Date(Date.now() + 30 * 1000); // 30 seconds expiry

    user.verificationCode = verificationCode;
    user.verificationCodeExpires = verificationCodeExpires;
    await user.save();

    // Send email
    if(process.env.BREVO_SMTP_KEY) {
      await sendVerificationEmail(user.email, verificationCode);
      res.status(200).json({
        success: true,
        message: "Verification code sent. It will expire in 30 seconds.",
        verificationCode: verificationCode, // Return for frontend notification
      });
    } else {
      console.warn("Brevo API key not found in env. OTP is:", verificationCode);
      res.status(200).json({
        success: true,
        message: "Verification code generated (Check server logs for code in dev mode)",
      });
    }

  } catch (err) {
    console.error("Resend OTP error:", err);
    res.status(500).json({
      success: false,
      message: "Server error fetching user",
    });
  }
});


// LOGIN - POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // Find user by email
    const user = await User.findOne({ email: email.trim().toLowerCase() });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    // Check if verified
    if (!user.isVerified) {
      return res.status(403).json({
        success: false,
        message: "Please verify your email address to login",
        isNotVerified: true, // Flag for frontend to redirect
        email: user.email
      });
    }

    // Check password (plain text for demo - in production use bcrypt)
    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    // Return user data (excluding password)
    res.status(200).json({
      success: true,
      message: "Login successful",
      userId: user._id.toString(),
      user: {
        id: user._id.toString(),
        userId: user.userId, // Include custom ID
        name: user.name,
        email: user.email,
        phone: user.phone,
        nic: user.nic,
        workplace: user.workplace || "",
        registeredWorkshops: user.registeredWorkshops || [],
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({
      success: false,
      message: "Server error. Please try again later.",
    });
  }
});

module.exports = router;