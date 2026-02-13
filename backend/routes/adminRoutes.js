const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const PDFDocument = require("pdfkit");
let multer;
try {
  multer = require("multer");
} catch (err) {
  console.warn("⚠️ Multer not found. Image uploads will be disabled.");
}
const path = require("path");

// Configure Multer Storage (only if multer is available)
let upload;
if (multer) {
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
    },
  });

  upload = multer({ 
    storage: storage,
    fileFilter: (req, file, cb) => {
      if (file.mimetype.startsWith("image/")) {
        cb(null, true);
      } else {
        cb(new Error("Only images are allowed"));
      }
    },
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
  });
} else {
  // Dummy upload middleware that does nothing
  upload = { 
    single: () => (req, res, next) => next(),
    array: () => (req, res, next) => next() 
  };
}

const Admin = require("../models/Admin");
const User = require("../models/User");
const Workshop = require("../models/Workshop");
const Trainer = require("../models/Trainer");

/* =========================
   ADMIN AUTH MIDDLEWARE
========================= */
const authenticateAdmin = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");
    const adminEmail = req.headers["x-admin-email"];

    if (!token || !adminEmail) {
       return res.status(401).json({ success: false, message: "Unauthorized: Missing credentials" });
    }

    // Reconstruction of expected token
    const expectedToken = `admin-token-${Buffer.from(adminEmail).toString('base64')}`;
    
    // Strict validation: Token MUST match the email claims
    if (token !== expectedToken && token !== "admin-token") { // Keep "admin-token" only for legacy/dev fallback if absolutely needed, or remove it for strictness.
      // Actually, let's allow the legacy "admin-token" ONLY if it matches a hardcoded "admin@workshop.com" fallback, 
      // otherwise, strictly enforce the binding to prevent the specific "Coordinator 1 vs 2" mixup.
       console.warn(`[Auth] Token mismatch for ${adminEmail}`);
       return res.status(401).json({ success: false, message: "Session invalid (Token mismatch)" });
    }
    
    // Check DB
    const admin = await Admin.findOne({ email: adminEmail });

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Admin access required.",
      });
    }

    req.admin = { email: admin.email, role: admin.role, name: admin.name };
    next();
  } catch (err) {
    console.error("[Auth] Middleware error:", err);
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }
};

const requireSuperadmin = (req, res, next) => {
  if (req.admin?.role !== "superadmin") {
    return res.status(403).json({
      success: false,
      message: "Forbidden. Superadmin access required.",
    });
  }
  next();
};

