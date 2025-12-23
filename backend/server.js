const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
require("dotenv").config();

const connectDB = require("./config/db");
const redisClient = require("./config/redis");

// Routes
const showRoutes = require("./routes/show.routes");
const bookingRoutes = require("./routes/booking.routes");
const authRoutes = require("./routes/auth.routes");
const seatRoutes = require("./routes/seat.routes");

// Socket handler
const socketHandler = require("./sockets/socket");

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("🎬 BookMyShow Backend Running");
});

// Create HTTP server
const server = http.createServer(app);

// Attach Socket.IO
const io = new Server(server, {
  cors: { origin: "*" }
});

// Initialize sockets
socketHandler(io);

// 🔥 VERY IMPORTANT — inject io into every request
app.use((req, res, next) => {
  req.io = io;
  next();
});

// API routes
app.use("/api/shows", showRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/seats", seatRoutes);

// Start server after DB + Redis connect
const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await connectDB();
    await redisClient.connect();

    console.log("✅ MongoDB Connected");
    console.log("✅ Redis Connected");

    server.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Startup failed", error);
    process.exit(1);
  }
})();
