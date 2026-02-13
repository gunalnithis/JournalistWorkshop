const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();

// CORS Configuration
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5000',
  process.env.FRONTEND_URL || '',
].filter(Boolean);

app.use(cors({
  origin: function(origin, callback) {
    // Allow requests with no origin (like mobile apps, Postman, etc.)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) === -1 && process.env.NODE_ENV === 'production') {
      return callback(new Error('CORS policy violation'), false);
    }
    return callback(null, true);
  },
  credentials: true
}));

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use("/uploads", express.static("uploads"));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/workshops", require("./routes/workshopRoutes"));
app.use("/api/user", require("./routes/userRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);

// MongoDB connect
mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ MongoDB Connected");

    // Seed default admins if database is empty (demo convenience)
    const Admin = require("./models/Admin");
    const defaultAdmins = [
      {
        email: "admin@example.com",
        password: "admin123",
        name: "Super Admin",
        role: "superadmin",
      },
      {
        email: "coordinator1@example.com",
        password: "coordinator123",
        name: "Coordinator 1",
        role: "coordinator1",
      },
      {
        email: "coordinator2@example.com",
        password: "coordinator223",
        name: "Coordinator 2",
        role: "coordinator2",
      },
    ];

    console.log("👤 Ensuring default admins exist...");
    await Promise.all(
      defaultAdmins.map((a) =>
        Admin.updateOne(
          { email: a.email },
          { $setOnInsert: a },
          { upsert: true }
        )
      )
    );
    
    // Seed workshops if database is empty (optional)
    const Workshop = require("./models/Workshop");
    const workshopCount = await Workshop.countDocuments();
    if (workshopCount === 0) {
      console.log("📦 Seeding default workshops...");
      const defaultWorkshops = [
        {
          title: "AI in Journalism: The Future of News",
          description: "Explore how Artificial Intelligence is transforming newsrooms, from automated reporting to deepfake detection.",
          date: "2026-03-15",
          time: "10:00 AM",
          location: "Innovation Hub, Colombo",
          instructor: "Sarah Johnson",
          maxParticipants: 50,
          registeredCount: 12,
          isActive: true,
          category: "Technology",
          image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800&h=400",
          createdBy: "coordinator1",
        },
        {
          title: "Mobile Journalism (MoJo) Masterclass",
          description: "Learn to produce high-quality broadcast news using only your smartphone. Equipment and apps included.",
          date: "2026-03-22",
          time: "02:00 PM",
          location: "Digital Media Lab",
          instructor: "Michael Chen",
          maxParticipants: 40,
          registeredCount: 18,
          isActive: true,
          category: "Mobile Journalism",
          image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800&h=400",
          createdBy: "coordinator2",
        },
        {
          title: "Data Visualization & Infographics",
          description: "Turn complex data into compelling visual stories using industry-standard tools and techniques.",
          date: "2026-04-05",
          time: "09:30 AM",
          location: "Creative Suite, Kandy",
          instructor: "Emma Wilson",
          maxParticipants: 35,
          registeredCount: 8,
          isActive: true,
          category: "Data Journalism",
          image: "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=800&h=400",
          createdBy: "coordinator1",
        },
        {
          title: "Ethics in the Digital Age",
          description: "Navigating the complex ethical landscape of social media, online tracking, and digital sources.",
          date: "2026-04-12",
          time: "03:00 PM",
          location: "Virtual Conference Room",
          instructor: "David Brown",
          maxParticipants: 100,
          registeredCount: 45,
          isActive: true,
          category: "Ethics",
          image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800&h=400",
          createdBy: "coordinator2",
        },
        {
          title: "Podcast Production & Storytelling",
          description: "From scriptwriting to sound design, learn how to create captivating audio series that engage audiences.",
          date: "2026-05-02",
          time: "11:00 AM",
          location: "Audio Arts Studio",
          instructor: "Lisa Anderson",
          maxParticipants: 25,
          registeredCount: 5,
          isActive: true,
          category: "Audio",
          image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&q=80&w=800&h=400",
          createdBy: "coordinator1",
        },
      ];
      await Workshop.insertMany(defaultWorkshops);
      console.log("✅ Seeded default workshops");
    }
  })
  .catch((err) => console.log("❌ MongoDB connection error:", err));