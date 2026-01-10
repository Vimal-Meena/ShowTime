const mongoose = require("mongoose");

const castCrewSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ["cast", "crew"], // optional but recommended
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("CastCrew", castCrewSchema);

