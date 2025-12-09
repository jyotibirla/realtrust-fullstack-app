// backend/routes/projectRoutes.js
const express = require("express");
const Project = require("../models/Project");
const router = express.Router();

// GET /api/projects - sab projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: "Error fetching projects" });
  }
});

// POST /api/projects - naya project
router.post("/", async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ message: "Error creating project" });
  }
});

module.exports = router;
