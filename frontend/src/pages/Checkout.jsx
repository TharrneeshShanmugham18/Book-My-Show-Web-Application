import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../services/api";

export default function Checkout() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const seatId = params.get("seatId");
  const userId = localStorage.getItem("userId");

  const handlePayment = async () => {
    try {
      await api.post("/bookings", {
        seatId,
        userId
      });

      alert("🎉 Booking Confirmed!");
      navigate("/");
    } catch (err) {
      alert("❌ Payment failed or seat expired");
      console.error(err);
    }
  };

  return (
    <div className="banner">
      <h1>💳 Checkout</h1>
      <p>Complete payment within 1 minute ⏳</p>

      <button className="cta-btn" onClick={handlePayment}>
        Pay & Confirm 🎉
      </button>
    </div>
  );
}
