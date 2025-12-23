import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Shows() {
  const [shows, setShows] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/shows").then(res => setShows(res.data));
  }, []);

  return (
    <div className="show-list">
      <h2>🎭 Available Shows</h2>

      {shows.map(show => (
        <div key={show._id} className="show-card">
          <h3>{show.movieName}</h3>
          <p>🏛 {show.theatre}</p>
          <p>💰 ₹{show.price}</p>

          <button
            className="book-btn"
            onClick={() => navigate(`/seats/${show._id}`)}
          >
            Select Seats 🎟️
          </button>
        </div>
      ))}
    </div>
  );
}
