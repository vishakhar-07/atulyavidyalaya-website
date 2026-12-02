
const express = require("express");
const router = express.Router();

const Enquiry = require("../models/Enquiry");
const sendEnquiryEmail = require("../config/mailer");

router.post("/", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    // Validation
    if (!name?.trim() || !email?.trim() || !phone || !message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid email address",
      });
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid 10-digit phone number",
      });
    }

    // Save enquiry in MongoDB
    const enquiry = await Enquiry.create({
      name: name.trim(),
      email: email.trim(),
      phone,
      message: message.trim(),
    });

    // Send email in background
    sendEnquiryEmail(enquiry)
      .then(() => {
        console.log("Enquiry email sent successfully!");
      })
      .catch((emailError) => {
        console.error("Email sending failed:", emailError.message);
      });

    // Respond immediately after MongoDB save
    return res.status(201).json({
      success: true,
      message: "Your enquiry has been received successfully!",
    });

  } catch (error) {
    console.error("Enquiry Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to send your enquiry",
    });
  }
});

module.exports = router;
