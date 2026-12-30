const mongoose = require("mongoose");

const schema = new mongoose.Schema({
    ancestorUserId: {
        type: Number,
        required: true
    },

    activatedUserId: {
        type: Number,
        required: true
    },

    memberType: {
        type: String,
        enum: ["REAL", "FAKE"],
        required: true
    },

    activatedAt: {
        type: Date,
        default: Date.now
    },

    counted: {
        type: Boolean,
        default: false
    },

    countedAt: {
        type: Date,
        default: null
    }
}, { timestamps: true });

schema.index(
    {
        ancestorUserId: 1,
        activatedUserId: 1,
        memberType: 1
    },
    { unique: true }
);

module.exports = mongoose.model("TeamActivationLedger", schema);