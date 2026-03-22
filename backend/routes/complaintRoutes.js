// backend/routes/complaintRoutes.js
import express from "express";
import multer from "multer";
import path from "path";
import Complaint from "../Models/Complain.js"; // 👈 yaha ka path/naam tumhare model ke hisaab se

const router = express.Router();

/* ---------- MULTER CONFIG (image upload) ---------- */

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/complaints");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9) + ext;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
});

/* ---------- Complaint WITH image ---------- */

router.post("/with-image", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    const imagePath = req.file.path;

    const {
      userName,
      location,
      wardNumber,
      description,
      priority = "medium",
      autoDetectedWasteLabel,
      wasteType = "unknown",
    } = req.body;

    const complaint = new Complaint({
      userName,
      location,
      wardNumber,
      description,
      priority,
      imagePath,
      autoDetectedWasteLabel,
      wasteType,
    });

    const saved = await complaint.save();

    res.status(201).json({
      message: "Complaint created (AI label from frontend)",
      complaint: saved,
    });
  } catch (err) {
    console.error("Error creating complaint with image:", err);
    res.status(500).json({
      message: "Failed to create complaint with image",
      error: err.message,
    });
  }
});

/* ---------- GET / PATCH / DELETE ---------- */

router.get("/", async (req, res) => {
  try {
    const { status, wardNumber, userName } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (wardNumber) filter.wardNumber = wardNumber;
    if (userName) filter.userName = userName;

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch complaints", error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }
    res.json(complaint);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching complaint", error: err.message });
  }
});

router.patch("/:id/status", async (req, res) => {
  try {
    const { status, assignedTo } = req.body;

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status, assignedTo },
      { new: true }
    );

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.json(complaint);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error updating status", error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Complaint.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Complaint not found" });
    }
    res.json({ message: "Complaint deleted successfully" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error deleting complaint", error: err.message });
  }
});

export default router;
