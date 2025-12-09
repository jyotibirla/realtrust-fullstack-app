// backend/routes/contactRoutes.js
const express = require("express");
const Contact = require("../models/Contact");
const router = express.Router();

// GET /api/contacts
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: "Error fetching contacts" });
  }
});

// POST /api/contacts
router.post("/", async (req, res) => {
  try {
    const contact = await Contact.create(req.body);
    res.status(201).json(contact);
  } catch (err) {
    res.status(400).json({ message: "Error creating contact" });
  }
});

module.exports = router;
