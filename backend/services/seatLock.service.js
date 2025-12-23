const redis = require("../config/redis");

const HOLD_TIME = 60; // seconds

exports.holdSeat = async (showId, seatId, userId) => {
  const key = `seat:${showId}:${seatId}`;

  return await redis.set(key, userId, {
    NX: true,
    EX: HOLD_TIME
  });
};

exports.releaseSeat = async (showId, seatId) => {
  await redis.del(`seat:${showId}:${seatId}`);
};
