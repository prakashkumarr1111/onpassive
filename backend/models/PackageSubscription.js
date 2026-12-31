
const mongoose = require("mongoose");

const {
  PACKAGES,
  LEVELS
} = require("../config/packageConfig");

// ============================================
// LEVEL PROGRESS SCHEMA
// ============================================

const levelProgressSchema = new mongoose.Schema({

  level: {
    type: Number,
    required: true,
    min: 1,
    max: 25
  },

  requiredDirects: {
    type: Number,
    default: 0,
    min: 0
  },

  requiredDirectPackageAmount: {
    type: Number,
    default: null,
    enum: [15, 35, 75, 200, null]
  },

  requiredTeam: {
    type: Number,
    required: true,
    min: 0
  },

  currentTeam: {
    type: Number,
    default: 0,
    min: 0
  },

  currentDirects: {
    type: Number,
    default: 0,
    min: 0
  },

  teamQualified: {
    type: Boolean,
    default: false
  },

  directsQualified: {
    type: Boolean,
    default: false
  },

  qualified: {
    type: Boolean,
    default: false
  },

  qualifiedAt: {
    type: Date,
    default: null
  },

  payoutStartedAt: {
    type: Date,
    default: null
  },

  payoutDays: {
    type: Number,
    required: true,
    min: 1
  },

  payoutDaysCompleted: {
    type: Number,
    default: 0,
    min: 0
  },
  

  totalIncome: {
    type: Number,
    required: true,
    min: 0
  },

  dailyIncome: {
    type: Number,
    required: true,
    min: 0
  },

  totalPaid: {
    type: Number,
    default: 0,
    min: 0
  },

  lastPayoutDate: {
    type: String,
    default: null
  },

  completedAt: {
    type: Date,
    default: null
  }

}, {
  _id: false
});

// ============================================
// PACKAGE SUBSCRIPTION SCHEMA
// ============================================

const packageSubscriptionSchema = new mongoose.Schema({

  userId: {
    type: Number,
    required: true,
    index: true
  },

  packageAmount: {
    type: Number,
    required: true,
    enum: Object.keys(PACKAGES).map(Number)
  },

  packageName: {
    type: String,
    required: true,
    enum: [
      "Silver",
      "Gold",
      "Ruby",
      "Diamond"
    ]
  },

  purchaseType: {
    type: String,
    required: true,
    enum: [
      "FIRST_PURCHASE",
      "UPGRADE"
    ]
  },

  cycleNumber: {
    type: Number,
    required: true,
    min: 1
  },

  status: {
    type: String,
    enum: [
      "PENDING",
      "ACTIVE",
      "COMPLETED",
      "CANCELLED"
    ],
    default: "PENDING",
    index: true
  },

  purchasedAt: {
    type: Date,
    default: Date.now
  },

  activatedAt: {
    type: Date,
    default: null
  },

  completedAt: {
    type: Date,
    default: null
  },

  transactionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Transaction",
    default: null
  },

  // ============================================
  // PACKAGE LEVEL RANGE
  // ============================================

  minimumLevel: {
    type: Number,
    required: true,
    min: 1,
    max: 25
  },

  maximumLevel: {
    type: Number,
    required: true,
    min: 1,
    max: 25
  },

  // ============================================
  // LEVEL PROGRESS
  // ============================================

  levels: {
    type: [levelProgressSchema],
    default: []
  },
 

  // ============================================
  // ACCOUNTING
  // ============================================

  totalIncome: {
    type: Number,
    default: 0,
    min: 0
  },

  totalPaid: {
    type: Number,
    default: 0,
    min: 0
  },

  withdrawnAmount: {
    type: Number,
    default: 0,
    min: 0
  },

  // ============================================
  // NOTES
  // ============================================

  notes: {
    type: String,
    default: "",
    maxlength: 500
  }

}, {
  timestamps: true
});

// ============================================
// INITIALIZE LEVELS ON NEW SUBSCRIPTION
// ============================================

// ============================================
// INITIALIZE LEVELS ON NEW SUBSCRIPTION
// ============================================

packageSubscriptionSchema.pre("validate", function () {

  const packageConfig = PACKAGES[this.packageAmount];

  if (!packageConfig) {
    throw new Error("Invalid package amount.");
  }

  this.packageName = packageConfig.name;

  this.minimumLevel = packageConfig.minLevel;
  this.maximumLevel = packageConfig.maxLevel;

  if (!this.levels || this.levels.length === 0) {

    this.levels = LEVELS
      .filter(item =>
        item.level >= packageConfig.minLevel &&
        item.level <= packageConfig.maxLevel
      )
      .map(item => {

        const dailyIncome =
          item.income / item.payoutDays;

        return {
          level: item.level,

          requiredDirects: item.requiredDirects,

          requiredDirectPackageAmount:
            item.directPackageAmount,

          requiredTeam: item.requiredTeam,

          currentTeam: 0,

          currentDirects: 0,

          teamQualified: false,

          directsQualified: false,

          qualified: false,

          qualifiedAt: null,

          payoutStartedAt: null,

          payoutDays: item.payoutDays,

          payoutDaysCompleted: 0,

          totalIncome: item.income,

          dailyIncome,

          totalPaid: 0,

          lastPayoutDate: null,

          completedAt: null
        };
      });
  }

});
// ============================================
// INDEXES
// ============================================

packageSubscriptionSchema.index({
  userId: 1,
  purchasedAt: -1
});

packageSubscriptionSchema.index(
  {
    userId: 1,
    packageAmount: 1,
    cycleNumber: 1
  },
  {
    unique: true
  }
);

packageSubscriptionSchema.index({
  status: 1,
  activatedAt: 1
});

packageSubscriptionSchema.index({
  userId: 1,
  status: 1,
  packageAmount: 1
});

// ============================================
// MODEL
// ============================================

const PackageSubscription = mongoose.model(
  "PackageSubscription",
  packageSubscriptionSchema
);

module.exports = PackageSubscription;
