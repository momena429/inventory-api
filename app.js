const express = require("express");

const app = express();
app.use(express.json());

// Helper: a value is valid only if it is a non-negative whole number
function isNonNegativeInteger(value) {
  return Number.isInteger(value) && value >= 0;
}

// (a) Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
    message: "Inventory API is running",
    uptime: process.uptime(),
  });
});

// (b) Stock calculation endpoint
app.post("/stock", (req, res) => {
  const { quantity, sold } = req.body || {};

  if (!isNonNegativeInteger(quantity) || !isNonNegativeInteger(sold)) {
    return res.status(400).json({
      error: "quantity and sold must be non-negative integers",
    });
  }

  if (sold > quantity) {
    return res.status(400).json({
      error: "sold cannot be greater than quantity",
    });
  }

  return res.status(200).json({
    quantity,
    sold,
    remaining: quantity - sold,
  });
});

module.exports = app;
