// routes/analyticsRoutes.js
import express from "express";
import Complaint from "../models/Complaint.js";

const router = express.Router();

router.get("/overview", async (req, res) => {
  try {
    const totalComplaints = await Complaint.countDocuments();
    const pending = await Complaint.countDocuments({ status: "pending" });
    const inProgress = await Complaint.countDocuments({ status: "in-progress" });
    const resolved = await Complaint.countDocuments({ status: "resolved" });

    res.json({
      totalComplaints,
      pending,
      inProgress,
      resolved,
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch analytics", error: err.message });
  }
});

export default router;
