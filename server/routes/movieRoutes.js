const express = require("express");
const router = express.Router();
const {
  createMovie,
  getMovieDetails,
  getAllMovies,
} = require("../controllers/movieController");

router.post("/", createMovie);
router.get("/", getAllMovies); 
router.get("/:id", getMovieDetails);

module.exports = router;
