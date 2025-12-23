const Seat = require("../models/Seat");
const redisClient = require("../config/redis");

exports.createBooking = async (req, res) => {
  const { seatId, userId } = req.body;

  if (!seatId || !userId) {
    return res.status(400).json({ error: "seatId and userId required" });
  }

  const seat = await Seat.findById(seatId);
  if (!seat) {
    return res.status(404).json({ error: "Seat not found" });
  }

  if (seat.isBooked) {
    return res.status(400).json({ error: "Seat already booked ❌" });
  }

  // 🔐 Verify Redis hold
  const redisKey = `seat:${seatId}`;
  const heldBy = await redisClient.get(redisKey);

  if (!heldBy) {
    return res.status(400).json({ error: "Seat hold expired ⏳" });
  }

  if (heldBy !== userId) {
    return res.status(403).json({ error: "Seat held by another user ❌" });
  }

  // ✅ Final booking
  seat.isBooked = true;
  await seat.save();

  // Remove Redis lock
  await redisClient.del(redisKey);

  // Notify all users
  req.io.emit("seat-update", {
    seatId,
    status: "BOOKED"
  });

  res.json({
    message: "🎉 Booking confirmed",
    seatId
  });
};
