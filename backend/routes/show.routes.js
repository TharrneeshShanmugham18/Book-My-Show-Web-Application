const express = require("express");
const router = express.Router();
const { getShows, getSeats } = require("../controllers/show.controller");

router.get("/", getShows);
router.get("/:showId/seats", getSeats);

module.exports = router;
