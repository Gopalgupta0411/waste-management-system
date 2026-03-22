// backend/routes/chatRoutes.js
import express from "express";

const router = express.Router();

// Simple rule-based chatbot (demo)
router.post("/", (req, res) => {
  const { message = "" } = req.body || {};
  const text = message.toLowerCase();

  let reply = "Thanks for your message! Our team will get back to you soon.";

  if (text.includes("complaint") || text.includes("garbage") || text.includes("waste")) {
    reply =
      "You can submit a detailed complaint in the 'Complaint & Report' section. Please share location, ward no. and a photo of the issue.";
  } else if (text.includes("hello") || text.includes("hi")) {
    reply = "Hello 👋! How can I help you regarding waste management or complaints?";
  } else if (text.includes("pickup") || text.includes("collection")) {
    reply =
      "Waste pickup is usually done every morning. If your area was missed, please raise a complaint with location details.";
  } else if (text.includes("recycle") || text.includes("segregation")) {
    reply =
      "Please separate dry waste (plastic, paper, metal) and wet waste (food, vegetables) in different bins for better recycling.";
  }

  return res.json({ reply });
});

export default router;
