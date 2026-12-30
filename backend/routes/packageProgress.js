 

const express = require("express");
const router = express.Router();

const PackageSubscription = require("../models/PackageSubscription");
const { updatePackageProgress } = require("../services/packageProgress");
const auth = require("../middleware/authMiddleware");

// JWT se logged-in user ka numeric userId lena.
function getLoggedInUserId(req) {
  const rawUserId = req.user?.userId ?? req.user?.id;

  if (
    rawUserId === undefined ||
    rawUserId === null ||
    rawUserId === ""
  ) {
    return null;
  }

  const userId = Number(rawUserId);

  return Number.isSafeInteger(userId) && userId > 0
    ? userId
    : null;
}

// Stage response ko consistent format mein bhejna.
function formatStages(stages) {
  if (!Array.isArray(stages)) {
    return [];
  }

  return stages.map((stage) => {
    const stageData =
      typeof stage?.toObject === "function"
        ? stage.toObject()
        : stage;

    return {
      ...stageData,

      stageNumber: stageData.stageNumber,
      durationDays: stageData.durationDays,
      status: stageData.status,

      startedAt: stageData.startedAt ?? null,
      endsAt: stageData.endsAt ?? null,
      completedAt: stageData.completedAt ?? null,

      // Stage earning details.
      earningAmount: Number(stageData.earningAmount || 0),
      earningStatus:
        stageData.earningStatus || "NOT_RECORDED",
      earningRecordedAt:
        stageData.earningRecordedAt ?? null,
    };
  });
}

// Package response formatter.
function formatPackage(pkg) {
  return {
    id: pkg._id,
    packageAmount: pkg.packageAmount,
    purchaseType: pkg.purchaseType,
    cycleNumber: pkg.cycleNumber,
    status: pkg.status,

    purchasedAt: pkg.purchasedAt,
    activatedAt: pkg.activatedAt,
    completedAt: pkg.completedAt,

    currentStage: pkg.currentStage || 1,
    stages: formatStages(pkg.stages),

    accountingCapAmount: pkg.accountingCapAmount,
    recordedActivityAmount: pkg.recordedActivityAmount,
  };
}

// GET /api/package-progress
router.get("/", auth, async (req, res) => {
  try {
    const loggedInUserId = getLoggedInUserId(req);

    if (loggedInUserId === null) {
      return res.status(401).json({
        success: false,
        message: "Valid numeric user ID not found",
      });
    }

    const packages = await PackageSubscription.find({
      userId: loggedInUserId,
    }).sort({ purchasedAt: -1 });

    return res.json({
      success: true,
      packages: packages.map(formatPackage),
    });
  } catch (error) {
    console.error("Package progress fetch error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch package progress",
    });
  }
});

// POST /api/package-progress/:subscriptionId/refresh
router.post("/:subscriptionId/refresh", auth, async (req, res) => {
  try {
    const loggedInUserId = getLoggedInUserId(req);

    if (loggedInUserId === null) {
      return res.status(401).json({
        success: false,
        message: "Valid numeric user ID not found",
      });
    }

    // Verify package belongs to logged-in user.
    const subscription = await PackageSubscription.findOne({
      _id: req.params.subscriptionId,
      userId: loggedInUserId,
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Package not found",
      });
    }
 
    const updated = await updatePackageProgress(
  subscription._id
);

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Package progress not found",
      });
    }

    return res.json({
      success: true,
      message: "Package progress refreshed",
      package: formatPackage(updated),
    });
  } catch (error) {
    console.error("Package progress refresh error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to refresh package progress",
    });
  }
});

module.exports = router;
