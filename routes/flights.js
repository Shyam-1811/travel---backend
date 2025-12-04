// backend/routes/flights.js
const express = require("express");
const router = express.Router();
const Flight = require("../models/flight");

// GET /api/flights?from=&to=&date=
router.get("/", async (req, res) => {
  try {
    const { from, to, date } = req.query;
    const q = {};
    if (from) q.from = new RegExp(from, "i");
    if (to) q.to = new RegExp(to, "i");
    if (date) {
      const d = new Date(date);
      const next = new Date(d);
      next.setDate(d.getDate() + 1);
      q.departure = { $gte: d, $lt: next };
    }
    const flights = await Flight.find(q).limit(50);
    res.json(flights);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
