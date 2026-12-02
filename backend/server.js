
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

// Routes
const noticeRoutes = require("./routes/noticeRoutes");
const galleryRoutes = require("./routes/galleryRoutes");
const schoolRoutes = require("./routes/SchoolRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Atulya Vidhyalaya API is running!",
  });
});

// API Routes
app.use("/api/notices", noticeRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/school", schoolRoutes);
app.use("/api/enquiries", enquiryRoutes);

// Admin API disabled (No Admin Panel currently)

const PORT = process.env.PORT || 7000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
