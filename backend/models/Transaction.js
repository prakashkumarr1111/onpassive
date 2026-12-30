
const mongoose = require("mongoose");

// ============================================
// TRANSACTION TYPES
// ============================================

const TRANSACTION_TYPES = [
  "topup",
  "package_upgrade",
  "direct_income",
  "level_income",
  "leader_bonus",
  "stage_income",
  "stage_withdrawal",
  "withdrawal",
  "deposit",
  "transfer",
  "transfer_received",
  "refund",
  "reversal",
  "admin_credit",
  "admin_debit"
];

// ============================================
// TRANSACTION SCHEMA
// ============================================

const transactionSchema = new mongoose.Schema(
  {

    // ============================================
    // USER
    // ============================================

    userId: {
      type: Number,
      required: true,
      index: true
    },

    // ============================================
    // TRANSACTION TYPE
    // ============================================

    type: {
      type: String,
      required: true,
      index: true
    },

    source: {
      type: String,
      default: null,
      index: true
    },

    // ============================================
    // AMOUNTS
    // ============================================

    amount: {
      type: mongoose.Schema.Types.Decimal128,
      required: true
    },

    grossAmount: {
      type: mongoose.Schema.Types.Decimal128,
      default: 0
    },

    fee: {
      type: mongoose.Schema.Types.Decimal128,
      default: 0
    },

    netAmount: {
      type: mongoose.Schema.Types.Decimal128,
      default: 0
    },

    walletBalance: {
      type: mongoose.Schema.Types.Decimal128,
      default: 0
    },

    // ============================================
    // USER REFERENCES
    // ============================================

    fromUserId: {
      type: Number,
      default: null,
      index: true
    },

    toUserId: {
      type: Number,
      default: null,
      index: true
    },

    // ============================================
    // PACKAGE DETAILS
    // ============================================

    package: {
      type: Number,
      enum: [15, 35, 75, 200, null],
      default: null
    },

    packageName: {
      type: String,
      enum: [
        "Silver",
        "Gold",
        "Ruby",
        "Diamond",
        null
      ],
      default: null
    },

    subscriptionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PackageSubscription",
      default: null,
      index: true
    },

    // ============================================
    // STAGE DETAILS
    // ============================================

    stageNumber: {
      type: Number,
      default: null,
      min: 1,
      max: 14
    },

    // ============================================
    // COMMISSION DETAILS
    // ============================================

    level: {
      type: Number,
      default: null,
      min: 1,
      max: 25
    },

    commissionRate: {
      type: Number,
      default: null,
      min: 0,
      max: 100
    },

    commissionType: {
      type: String,
      enum: [
        "DIRECT",
        "LEVEL",
        "NEAREST_LEADER",
        null
      ],
      default: null
    },

    // ============================================
    // IDEMPOTENCY
    // ============================================

    idempotencyKey: {
      type: String,
      default: null
    },

    // ============================================
    // PLAN
    // ============================================

    plan: {
      type: String,
      default: "USDT Package System"
    },

    // ============================================
    // DESCRIPTION
    // ============================================

    description: {
      type: String,
      default: ""
    },

    // ============================================
    // BLOCKCHAIN DETAILS
    // ============================================

    txHash: {
      type: String,
      default: null
    },

    fromAddress: {
      type: String,
      default: null
    },

    toAddress: {
      type: String,
      default: null
    },

    // ============================================
    // ADMIN
    // ============================================

    adminNote: {
      type: String,
      default: null
    },

    // ============================================
    // STATUS
    // ============================================

    status: {
      type: String,
      default: "completed",
      index: true
    },

    // ============================================
    // DATE
    // ============================================

    date: {
      type: Date,
      default: Date.now,
      index: true
    },

    // ============================================
    // REVERSAL
    // ============================================

    reversed: {
      type: Boolean,
      default: false,
      index: true
    },

    reversedAt: {
      type: Date,
      default: null
    },

    reversalReason: {
      type: String,
      default: ""
    },

    relatedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transaction",
      default: null
    }

  },
  {
    timestamps: true,

    toJSON: {
      getters: true,
      virtuals: true
    },

    toObject: {
      getters: true,
      virtuals: true
    }
  }
);

// ============================================
// INDEXES
// ============================================

// User transaction history
transactionSchema.index({
  userId: 1,
  date: -1
});

// Latest transactions
transactionSchema.index({
  createdAt: -1
});

// Transaction type history
transactionSchema.index({
  type: 1,
  createdAt: -1
});

// Package subscription history
transactionSchema.index({
  userId: 1,
  subscriptionId: 1,
  date: -1
});

// Stage withdrawal lookup
transactionSchema.index({
  userId: 1,
  source: 1,
  subscriptionId: 1,
  stageNumber: 1,
  status: 1
});

// Commission history
transactionSchema.index({
  userId: 1,
  commissionType: 1,
  level: 1,
  date: -1
});

// Source history
transactionSchema.index({
  userId: 1,
  source: 1,
  date: -1
});

// ============================================
// IDEMPOTENCY PROTECTION
// ============================================

transactionSchema.index(
  {
    idempotencyKey: 1
  },
  {
    unique: true,

    partialFilterExpression: {
      idempotencyKey: {
        $type: "string"
      }
    }
  }
);

// ============================================
// DECIMAL128 CONVERSION
// ============================================

const transformAmount = (doc, ret) => {

  const decimalFields = [
    "amount",
    "grossAmount",
    "fee",
    "netAmount",
    "walletBalance"
  ];

  for (const field of decimalFields) {

    if (
      ret[field] !== undefined &&
      ret[field] !== null
    ) {

      ret[field] =
        Number(ret[field].toString()) || 0;

    }
  }

  return ret;
};

// ============================================
// JSON TRANSFORM
// ============================================

transactionSchema.set("toJSON", {
  transform: transformAmount
});

transactionSchema.set("toObject", {
  transform: transformAmount
});

// ============================================
// MODEL
// ============================================

const Transaction = mongoose.model(
  "Transaction",
  transactionSchema
);

module.exports = Transaction;

// ============================================
// EXPORT CONSTANTS
// ============================================

module.exports.TRANSACTION_TYPES =
  TRANSACTION_TYPES;
