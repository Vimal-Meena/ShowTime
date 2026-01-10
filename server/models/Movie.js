const mongoose = require("mongoose");

const castSchema = new mongoose.Schema(
  {
    actor: { type: String, required: true }, // Actor name
    role: { type: String, required: true },
  },
  { _id: false }
);

const crewSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String, required: true },
  },
  { _id: false }
);

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    imageUrl: { type: String, required: true },
    poster: { type: String },
    overview: { type: String },
    releaseDate: { type: Date, required: true },
    genre: { type: [String], required: true },
    language: { type: [String], required: true },
    duration: { type: Number, required: true },
    rating: { type: Number, min: 0, max: 10, default: 0 },
    cast: [castSchema],
    crew: [crewSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Movie", movieSchema);
