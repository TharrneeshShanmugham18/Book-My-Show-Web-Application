const Seat = require("../models/Seat");
const redisClient = require("../config/redis");

// GET seats by show (with LIVE status)
exports.getSeatStatus = async (req, res) => {
  try {
    const { showId } = req.params;

    const seats = await Seat.find({ showId });

    const updatedSeats = await Promise.all(
      seats.map(async (seat) => {
        const holdKey = `seat:${seat._id}`;
        const isHeld = await redisClient.exists(holdKey);

        return {
          ...seat.toObject(),
          status: seat.isBooked
            ? "BOOKED"
            : isHeld
            ? "HOLD"
            : "AVAILABLE"
        };
      })
    );

    res.json(updatedSeats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// HOLD seat for 60 seconds (ATOMIC REDIS LOCK)
exports.holdSeat = async (req, res) => {
  try {
    const { seatId, userId } = req.body;

    if (!seatId || !userId) {
      return res.status(400).json({ error: "seatId and userId are required" });
    }

    const seat = await Seat.findById(seatId);
    if (!seat) {
      return res.status(404).json({ error: "Seat not found" });
    }

    if (seat.isBooked) {
      return res.status(400).json({ error: "Seat already booked ❌" });
    }

    const redisKey = `seat:${seatId}`;

    // 🔐 ATOMIC OPERATION (NX = only set if key does NOT exist)
    const lockResult = await redisClient.set(
      redisKey,
      userId,
      {
        NX: true, // critical
        EX: 60    // 60 seconds TTL
      }
    );

    if (!lockResult) {
      return res.status(400).json({ error: "Seat already on hold ⏳" });
    }

    res.json({
      message: "🟡 Seat held for 60 seconds",
      seatId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
