 


const express = require("express");
const router = express.Router();

const User = require("../models/User");
const DemoCounter = require("../models/DemoCounter");
const FakeUser = require("../models/FakeUser");
const DemoUser = require("../models/DemoUser");
const UserJoinBaseline = require("../models/UserJoinBaseline");
const auth = require("../middleware/authMiddleware");
const PackageSubscription = require("../models/PackageSubscription");
// Community statistics
// router.get("/stats", auth, async (req, res) => {
//   try {
//     const [totalRealUsers, demo, activeDownline] = await Promise.all([
//       User.countDocuments({}),
//       DemoCounter.findOne({ name: "community" }).lean(),
//       User.countDocuments({ isToppedUp: true })
//     ]);

//     const demoUsers = demo?.demoUsers || 0;

//     return res.json({
//       success: true,
//       data: {
//         totalRealUsers,
//         demoUsers,
//         totalCommunity: totalRealUsers + demoUsers,
//         activeDownline,
//         demoEnabled: demo?.enabled || false
//       }
//     });
//   } catch (error) {
//     console.error("Community Stats Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Failed to fetch community statistics"
//     });
//   }
// });


router.get("/stats", auth, async (req, res) => {
  try {
    const [
      totalRealUsers,
      totalActiveFakeUsers,
      totalDemoUsers,
      demo,
      activeDownline
    ] = await Promise.all([
      User.countDocuments({}),

      FakeUser.countDocuments({
        isToppedUp: true,
        topUpAmount: { $gt: 0 }
      }),

      // Count actual DEMO users created by demoUserCron
      DemoUser.countDocuments({
        isDemo: true
      }),

      DemoCounter.findOne({
        name: "community"
      }).lean(),

      User.countDocuments({
        isToppedUp: true
      })
    ]);

    // DemoCounter is kept separate; it is not added again
    // because actual DemoUser records are counted above.
    const demoUsers = totalDemoUsers;

    const totalCommunity =
      totalRealUsers +
      totalActiveFakeUsers +
      totalDemoUsers;

    return res.json({
      success: true,
      data: {
        totalRealUsers,
        totalActiveFakeUsers,
        demoUsers,
        totalCommunity,
        activeDownline,
        demoEnabled: demo?.enabled || false
      }
    });

  } catch (error) {
    console.error("Community Stats Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch community statistics"
    });
  }
});


// ==========================================
// USER JOIN BASELINE - WHEN YOU JOINED
// ==========================================
// ==========================================
// USER JOIN BASELINE - AUTO SAVE ON FIRST VISIT
// ==========================================

router.get("/join-baseline", auth, async (req, res) => {
  try {
    const userId = Number(req.user?.userId);

    if (!Number.isFinite(userId)) {
      return res.status(401).json({
        success: false,
        message: "User authentication required"
      });
    }

    // 1. Check whether user has an ACTIVE package
    const activePackage = await PackageSubscription.findOne({
      userId,
      status: "ACTIVE"
    })
      .sort({ activatedAt: 1 })
      .select("userId status activatedAt packageAmount")
      .lean();

    // No active package = no baseline creation or display
    if (!activePackage) {
      return res.status(403).json({
        success: false,
        message: "Your package is not active yet. Baseline will be available after package activation."
      });
    }

    // 2. Check previously saved baseline
    let baseline = await UserJoinBaseline.findOne({
      userId
    }).lean();

    // Existing baseline remains permanently unchanged
    if (baseline) {
      return res.status(200).json({
        success: true,
        alreadySaved: true,
        data: {
          baselineCount: baseline.baselineCount,
          totalDisplayedUsersAtJoin:
            baseline.totalDisplayedUsersAtJoin,
          globalTeamCountAtJoin:
            baseline.globalTeamCountAtJoin,
          capturedAt: baseline.capturedAt
        }
      });
    }

    // 3. Get user information
    const user = await User.findOne({ userId })
      .select("userId globalTeamCount")
      .lean();

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User account not found"
      });
    }

    // 4. Calculate community count
    const [
      realUsers,
      activeFakeUsers,
      demoUsers
    ] = await Promise.all([
      User.countDocuments({}),

      FakeUser.countDocuments({
        isToppedUp: true,
        topUpAmount: { $gt: 0 }
      }),

      DemoUser.countDocuments({
        isDemo: true
      })
    ]);

    const totalDisplayedUsers =
      100 + realUsers + activeFakeUsers + demoUsers;

    const globalTeamCount = Math.max(
      0,
      Number(user.globalTeamCount) || 0
    );

    const baselineCount = Math.max(
      0,
      totalDisplayedUsers - globalTeamCount
    );

    // 5. Save baseline only once
    try {
      baseline = await UserJoinBaseline.findOneAndUpdate(
        { userId },
        {
          $setOnInsert: {
            userId,
            totalDisplayedUsersAtJoin: totalDisplayedUsers,
            globalTeamCountAtJoin: globalTeamCount,
            baselineCount,
            capturedAt: new Date()
          }
        },
        {
          upsert: true,
  returnDocument: "after",
          setDefaultsOnInsert: true
        }
      ).lean();

    } catch (saveError) {
      if (saveError.code === 11000) {
        baseline = await UserJoinBaseline.findOne({
          userId
        }).lean();
      } else {
        throw saveError;
      }
    }

    if (!baseline) {
      throw new Error("Unable to save user baseline");
    }

    console.log("JOIN BASELINE SAVED:", {
      userId,
      packageActivatedAt: activePackage.activatedAt,
      baselineCount: baseline.baselineCount
    });

    return res.status(200).json({
      success: true,
      alreadySaved: false,
      data: {
        baselineCount: baseline.baselineCount,
        totalDisplayedUsersAtJoin:
          baseline.totalDisplayedUsersAtJoin,
        globalTeamCountAtJoin:
          baseline.globalTeamCountAtJoin,
        capturedAt: baseline.capturedAt
      }
    });

  } catch (error) {
    console.error("JOIN BASELINE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load or save join baseline"
    });
  }
});


// Global real + demo users list
// Is route ko abhi unchanged rakho.

// Global real + demo users list
router.get("/global-list", async (req, res) => {
  try {
    const realUsers = await User.find({ isToppedUp: true })
      .select("userId name country topUpDate createdAt topUpAmount updatedAt")
      .sort({ topUpDate: -1 })
      .limit(100)
      .lean();

    const formattedReal = realUsers.map((u) => ({
      userId: u.userId,
      name: u.name,
      country: (u.country || "IN").toUpperCase(),
      date: u.topUpDate || u.createdAt,
      amount: u.topUpAmount || 30,
      isActive: true,
      type: "real"
    }));

    const fakeUsers = await FakeUser.find()
      .sort({ date: -1 })
      .limit(100)
      .lean();

    const formattedFake = fakeUsers.map((u) => ({
      userId: u.userId,
      name: u.name,
      country: (u.country || "IN").toUpperCase(),
      date: u.date,
      amount: u.topUpAmount || 30,
      isActive: true,
      type: "fake"
    }));

    const combinedList = [...formattedReal, ...formattedFake]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 100);

    return res.json({
      success: true,
      count: combinedList.length,
      data: combinedList
    });
  } catch (error) {
    console.error("Global List Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
});

module.exports = router;
