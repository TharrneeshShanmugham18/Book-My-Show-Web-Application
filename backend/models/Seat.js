const mongoose = require("mongoose");

const SeatSchema = new mongoose.Schema({
  showId: mongoose.Schema.Types.ObjectId,
  seatNumber: String,
  status: {
    type: String,
    enum: ["AVAILABLE", "HELD", "BOOKED"],
    default: "AVAILABLE"
  }
});

module.exports = mongoose.model("Seat", SeatSchema);
