// backend/routes/subscriberRoutes.js
const express = require("express");
const Subscriber = require("../models/Subscriber");
const router = express.Router();

// GET /api/subscribers
router.get("/", async (req, res) => {
  try {
    const subs = await Subscriber.find().sort({ createdAt: -1 });
    res.json(subs);
  } catch (err) {
    res.status(500).json({ message: "Error fetching subscribers" });
  }
});

// POST /api/subscribers
router.post("/", async (req, res) => {
  try {
    const existing = await Subscriber.findOne({ email: req.body.email });
    if (existing) {
      return res.status(400).json({ message: "Already subscribed" });
    }
    const sub = await Subscriber.create(req.body);
    res.status(201).json(sub);
  } catch (err) {
    res.status(400).json({ message: "Error subscribing" });
  }
});

module.exports = router;
