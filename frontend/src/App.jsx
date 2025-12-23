import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Shows from "./pages/Shows";
import SeatSelection from "./pages/SeatSelection";
import Checkout from "./pages/Checkout";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shows" element={<Shows />} />
      <Route path="/seats/:showId" element={<SeatSelection />} />
      <Route path="/checkout" element={<Checkout />} />
    </Routes>
  );
}
