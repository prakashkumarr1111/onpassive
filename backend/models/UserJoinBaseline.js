const mongoose = require("mongoose");

const userJoinBaselineSchema = new mongoose.Schema(
  {
    userId: {
      type: Number,
      required: true,
      unique: true,
      index: true
    },

    totalDisplayedUsersAtJoin: {
      type: Number,
      required: true,
      min: 0
    },

    globalTeamCountAtJoin: {
      type: Number,
      required: true,
      min: 0
    },

    baselineCount: {
      type: Number,
      required: true,
      min: 0
    },

    capturedAt: {
      type: Date,
      default: Date.now,
      immutable: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "UserJoinBaseline",
  userJoinBaselineSchema
);