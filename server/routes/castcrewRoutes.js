const express = require("express");
const router = express.Router();
const CastCrew = require("../models/CastCrew");

// POST castcrew
router.post("/", async (req, res, next) => {
  try {
    const castcrew = await CastCrew.create(req.body);
    res.status(201).json(castcrew);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