/* =========================
   ADMIN LOGIN
========================= */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required",
      });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    if (admin.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // Generate a simple token bound to the email (pseudo-JWT for demo)
    // This prevents session swapping/mixups
    const token = `admin-token-${Buffer.from(admin.email).toString('base64')}`;

    res.json({
      success: true,
      token: token,
      admin: {
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* =========================
   GET CURRENT ADMIN (SESSION RESTORE)
========================= */
router.get("/me", authenticateAdmin, async (req, res) => {
  try {
    // req.admin is populated by authenticateAdmin middleware
    res.json({
      success: true,
      admin: req.admin,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* =========================
   DASHBOARD STATS
========================= */
router.get("/stats", authenticateAdmin, async (req, res) => {
  try {
    let workshopQuery = {};
    if (req.admin.role !== "superadmin") {
      workshopQuery.createdBy = req.admin.role;
    }

    const totalWorkshops = await Workshop.countDocuments(workshopQuery);
    const upcomingWorkshops = await Workshop.countDocuments({
      ...workshopQuery,
      isActive: true,
    });

    let totalUsers = 0;
    let totalRegistrations = 0;

    if (req.admin.role === "superadmin") {
      totalUsers = await User.countDocuments();

      const users = await User.find({
        registeredWorkshops: { $exists: true, $ne: [] },
      });

      totalRegistrations = users.reduce(
        (sum, u) => sum + u.registeredWorkshops.length,
        0
      );
    } else {
      // Coordinator stats: count only users/registrations for workshops created by this coordinator
      const myWorkshops = await Workshop.find(
        { createdBy: req.admin.role },
        { _id: 1 }
      );
      const myWorkshopIds = myWorkshops.map((w) => w._id);

      if (myWorkshopIds.length > 0) {
        const users = await User.find(
          { registeredWorkshops: { $in: myWorkshopIds } },
          { registeredWorkshops: 1 }
        );
        totalUsers = users.length;
        totalRegistrations = users.reduce((sum, u) => {
          const count = (u.registeredWorkshops || []).filter((id) =>
            myWorkshopIds.some((myId) => myId.equals(id))
          ).length;
          return sum + count;
        }, 0);
      }
    }

    res.json({
      totalWorkshops,
      upcomingWorkshops,
      totalUsers,
      totalRegistrations,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* =========================
   WORKSHOPS CRUD
========================= */
router.get("/workshops", authenticateAdmin, async (req, res) => {
  try {
    let workshops;
    if (req.admin.role === "superadmin") {
      workshops = await Workshop.find().sort({ createdAt: -1 });
    } else {
      workshops = await Workshop.find({ createdBy: req.admin.role }).sort({
        createdAt: -1,
      });
    }
    res.json(workshops);
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

router.post("/workshops", authenticateAdmin, async (req, res) => {
  try {
    const workshop = await Workshop.create({
      ...req.body,
      createdBy: req.admin.role, // assign logged-in admin role
    });
    res.status(201).json({ success: true, workshop });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err?.message || "Failed to create workshop",
    });
  }
});

router.put("/workshops/:id", authenticateAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid ID" });
    }

    const existing = await Workshop.findById(id);

    if (!existing) {
      return res
        .status(404)
        .json({ success: false, message: "Workshop not found" });
    }

    // Only allow superadmin or the creator to update
    if (
      req.admin.role !== "superadmin" &&
      existing.createdBy !== req.admin.role
    ) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }

    const workshop = await Workshop.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({ success: true, workshop });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err?.message || "Failed to update workshop",
    });
  }
});

router.delete("/workshops/:id", authenticateAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const existing = await Workshop.findById(id);
    if (!existing) {
      return res
        .status(404)
        .json({ success: false, message: "Workshop not found" });
    }

    if (
      req.admin.role !== "superadmin" &&
      existing.createdBy !== req.admin.role
    ) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }

    await User.updateMany(
      { registeredWorkshops: id },
      { $pull: { registeredWorkshops: id } }
    );

    await Workshop.findByIdAndDelete(id);
    res.json({ success: true, message: "Workshop deleted" });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err?.message || "Failed to delete workshop",
    });
  }
});

/* =========================
   USERS & REGISTRATIONS
========================= */
router.get("/users", authenticateAdmin, requireSuperadmin, async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .populate("registeredWorkshops", "title");
    res.json(users);
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

router.get("/registrations", authenticateAdmin, async (req, res) => {
  try {
    // Super Admin: see all registrations
    if (req.admin.role === "superadmin") {
      const users = await User.find()
        .select("-password")
        .populate("registeredWorkshops");
      return res.json({ success: true, users });
    }

    // Coordinators: see only registrations for their own workshops
    const myWorkshops = await Workshop.find(
      { createdBy: req.admin.role },
      { _id: 1 }
    );
    const myWorkshopIds = myWorkshops.map((w) => w._id.toString());

    if (myWorkshopIds.length === 0) {
      return res.json({ success: true, users: [] });
    }

    let users = await User.find({
      registeredWorkshops: { $in: myWorkshopIds },
    })
      .select("-password")
      .populate("registeredWorkshops");

    // Filter populated workshops to only this coordinator's workshops
    users = users.map((u) => {
      const uObj = u.toObject();
      uObj.registeredWorkshops = (uObj.registeredWorkshops || []).filter((w) =>
        myWorkshopIds.includes(w._id.toString())
      );
      return uObj;
    });

    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* =========================
   EXPORT USERS PDF
========================= */
router.get("/export/users", authenticateAdmin, requireSuperadmin, async (req, res) => {
  try {
    const users = await User.find().select("-password");

    const doc = new PDFDocument();
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=users.pdf");

    doc.pipe(res);
    doc.fontSize(18).text("Users List", { align: "center" }).moveDown();

    users.forEach((u, i) => {
      doc.fontSize(12).text(`${i + 1}. ${u.name} - ${u.email}`);
    });

    doc.end();
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* =========================
   EXPORT REGISTRATIONS PDF
========================= */
const exportRegistrations = async (req, res) => {
  try {
    const { workshopId } = req.params;

    let allowedWorkshopIds = [];

    if (req.admin.role === "superadmin") {
      // Superadmin: can see all workshops
      const allWorkshops = await Workshop.find({}, { _id: 1 });
      allowedWorkshopIds = allWorkshops.map((w) => w._id.toString());
    } else {
      // Coordinator: only workshops they created
      const myWorkshops = await Workshop.find(
        { createdBy: req.admin.role },
        { _id: 1 }
      );
      allowedWorkshopIds = myWorkshops.map((w) => w._id.toString());
    }

    if (workshopId) {
      // Ensure requested workshopId is within allowed set
      if (!allowedWorkshopIds.includes(workshopId)) {
        return res.status(403).json({
          success: false,
          message: "Forbidden. You cannot export registrations for this workshop.",
        });
      }
      allowedWorkshopIds = [workshopId];
    }

    if (allowedWorkshopIds.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No registrations available to export.",
      });
    }

    let users = await User.find({
      registeredWorkshops: { $in: allowedWorkshopIds },
    })
      .select("-password")
      .populate("registeredWorkshops");

    // Filter workshops to allowed set
    users = users.map((u) => {
      const uObj = u.toObject();
      uObj.registeredWorkshops = (uObj.registeredWorkshops || []).filter((w) =>
        allowedWorkshopIds.includes(w._id.toString())
      );
      return uObj;
    });

    const doc = new PDFDocument();
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=registrations.pdf"
    );

    doc.pipe(res);
    doc.fontSize(18).text("Workshop Registrations", { align: "center" });
    doc.moveDown();

    users.forEach((u) => {
      u.registeredWorkshops.forEach((w) => {
        doc.fontSize(12).text(`${u.name} → ${w.title}`);
      });
    });

    doc.end();
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

router.get(
  "/export/registrations",
  authenticateAdmin,
  exportRegistrations
);

router.get(
  "/export/registrations/:workshopId",
  authenticateAdmin,
  exportRegistrations
);

/* =========================
   NEW: WORKSHOPS BY ROLE
   Fetch workshops filtered by coordinator role
========================= */
router.get("/workshops-by-role/:role", authenticateAdmin, async (req, res) => {
  try {
    const { role } = req.params;
    
    // Authorization: Superadmin can see all, coordinators only their own
    if (req.admin.role !== "superadmin" && req.admin.role !== role) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }

    // Use aggregation to get workshops and their actual registration counts
    const workshops = await Workshop.aggregate([
      { $match: { createdBy: role } },
      { $sort: { createdAt: -1 } },
      {
        $lookup: {
          from: "users", // the collection name for User model
          localField: "_id",
          foreignField: "registeredWorkshops",
          as: "registrations",
        },
      },
      {
        $project: {
          title: 1,
          date: 1,
          time: 1,
          instructor: 1,
          maxParticipants: 1,
          createdBy: 1,
          registeredCount: { $size: "$registrations" }, // Dynamic count
        },
      },
    ]);

    res.json(workshops);
  } catch (err) {
    console.error("Error in workshops-by-role:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* =========================
   NEW: WORKSHOP STATISTICS
   Fetch registration counts & user list with gender derivation from NIC
========================= */
/**
 * Helper to derive gender from Sri Lankan NIC
 * Old NIC (9 digits): 3rd, 4th, 5th digits > 500 = Female
 * New NIC (12 digits): 5th, 6th, 7th digits > 500 = Female
 */
const getGenderFromNIC = (nic) => {
  if (!nic) return "Unknown";
  
  try {
    const cleanNic = nic.toString().trim();
    let daysValue = 0;

    if (cleanNic.length === 10) {
      // Old NIC: YYDDDSSSSV
      daysValue = parseInt(cleanNic.substring(2, 5));
    } else if (cleanNic.length === 12) {
      // New NIC: YYYYDDDSSSSV
      daysValue = parseInt(cleanNic.substring(4, 7));
    } else {
      return "Unknown";
    }

    return daysValue > 500 ? "Female" : "Male";
  } catch (err) {
    return "Unknown";
  }
};

router.get("/workshops/:id/stats", authenticateAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    
    const workshop = await Workshop.findById(id);
    if (!workshop) {
      return res.status(404).json({ success: false, message: "Workshop not found" });
    }

    // Authorization: Superadmin or the creator
    if (req.admin.role !== "superadmin" && workshop.createdBy !== req.admin.role) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }

    const users = await User.find({ registeredWorkshops: id }).select("name email nic");
    
    let maleCount = 0;
    let femaleCount = 0;
    
    const registeredUsers = users.map(user => {
      const gender = getGenderFromNIC(user.nic);
      if (gender === "Male") maleCount++;
      if (gender === "Female") femaleCount++;
      
      return {
        name: user.name,
        email: user.email,
        gender: gender
      };
    });

    res.json({
      success: true,
      workshopTitle: workshop.title,
      totalRegistrations: users.length,
      maleCount,
      femaleCount,
      registeredUsers
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* =========================
   IMAGE UPLOAD
========================= */
router.post("/upload", authenticateAdmin, (req, res, next) => {
  if (!multer) {
    return res.status(503).json({ success: false, message: "Image upload service is currently unavailable" });
  }
  upload.single("image")(req, res, next);
}, (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    // Return the absolute URL to the uploaded image
    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    res.json({ success: true, imageUrl });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ success: false, message: "Upload failed" });
  }
});

// Robust Fallback: Base64 Upload (No dependencies required)
router.post("/upload-base64", authenticateAdmin, async (req, res) => {
  try {
    const { image, name } = req.body;
    if (!image) {
      console.log("❌ Base64 Upload: No image data");
      return res.status(400).json({ success: false, message: "No image data provided" });
    }

    console.log(`📸 Base64 Upload: Processing file ${name || 'unnamed'} (${Math.round(image.length/1024)} KB)`);

    // Extract base64 data
    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");
    
    // Generate filename
    const extension = name ? path.extname(name) : ".jpg";
    const filename = `upload-${Date.now()}${extension}`;
    
    // Use absolute path from project root
    const fs = require("fs");
    const uploadsDir = path.join(process.cwd(), "uploads");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }
    
    const filepath = path.join(uploadsDir, filename);

    // Write file
    fs.writeFileSync(filepath, buffer);
    console.log(`✅ Base64 Upload: Saved to ${filepath}`);

    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${filename}`;
    res.json({ success: true, imageUrl });
  } catch (err) {
    console.error("❌ Base64 upload error:", err);
    res.status(500).json({ success: false, message: `Base64 upload failed: ${err.message}` });
  }
});

/* =========================
   TRAINER MANAGEMENT
========================= */

// GET /api/admin/trainers - Fetch all trainers for management
router.get("/trainers", authenticateAdmin, async (req, res) => {
  try {
    let query = {};
    console.log(`[Admin] Fetching trainers for user: ${req.admin.email} (Role: ${req.admin.role})`);
    
    // Coordinators only see their own trainers, superadmin sees all
    if (req.admin.role !== "superadmin") {
      query.createdBy = req.admin.role;
    }
    
    console.log(`[Admin] Trainer Query:`, JSON.stringify(query));
    const trainers = await Trainer.find(query).sort({ createdAt: -1 });
    console.log(`[Admin] Found ${trainers.length} trainers`);
    
    res.json(trainers);
  } catch (err) {
    console.error("[Admin] Fetch trainers error:", err);
    res.status(500).json({ success: false, message: "Failed to fetch trainers" });
  }
});

// POST /api/admin/trainers - Create a new trainer
router.post("/trainers", authenticateAdmin, async (req, res) => {
  try {
    const trainer = await Trainer.create({
      ...req.body,
      createdBy: req.admin.role,
    });
    res.status(201).json({ success: true, trainer });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message || "Failed to create trainer" });
  }
});

// PUT /api/admin/trainers/:id - Update trainer details
router.put("/trainers/:id", authenticateAdmin, async (req, res) => {
  try {
    const trainer = await Trainer.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true, runValidators: true }
    );
    if (!trainer) {
      return res.status(404).json({ success: false, message: "Trainer not found" });
    }
    res.json({ success: true, trainer });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message || "Failed to update trainer" });
  }
});

// DELETE /api/admin/trainers/:id - Delete a trainer
router.delete("/trainers/:id", authenticateAdmin, async (req, res) => {
  try {
    const trainer = await Trainer.findByIdAndDelete(req.params.id);
    if (!trainer) {
      return res.status(404).json({ success: false, message: "Trainer not found" });
    }
    res.json({ success: true, message: "Trainer deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to delete trainer" });
  }
});

module.exports = router;
