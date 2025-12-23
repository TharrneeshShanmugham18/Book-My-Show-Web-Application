import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { socket } from "../services/socket";

export default function SeatSelection() {
  const { showId } = useParams();
  const navigate = useNavigate();
  const [seats, setSeats] = useState([]);

  // Fetch seats + listen for socket updates
  useEffect(() => {
    // Initial fetch
    api.get(`/seats/${showId}`).then(res => setSeats(res.data));

    // Live updates from other users
    socket.on("seat-update", ({ seatId, status }) => {
      setSeats(prev =>
        prev.map(seat =>
          seat._id === seatId ? { ...seat, status } : seat
        )
      );
    });

    return () => socket.off("seat-update");
  }, [showId]);

  // Hold seat and redirect to checkout
  const selectSeat = async (seatId) => {
    try {
      const userId = localStorage.getItem("userId");

      await api.post("/seats/hold", {
        seatId,
        userId
      });

      socket.emit("seat-held", { seatId, userId });

      // pass seatId to checkout
      navigate(`/checkout?seatId=${seatId}`);
    } catch (err) {
      alert(err.response?.data?.error || "Seat unavailable ❌");
    }
  };

  return (
    <div className="show-grid">
      {seats.map(seat => (
        <button
          key={seat._id}
          className="book-btn"
          style={{
            background:
              seat.status === "BOOKED"
                ? "#ff4d4d"
                : seat.status === "HOLD"
                ? "#ffc107"
                : "#28a745"
          }}
          disabled={seat.status !== "AVAILABLE"}
          onClick={() => selectSeat(seat._id)}
        >
          {seat.seatNumber} 🎟️
        </button>
      ))}
    </div>
  );
}
