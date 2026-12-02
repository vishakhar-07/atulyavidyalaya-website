const express = require("express");
const router = express.Router();

const SchoolInfo = require("../models/SchoolInfo");

// Get school information
router.get("/", async (req, res) => {
  try {
    const school = await SchoolInfo.findOne();

    if (!school) {
      return res.status(404).json({
        success: false,
        message: "School information not found",
      });
    }

    res.status(200).json({
      success: true,
      school,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch school information",
    });
  }
});

module.exports = router;