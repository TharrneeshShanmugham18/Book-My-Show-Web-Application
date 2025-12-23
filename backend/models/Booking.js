const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  showId: mongoose.Schema.Types.ObjectId,
  seatIds: [mongoose.Schema.Types.ObjectId],
  totalAmount: Number,
  status: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Booking", BookingSchema);
