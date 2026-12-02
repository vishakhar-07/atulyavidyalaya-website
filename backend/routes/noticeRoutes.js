const express = require("express");
const router = express.Router();

const Notice = require("../models/Notice");

// Get all active notices
router.get("/", async (req, res) => {
  try {
    const notices = await Notice.find({ isActive: true })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      notices,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch notices",
    });
  }
});

module.exports = router;