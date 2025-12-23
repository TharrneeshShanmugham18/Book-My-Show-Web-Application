module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("🟢 User connected");

    socket.on("seat-held", ({ seatId }) => {
      io.emit("seat-update", {
        seatId,
        status: "HOLD"
      });
    });

    socket.on("disconnect", () => {
      console.log("🔴 User disconnected");
    });
  });
};
