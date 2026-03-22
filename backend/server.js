import complaintRoutes from "./routes/complaintRoutes.js";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import nodemailer from "nodemailer";
import crypto from "crypto";
import net from "net";
//import OpenAI from "openai";
import multer from "multer";
import * as tf from "@tensorflow/tfjs";
import * as mobilenet from "@tensorflow-models/mobilenet";
import fs from "fs";

// server.js ya index.js





dotenv.config();
console.log("🔍 MONGO_URI loaded:", process.env.MONGO_URI ? "✅ Yes" : "❌ No");




// ✅ Initialize App
const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use("/api/complaints", complaintRoutes);

// ✅ MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.log("❌ MongoDB connection error:", err));

/* ------------------------------- USER SCHEMA ------------------------------- */
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  phone: String,
  address: String,
  city: String,
  pincode: String,
  role: { type: String, enum: ["Citizen", "Admin"], default: "Citizen" },
});
const User = mongoose.model("User", userSchema);

const resetTokens = {}; // temporary password reset store

/* --------------------------- AI WASTE DETECTION ---------------------------- */
const upload = multer({ dest: "uploads/" });
let model;

(async () => {
  console.log("🧠 Loading MobileNet model...");
  model = await mobilenet.load();
  console.log("✅ AI Waste Detection model loaded!");
})();

app.post("/api/detect-waste", upload.single("image"), async (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ message: "No image uploaded!" });

    const imageBuffer = fs.readFileSync(req.file.path);
    const imageBase64 = `data:image/jpeg;base64,${imageBuffer.toString("base64")}`;
    const img = new Image();
    img.src = imageBase64;

    const predictions = await model.classify(img);
    fs.unlinkSync(req.file.path);

    res.json({
      label: predictions[0].className,
      confidence: (predictions[0].probability * 100).toFixed(2) + "%",
    });
  } catch (error) {
    console.error("❌ AI Detection Error:", error);
    res
      .status(500)
      .json({ message: "AI detection failed", error: error.message });
  }
});

/* ------------------------------- AUTH ROUTES ------------------------------- */

// ✅ REGISTER
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password, phone, address, city, pincode, role } =
      req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).send({ message: "Email already registered!" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
      city,
      pincode,
      role,
    });

    await newUser.save();
    res.send({ message: "User registered successfully!" });
  } catch (error) {
    res.status(500).send({ message: "Error registering user", error });
  }
});

// ✅ LOGIN
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).send({ message: "User not found!" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).send({ message: "Incorrect password!" });

    res.send({ message: "Login successful!", user });
  } catch (error) {
    res.status(500).send({ message: "Login failed", error });
  }
});

// ✅ GET USERS
app.get("/api/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

/* -------------------------- PASSWORD RESET EMAIL -------------------------- */

app.post("/api/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).send({ message: "User not found!" });

    const token = crypto.randomBytes(20).toString("hex");
    resetTokens[token] = email;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const resetLink = `${process.env.BASE_URL}/reset-password/${token}`;
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Password Reset Link - Waste Management System",
      html: `
        <h3>Hello ${user.name || "User"},</h3>
        <p>Click the link below to reset your password:</p>
        <a href="${resetLink}" target="_blank">${resetLink}</a>
        <p>This link is valid for 10 minutes.</p>
      `,
    });

    res.send({ message: "Password reset email sent successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Error sending email", error });
  }
});

// ✅ RESET PASSWORD
app.post("/api/reset-password/:token", async (req, res) => {
  try {
    const { token } = req.params;
    const { newPassword } = req.body;
    const email = resetTokens[token];
    if (!email)
      return res.status(400).send({ message: "Invalid or expired token" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).send({ message: "User not found" });

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    delete resetTokens[token];
    res.send({ message: "Password reset successful!" });
  } catch (error) {
    res.status(500).send({ message: "Error resetting password", error });
  }
});

/* --------------------------- AI CHATBOT (HYBRID) --------------------------- */
//const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

/* --------------------------- SIMPLE CHATBOT (OFFLINE) --------------------------- */


app.post("/api/chat", (req, res) => {
  const { message = "" } = req.body || {};
  const lower = message.toLowerCase();

  let reply =
    "🤖 I’m your WasteSys Assistant. Ask me anything about waste management, complaints or cleanliness.";

  if (lower.includes("hello") || lower.includes("hi")) {
    reply =
      "Hello 👋! How can I help you regarding waste management or complaints?";
  } else if (
    lower.includes("complaint") ||
    lower.includes("garbage") ||
    lower.includes("dustbin") ||
    lower.includes("bin")
  ) {
    reply =
      "You can submit a detailed complaint in the 'Complaint & Report' section with location, ward number and a photo.";
  } else if (
    lower.includes("segregation") ||
    lower.includes("separate") ||
    lower.includes("recycle")
  ) {
    reply =
      "Please separate dry waste (plastic, paper, metal) and wet waste (food, kitchen waste) in different bins. ♻️";
  } else if (
    lower.includes("pickup") ||
    lower.includes("collection") ||
    lower.includes("truck")
  ) {
    reply =
      "Municipal pickup is usually done in the morning. If your area was missed, please raise a complaint with ward number and full address.";
  } else if (
    lower.includes("sanitization") ||
    lower.includes("clean") ||
    lower.includes("dengue") ||
    lower.includes("mosquito")
  ) {
    reply =
      "Keep your surroundings clean, avoid stagnant water, and if needed, request sanitization through the complaint section.";
  }

  return res.json({ reply });
});

/* ---------------------------- START SERVER ---------------------------- */
function findAvailablePort(startPort, callback) {
  const server = net.createServer();
  server.listen(startPort, () => {
    server.once("close", () => callback(startPort));
    server.close();
  });
  server.on("error", () => findAvailablePort(startPort + 1, callback));
}

const DEFAULT_PORT = process.env.PORT || 5002;
findAvailablePort(DEFAULT_PORT, (port) => {
  app.listen(port, () =>
    console.log(`🚀 Server running on port ${port}`)
  );
});
