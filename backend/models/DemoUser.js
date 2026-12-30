
const mongoose = require("mongoose");

const demoUserSchema = new mongoose.Schema({
  demoCode: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  name: {
    type: String,
    default: "Demo User"
  },
  country: {
    type: String,
    default: "India"
  },
  packageAmount: {
    type: Number,
    default: 30
  },
  isDemo: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("DemoUser", demoUserSchema);
