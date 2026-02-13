const mongoose = require("mongoose");

const trainerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String, required: true },
    bio: { type: String, required: true },
    specialty: { type: String, required: true },
    image: { type: String, default: "" },
    createdBy: {
      type: String,
      enum: ["superadmin", "coordinator1", "coordinator2"],
      required: true,
      default: "superadmin",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Trainer", trainerSchema);
