const express = require("express");
const router = express.Router();
const {
  getSeatStatus,
  holdSeat
} = require("../controllers/seat.controller");

router.get("/:showId", getSeatStatus);
router.post("/hold", holdSeat);

module.exports = router;
