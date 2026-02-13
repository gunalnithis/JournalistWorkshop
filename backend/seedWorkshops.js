const mongoose = require("mongoose");
require("dotenv").config();
const Workshop = require("./models/Workshop");

const workshops = [
  {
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

async function seedWorkshops() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Clear existing workshops (optional - comment out if you want to keep existing)
    // await Workshop.deleteMany({});
    // console.log("✅ Cleared existing workshops");

    // Check if workshops already exist
    const existingCount = await Workshop.countDocuments();
    if (existingCount > 0) {
      console.log(`✅ ${existingCount} workshops already exist. Skipping seed.`);
      await mongoose.disconnect();
      return;
    }

    // Insert workshops
    await Workshop.insertMany(workshops);
    console.log(`✅ Seeded ${workshops.length} workshops successfully`);

    await mongoose.disconnect();
    console.log("✅ Disconnected from MongoDB");
  } catch (error) {
    console.error("❌ Error seeding workshops:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seedWorkshops();
