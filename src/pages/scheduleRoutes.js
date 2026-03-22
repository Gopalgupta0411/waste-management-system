// routes/scheduleRoutes.js
import express from "express";
import Schedule from "../models/Schedule.js";

const router = express.Router();

// Create new schedule
router.post("/", async (req, res) => {
  try {
    const schedule = new Schedule(req.body);
    const saved = await schedule.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: "Failed to create schedule", error: err.message });
  }
});

// Get all schedules
router.get("/", async (req, res) => {
  try {
    const schedules = await Schedule.find().sort({ nextSanitizationDate: 1 });
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch schedules", error: err.message });
  }
});

// Update a schedule (e.g., mark last sanitized date)
router.patch("/:id", async (req, res) => {
  try {
    const updated = await Schedule.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ message: "Schedule not found" });
    }
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Failed to update schedule", error: err.message });
  }
});

export default router;
