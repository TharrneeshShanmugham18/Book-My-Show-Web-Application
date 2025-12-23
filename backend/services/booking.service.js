const { pool } = require("../config/db");
const { lockSeat } = require("./seatLock.service");

exports.bookSeat = async (userId, showId, seatNumber) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    if (!lockSeat(`${showId}-${seatNumber}`)) {
      throw new Error("Seat is locked");
    }

    await client.query(
      "INSERT INTO bookings (user_id, show_id, seat_number, status) VALUES ($1,$2,$3,'CONFIRMED')",
      [userId, showId, seatNumber]
    );

    await client.query(
      "UPDATE seats SET status='BOOKED' WHERE show_id=$1 AND seat_number=$2",
      [showId, seatNumber]
    );

    await client.query("COMMIT");
    return true;
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    client.release();
  }
};
