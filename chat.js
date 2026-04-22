const express = require("express");
const router = express.Router();
const botResponses = require("../data/botResponses");

/**
 * POST /api/chat
 * Body: { message: string }
 * Returns a bot response based on keyword matching
 */
router.post("/", (req, res) => {
  const { message } = req.body;

  if (!message || typeof message !== "string") {
    return res.status(400).json({ success: false, message: "Invalid message" });
  }

  const lower = message.toLowerCase().trim();
  const matchedKey = Object.keys(botResponses).find(
    (key) => key !== "default" && lower.includes(key)
  );

  const response = botResponses[matchedKey] || botResponses["default"];

  res.json({
    success: true,
    data: {
      text: response.text,
      quick: response.quick || [],
    },
  });
});

/**
 * GET /api/chat/welcome
 * Returns the initial welcome message
 */
router.get("/welcome", (req, res) => {
  res.json({
    success: true,
    data: {
      text: "Namaste! 🙏 I am YojanaBot. I can help you find information about government schemes. What would you like to know?",
      quick: ["PM Kisan", "Ayushman Bharat", "Mudra Loan", "Housing Scheme", "Scholarship"],
    },
  });
});

module.exports = router;
