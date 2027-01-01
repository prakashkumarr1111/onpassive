const mongoose = require("mongoose");

const UsdtMonitorStateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  lastScannedBlock: {
    type: Number,
    required: true
  }
}, { timestamps: true });

module.exports =
  mongoose.models.UsdtMonitorState ||
  mongoose.model("UsdtMonitorState", UsdtMonitorStateSchema);