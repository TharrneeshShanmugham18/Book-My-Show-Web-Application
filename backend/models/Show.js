const mongoose = require("mongoose");

const ShowSchema = new mongoose.Schema({
  movieName: String,
  theatre: String,
  showTime: Date,
  price: Number
});

module.exports = mongoose.model("Show", ShowSchema);
