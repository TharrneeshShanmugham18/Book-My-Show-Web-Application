import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Home() {
  const navigate = useNavigate();

  const login = async () => {
    const res = await api.post("/auth/login", {
      email: "test@bms.com",
      name: "Test User"
    });

    // 🔥 THIS IS THE MISSING PART
    localStorage.setItem("userId", res.data.userId);

    navigate("/shows");
  };

  return (
    <div className="banner">
      <h1>🎬 Welcome to BookMyShow</h1>
      <button className="cta-btn" onClick={login}>
        Login & Explore 🎟️
      </button>
    </div>
  );
}
