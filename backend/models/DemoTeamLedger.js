
const mongoose = require("mongoose");

const demoTeamLedgerSchema = new mongoose.Schema({
    ancestorUserId: {
        type: Number,
        required: true,
        index: true
    },

    demoCode: {
        type: String,
        required: true
    },

    counted: {
        type: Boolean,
        default: true
    },

    countedAt: {
        type: Date,
        default: Date.now
    }

}, { timestamps: true });

demoTeamLedgerSchema.index(
    {
        ancestorUserId: 1,
        demoCode: 1
    },
    { unique: true }
);

module.exports = mongoose.model(
    "DemoTeamLedger",
    demoTeamLedgerSchema
);
