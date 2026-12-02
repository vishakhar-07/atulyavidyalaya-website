const mongoose = require("mongoose");

const schoolInfoSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    address: String,
    phone: String,
    email: String,
    established: Number,
    principal: String,
    directors: [String],
    classes: String,
    medium: String,
    schoolTiming: String,
    tagline: String,
    about: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("SchoolInfo", schoolInfoSchema);