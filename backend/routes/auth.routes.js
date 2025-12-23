const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/login", async (req, res) => {
  const { email, name } = req.body;

  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({ name, email });
  }

  res.json({
    message: "✅ Login successful",
    userId: user._id
  });
});

module.exports = router;
