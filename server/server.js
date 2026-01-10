const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const authRoute = require("./routes/authRoute");
const movieRoutes = require("./routes/movieRoutes");
const castcrewRoutes = require("./routes/castcrewRoutes");

dotenv.config();

// Connect DB
connectDB();

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());

// Routes
app.use("/api/auth", authRoute);
app.use("/api/movies", movieRoutes);
app.use("/api/castcrew", castcrewRoutes);

// ✅ 404 HANDLER (VERY IMPORTANT)
app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found" });
});

// ✅ ERROR HANDLER (MUST HAVE 4 PARAMS)
app.use((err, req, res, next) => {
  console.error("ERROR:", err);
  res.status(500).json({
    message: err.message || "Internal Server Error",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
