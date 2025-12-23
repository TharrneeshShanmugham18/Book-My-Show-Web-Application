const Show = require("../models/Show");
const Seat = require("../models/Seat");

// GET all shows
exports.getShows = async (req, res) => {
  try {
    const shows = await Show.find();
    res.json(shows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET seats for a specific show
exports.getSeats = async (req, res) => {
  try {
    const { showId } = req.params;
    const seats = await Seat.find({ showId });
    res.json(seats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
