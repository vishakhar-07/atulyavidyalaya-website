const express = require("express");
const router = express.Router();

const Gallery = require("../models/Gallery");

// Get all active gallery images
router.get("/", async (req, res) => {
  try {
    const images = await Gallery.find({ isActive: true })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      images,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch gallery images",
    });
  }
});

module.exports = router;