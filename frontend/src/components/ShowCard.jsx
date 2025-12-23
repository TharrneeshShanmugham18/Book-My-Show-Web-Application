export default function ShowCard({ title, emoji }) {
  return (
    <div className="show-card">
      <div className="poster">{emoji}</div>
      <h3>{title}</h3>
      <button className="book-btn">Book Now 🎉</button>
    </div>
  );
}
