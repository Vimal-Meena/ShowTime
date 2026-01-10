const Movie = require("../models/Movie");
const CastCrew = require("../models/CastCrew");
const asyncHandler = require("../middlewares/asyncHandler");

// @desc    Create Movie
// @route   POST /api/movies
exports.createMovie = asyncHandler(async (req, res) => {
  const movie = await Movie.create(req.body);
  res.status(201).json(movie);
});

// @desc    Get Movie Details (with castcrew imageUrl)
// @route   GET /api/movies/:id
exports.getMovieDetails = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: "Movie ID is required" });
  }

  const movie = await Movie.findById(id).lean();

  if (!movie) {
    return res.status(404).json({ message: "Movie not found" });
  }

  // Collect ALL cast + crew names
  const castNames = movie.cast.map((c) => c.actor);
  const crewNames = movie.crew.map((c) => c.name);

  const allNames = [...new Set([...castNames, ...crewNames])];

  // Fetch CastCrew images
  const castcrew = await CastCrew.find({
    name: { $in: allNames },
  }).lean();

  // Build image lookup
  const imageMap = {};
  castcrew.forEach((p) => {
    imageMap[p.name] = p.imageUrl;
  });

  // Attach imageUrl to cast
  movie.cast = movie.cast.map((c) => ({
    ...c,
    imageUrl: imageMap[c.actor] || null,
  }));

  // Attach imageUrl to crew
  movie.crew = movie.crew.map((c) => ({
    ...c,
    imageUrl: imageMap[c.name] || null,
  }));

  res.json(movie);
});


// @desc    Get All Movies
// @route   GET /api/movies
exports.getAllMovies = asyncHandler(async (req, res) => {
  const movies = await Movie.find()
    .select("title imageUrl releaseDate rating language")
    .sort({ createdAt: -1 });

  res.json(movies);
});
