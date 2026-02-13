const mongoose = require("mongoose");

const workshopSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    location: { type: String, required: true },
    instructor: { type: String, required: true },
    maxParticipants: { type: Number, required: true, default: 50 },
    registeredCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    category: { type: String, default: "General" },
    image: { type: String, default: "" }, // Optional image URL for workshop
    createdBy: {
      type: String,
      enum: ["superadmin", "coordinator1", "coordinator2"],
      required: true,
      default: "superadmin",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Workshop", workshopSchema);
