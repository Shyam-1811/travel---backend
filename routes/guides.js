// backend/routes/guides.js
const express = require("express");
const router = express.Router();
const Guide = require("../models/guide");

router.get("/", async (req, res) => {
  try {
    const guides = await Guide.find().limit(100);
    res.json(guides);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
