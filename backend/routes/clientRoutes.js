// backend/routes/clientRoutes.js
const express = require("express");
const Client = require("../models/Client");
const router = express.Router();

// GET /api/clients
router.get("/", async (req, res) => {
  try {
    const clients = await Client.find().sort({ createdAt: -1 });
    res.json(clients);
  } catch (err) {
    res.status(500).json({ message: "Error fetching clients" });
  }
});

// POST /api/clients
router.post("/", async (req, res) => {
  try {
    const client = await Client.create(req.body);
    res.status(201).json(client);
  } catch (err) {
    res.status(400).json({ message: "Error creating client" });
  }
});

module.exports = router;
