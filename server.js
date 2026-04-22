require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const { rateLimiter, requestLogger } = require("./middleware");

const schemesRouter = require("./routes/schemes");
const chatRouter = require("./routes/chat");

const app = express();
const PORT = process.env.PORT || 5000;

// ── MIDDLEWARE ──────────────────────────────────────────
app.use(cors({
  origin: process.env.CORS_ORIGIN || "*",
  methods: ["GET", "POST"],
}));
app.use(express.json());
app.use(requestLogger);
app.use(rateLimiter);

// ── API ROUTES ──────────────────────────────────────────
app.use("/api/schemes", schemesRouter);
app.use("/api/chat", chatRouter);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "YojanaBot API is running 🇮🇳", uptime: process.uptime() });
});

// ── SERVE FRONTEND (Production) ─────────────────────────
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/public")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/public/index.html"));
  });
}

// ── 404 HANDLER ─────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// ── ERROR HANDLER ───────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Internal server error" });
});

// ── START ────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ YojanaBot API running on http://localhost:${PORT}`);
  console.log(`   Environment: ${process.env.NODE_ENV || "development"}`);
});

module.exports = app;
