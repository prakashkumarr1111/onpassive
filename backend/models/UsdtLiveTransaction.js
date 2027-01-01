const mongoose = require("mongoose");

const UsdtLiveTransactionSchema = new mongoose.Schema(
  {
    txHash: {
      type: String,
      required: true,
      lowercase: true
    },
    logIndex: {
      type: Number,
      required: true
    },
    from: {
      type: String,
      required: true,
      lowercase: true
    },
    to: {
      type: String,
      required: true,
      lowercase: true
    },
    amount: {
      type: Number,
      required: true
    },
    categories: [{
      type: String,
      enum: ["CENTRAL_WALLET", "USDT_15_35"]
    }],
    blockNumber: Number,
    transactionUrl: String,
    transactionDate: Date
  },
  { timestamps: true }
);

UsdtLiveTransactionSchema.index(
  { txHash: 1, logIndex: 1 },
  { unique: true }
);

module.exports = mongoose.model(
  "UsdtLiveTransaction",
  UsdtLiveTransactionSchema
);