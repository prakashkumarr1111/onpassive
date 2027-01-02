const User = require("../models/User");
const FakeUser = require("../models/FakeUser");
const DemoUser = require("../models/DemoUser");

const TeamActivationLedger = require("../models/TeamActivationLedger");
const DemoTeamLedger = require("../models/DemoTeamLedger");

// ======================================================
// QUALIFICATION CONDITION
// ======================================================

function getQualifiedRealUserFilter() {
    return {
        isToppedUp: true,
        topUpAmount: { $gt: 0 },
        isBlocked: { $ne: true }
    };
}


// ======================================================
// COMMON ATOMIC COUNT FUNCTION
// No MongoDB transaction/session required.
// ======================================================

// async function addCount({
//     ancestorUserId,
//     activatedUserId,
//     memberType
// }) {
//     const userId = Number(ancestorUserId);
//     const memberId = String(activatedUserId);

//     if (!Number.isSafeInteger(userId) || userId <= 0) {
//         throw new Error("Invalid ancestor user ID.");
//     }

//     const eventKey = `TEAM:${memberType}:${memberId}`;

//     let increment = {};

//     if (memberType === "REAL") {
//         increment = {
//             globalTeamCount: 1,
//             realGlobalTeamCount: 1
//         };
//     } else if (memberType === "FAKE") {
//         increment = {
//             globalTeamCount: 1
//         };
//     } else if (memberType === "DEMO") {
//         increment = {
//             globalTeamCount: 1,
//             demoTeamCount: 1
//         };
//     } else {
//         throw new Error("Invalid member type.");
//     }

//     // Atomic operation on ONE User document.
//     // The same event can increment only once.

//     const result = await User.updateOne(
//         {
//             userId,
//             processedTeamEvents: { $ne: eventKey }
//         },
//         {
//             $inc: increment,
//             $addToSet: {
//                 processedTeamEvents: eventKey
//             }
//         }
//     );

//     if (result.matchedCount === 0) {
//         const userExists = await User.exists({ userId });

//         if (!userExists) {
//             throw new Error(
//                 `Real user ${userId} not found.`
//             );
//         }
//     }

//     const wasCounted = result.modifiedCount === 1;

//     // ==============================================
// // PACKAGE TEAM COUNT — CONTINUOUS USER COUNT
// // Only new REAL + DEMO members
// // ==============================================

// if (
//     wasCounted &&
//     (memberType === "REAL" || memberType === "DEMO")
// ) {
//     const packageEventKey = `${memberType}:${memberId}`;

//     const packageCountResult = await User.updateOne(
//         {
//             userId,
//             packageTeamStarted: true,
//             processedPackageTeamEvents: {
//                 $ne: packageEventKey
//             }
//         },
//         {
//             $inc: {
//                 packageTeamCount: 1
//             },
//             $addToSet: {
//                 processedPackageTeamEvents: packageEventKey
//             }
//         }
//     );

//     if (packageCountResult.modifiedCount === 1) {
//         console.log(
//             `[PACKAGE TEAM +1] User ${userId} | ${packageEventKey}`
//         );

//         try {
//             const PackageSubscription = require(
//                 "../models/PackageSubscription"
//             );

//         const {
//   refreshUserPackageProgress
// } = require("./packageProgress");

//             await refreshUserPackageProgress(userId);

//         } catch (packageError) {
//             console.error(
//                 "[PACKAGE PROGRESS REFRESH ERROR]",
//                 userId,
//                 packageError
//             );
//         }
//     }
// }

//     // Maintain ledger as an audit record.
//     // It is not responsible for deciding whether to increment.

//     if (memberType === "DEMO") {
//         await DemoTeamLedger.updateOne(
//             {
//                 ancestorUserId: userId,
//                 demoCode: memberId
//             },
//             {
//                 $setOnInsert: {
//                     ancestorUserId: userId,
//                     demoCode: memberId,
//                     counted: true,
//                     countedAt: new Date()
//                 }
//             },
//             { upsert: true }
//         );
//     } else {
//         await TeamActivationLedger.updateOne(
//             {
//                 ancestorUserId: userId,
//                 activatedUserId: Number(memberId),
//                 memberType
//             },
//             {
//                 $setOnInsert: {
//                     ancestorUserId: userId,
//                     activatedUserId: Number(memberId),
//                     memberType,
//                     activatedAt: new Date(),
//                     counted: true,
//                     countedAt: new Date()
//                 }
//             },
//             { upsert: true }
//         );
//     }

//     return wasCounted;
// }

// ======================================================
// COMMON COUNT + PACKAGE FREEZE
// ======================================================

// ======================================================
// COMMON COUNT + INDEPENDENT GLOBAL / PACKAGE FREEZE
// ATOMIC UPDATE — SAFE FOR SIMULTANEOUS EVENTS
// ======================================================

async function addCount({
    ancestorUserId,
    activatedUserId,
    memberType
}) {
    const userId = Number(ancestorUserId);
    const memberId = String(activatedUserId);

    if (!Number.isSafeInteger(userId) || userId <= 0) {
        throw new Error("Invalid ancestor user ID.");
    }

    if (!["REAL", "FAKE", "DEMO"].includes(memberType)) {
        throw new Error("Invalid member type.");
    }

    const eventKey = `TEAM:${memberType}:${memberId}`;
    const packageEventKey = `${memberType}:${memberId}`;
    const expiredEventKey = `EXPIRED:${eventKey}`;
    const registrationEventKey = `REGISTRATION:REAL:${memberId}`;

    const { PACKAGES, LEVELS } = require("../config/packageConfig");

    // Package target is read from the user's current package.
    const user = await User.findOne({ userId })
        .select("topUpAmount")
        .lean();

    if (!user) {
        throw new Error(`Real user ${userId} not found.`);
    }

    const currentTopUpAmount = Number(user.topUpAmount || 0);
    const packageConfig = PACKAGES[currentTopUpAmount];

    const lastLevel = packageConfig
        ? LEVELS.find(level => level.level === packageConfig.maxLevel)
        : null;

    const freezeTarget = lastLevel
        ? Number(lastLevel.requiredTeam)
        : 0;

    // Global Team increment condition.
    // Package Team freeze does not affect Global Team.
    const globalEligible = {
        $and: [
            { $ne: [{ $ifNull: ["$globalTeamFrozen", false] }, true] },
            {
                $or: [
                    { $lte: [freezeTarget, 0] },
                    {
                        $lt: [
                            { $ifNull: ["$globalTeamCount", 0] },
                            freezeTarget
                        ]
                    }
                ]
            },
            ...(memberType === "REAL"
                ? [{
                    $not: [{
                        $in: [
                            registrationEventKey,
                            {
                                $ifNull: [
                                    "$processedRegistrationTeamEvents",
                                    []
                                ]
                            }
                        ]
                    }]
                }]
                : [])
        ]
    };

    // Package Team increment condition.
    // Global Team freeze does not affect Package Team.
    const packageEligible = {
        $and: [
            { $eq: [{ $ifNull: ["$packageTeamStarted", false] }, true] },
            {
                $ne: [
                    { $ifNull: ["$packageTeamFrozen", false] },
                    true
                ]
            },
            {
                $or: [
                    { $lte: [freezeTarget, 0] },
                    {
                        $lt: [
                            { $ifNull: ["$packageTeamCount", 0] },
                            freezeTarget
                        ]
                    }
                ]
            }
        ]
    };

    const globalIncrement = {
        $cond: [globalEligible, 1, 0]
    };

    const packageIncrement = {
        $cond: [packageEligible, 1, 0]
    };

    const newGlobalCount = {
        $add: [
            { $ifNull: ["$globalTeamCount", 0] },
            globalIncrement
        ]
    };

    const newPackageCount = {
        $add: [
            { $ifNull: ["$packageTeamCount", 0] },
            packageIncrement
        ]
    };

    // Atomic update: counter changes and event marking happen together.
    const result = await User.updateOne(
        {
            userId,
            topUpAmount: user.topUpAmount,
            processedTeamEvents: {
                $nin: [eventKey, expiredEventKey]
            }
        },
        [
            {
                $set: {
                    globalTeamCount: newGlobalCount,

                    globalTeamFrozen: {
                        $or: [
                            {
                                $eq: [
                                    { $ifNull: ["$globalTeamFrozen", false] },
                                    true
                                ]
                            },
                            {
                                $and: [
                                    { $gt: [freezeTarget, 0] },
                                    { $gte: [newGlobalCount, freezeTarget] }
                                ]
                            }
                        ]
                    },

                    globalTeamFreezeTarget: freezeTarget,

                    packageTeamCount: newPackageCount,

                    packageTeamFrozen: {
                        $or: [
                            {
                                $eq: [
                                    { $ifNull: ["$packageTeamFrozen", false] },
                                    true
                                ]
                            },
                            {
                                $and: [
                                    {
                                        $eq: [
                                            { $ifNull: ["$packageTeamStarted", false] },
                                            true
                                        ]
                                    },
                                    { $gt: [freezeTarget, 0] },
                                    { $gte: [newPackageCount, freezeTarget] }
                                ]
                            }
                        ]
                    },

                    packageTeamFreezeTarget: {
                        $cond: [
                            {
                                $eq: [
                                    { $ifNull: ["$packageTeamStarted", false] },
                                    true
                                ]
                            },
                            freezeTarget,
                            0
                        ]
                    },

                    // Keep existing REAL / DEMO breakdown counters.
                    ...(memberType === "REAL"
                        ? {
                            realGlobalTeamCount: {
                                $add: [
                                    { $ifNull: ["$realGlobalTeamCount", 0] },
                                    1
                                ]
                            }
                        }
                        : {}),

                    ...(memberType === "DEMO"
                        ? {
                            demoTeamCount: {
                                $add: [
                                    { $ifNull: ["$demoTeamCount", 0] },
                                    1
                                ]
                            }
                        }
                        : {}),

                    processedTeamEvents: {
                        $setUnion: [
                            { $ifNull: ["$processedTeamEvents", []] },
                            [eventKey]
                        ]
                    },

                    processedPackageTeamEvents: {
                        $setUnion: [
                            { $ifNull: ["$processedPackageTeamEvents", []] },
                            {
                                $cond: [
                                    packageEligible,
                                    [packageEventKey],
                                    []
                                ]
                            }
                        ]
                    },

                    // Remove this event from the pending queue.
                    pendingTeamEvents: {
                        $filter: {
                            input: {
                                $ifNull: ["$pendingTeamEvents", []]
                            },
                            as: "item",
                            cond: {
                                $ne: ["$$item", packageEventKey]
                            }
                        }
                    }
                }
            }
              ],
        {
            updatePipeline: true
        }
    );

    if (result.modifiedCount !== 1) {
        return false;
    }

    // Refresh package progress for REAL / DEMO events.
    if (memberType === "REAL" || memberType === "DEMO") {
        try {
            const {
                refreshUserPackageProgress
            } = require("./packageProgress");

            await refreshUserPackageProgress(userId);
        } catch (error) {
            console.error(
                "[PACKAGE PROGRESS REFRESH ERROR]",
                userId,
                error
            );
        }
    }

    // Keep existing ledger audit behavior.
    if (memberType === "DEMO") {
        await DemoTeamLedger.updateOne(
            {
                ancestorUserId: userId,
                demoCode: memberId
            },
            {
                $setOnInsert: {
                    ancestorUserId: userId,
                    demoCode: memberId,
                    counted: true,
                    countedAt: new Date()
                }
            },
            { upsert: true }
        );
    } else {
        await TeamActivationLedger.updateOne(
            {
                ancestorUserId: userId,
                activatedUserId: Number(memberId),
                memberType
            },
            {
                $setOnInsert: {
                    ancestorUserId: userId,
                    activatedUserId: Number(memberId),
                    memberType,
                    activatedAt: new Date(),
                    counted: true,
                    countedAt: new Date()
                }
            },
            { upsert: true }
        );
    }

    return true;
}

// ======================================================
// RESUME PENDING TEAM EVENTS — ONE BY ONE
// ======================================================

// async function resumePendingTeamEvents(ancestorUserId) {
//     const userId = Number(ancestorUserId);

//     if (!Number.isSafeInteger(userId) || userId <= 0) {
//         throw new Error("Invalid user ID for pending team queue.");
//     }

//     const { PACKAGES, LEVELS } = require("../config/packageConfig");

//     let processed = 0;

//     while (true) {
//         const user = await User.findOne({ userId })
//             .select(
//                 "topUpAmount packageTeamStarted packageTeamCount " +
//                 "packageTeamFrozen pendingTeamEvents"
//             )
//             .lean();

//         if (!user) {
//             throw new Error(`Real user ${userId} not found.`);
//         }

//         const pending = Array.isArray(user.pendingTeamEvents)
//             ? user.pendingTeamEvents
//             : [];

//        if (pending.length === 0) {
//     await User.updateOne(
//         {
//             userId,
//             $or: [
//                 { pendingTeamEvents: { $exists: false } },
//                 { pendingTeamEvents: { $size: 0 } }
//             ]
//         },
//         {
//             $set: {
//                 packageTeamFrozen: false,
//                 packageTeamFreezeTarget: 0
//             }
//         }
//     );
//     break;
// }

//         const packageConfig = PACKAGES[Number(user.topUpAmount)];
//         const lastLevel = packageConfig
//             ? LEVELS.find(level => level.level === packageConfig.maxLevel)
//             : null;

//         const freezeTarget = lastLevel
//             ? Number(lastLevel.requiredTeam)
//             : 0;

//         const packageCount = Number(user.packageTeamCount || 0);

//         // Still at the current package limit: keep events waiting.
//         if (
//             user.packageTeamStarted === true &&
//             freezeTarget > 0 &&
//             packageCount >= freezeTarget
//         ) {
//             await User.updateOne(
//                 { userId },
//                 {
//                     $set: {
//                         packageTeamFrozen: true,
//                         packageTeamFreezeTarget: freezeTarget
//                     }
//                 }
//             );
//             break;
//         }

//         const queueKey = pending[0];
//         const separator = queueKey.indexOf(":");

//         if (separator < 1) {
//             console.error("[INVALID PENDING TEAM EVENT]", userId, queueKey);

//             // Keep invalid event for manual inspection; don't silently discard.
//             break;
//         }

//         const memberType = queueKey.slice(0, separator);
//         const memberId = queueKey.slice(separator + 1);
//         const eventKey = `TEAM:${memberType}:${memberId}`;

//         if (!["REAL", "FAKE", "DEMO"].includes(memberType)) {
//             console.error("[INVALID PENDING MEMBER TYPE]", userId, queueKey);
//             break;
//         }

//         const increment = { globalTeamCount: 1 };

//         if (memberType === "REAL") {
//             increment.realGlobalTeamCount = 1;
//         } else if (memberType === "DEMO") {
//             increment.demoTeamCount = 1;
//         }

//         const countsPackage =
//             user.packageTeamStarted === true &&
//             (memberType === "REAL" || memberType === "DEMO");

//         if (countsPackage) {
//             increment.packageTeamCount = 1;
//         }

//         const filter = {
//             userId,
//             pendingTeamEvents: queueKey,
//             processedTeamEvents: { $ne: eventKey }
//         };

//         if (countsPackage && freezeTarget > 0) {
//             filter.$expr = {
//                 $lt: [
//                     { $ifNull: ["$packageTeamCount", 0] },
//                     freezeTarget
//                 ]
//             };
//         }

//         // Count and remove this exact queue item in ONE atomic update.
//         const result = await User.updateOne(
//             filter,
//             {
//                 $inc: increment,
//                 $addToSet: {
//                     processedTeamEvents: eventKey,
//                     ...(countsPackage
//                         ? { processedPackageTeamEvents: queueKey }
//                         : {})
//                 },
//                 $pull: {
//                     pendingTeamEvents: queueKey
//                 }
//             }
//         );

//         if (result.modifiedCount !== 1) {
//             // Another worker may have processed it, or the new tier limit
//             // was reached. Re-read before deciding what to do next.
//             const latest = await User.findOne({ userId })
//                 .select("packageTeamCount pendingTeamEvents")
//                 .lean();

//             if (!latest || !(latest.pendingTeamEvents || []).includes(queueKey)) {
//                 continue;
//             }

//             break;
//         }
//         // Maintain ledger for resumed queue events.
// if (memberType === "DEMO") {
//     await DemoTeamLedger.updateOne(
//         {
//             ancestorUserId: userId,
//             demoCode: memberId
//         },
//         {
//             $setOnInsert: {
//                 ancestorUserId: userId,
//                 demoCode: memberId,
//                 counted: true,
//                 countedAt: new Date()
//             }
//         },
//         { upsert: true }
//     );
// } else {
//     await TeamActivationLedger.updateOne(
//         {
//             ancestorUserId: userId,
//             activatedUserId: Number(memberId),
//             memberType
//         },
//         {
//             $setOnInsert: {
//                 ancestorUserId: userId,
//                 activatedUserId: Number(memberId),
//                 memberType,
//                 activatedAt: new Date(),
//                 counted: true,
//                 countedAt: new Date()
//             }
//         },
//         { upsert: true }
//     );
// }
//         processed++;

//         console.log(
//             `[TEAM QUEUE +1] User ${userId} | ${queueKey} | Processed ${processed}`
//         );

//         if (countsPackage) {
//             try {
//                 const {
//                     refreshUserPackageProgress
//                 } = require("./packageProgress");

//                 await refreshUserPackageProgress(userId);
//             } catch (error) {
//                 console.error("[PACKAGE PROGRESS REFRESH ERROR]", userId, error);
//             }
//         }

//         // Loop repeats and processes the next member individually.
//     }

//     return { success: true, processed };
// }

// ======================================================
// REAL USER FIRST ACTIVATION
// Count in sponsor and every real upline.
// ======================================================


// ======================================================
// REAL USER REGISTRATION
// Every qualified real user gets Global Team +1.
// New user is not counted in their own team.
// ======================================================

// async function recordRealTeamRegistration(registeredUserId) {
//     const userId = Number(registeredUserId);

//     if (!Number.isSafeInteger(userId) || userId <= 0) {
//         throw new Error("Invalid registered real user ID.");
//     }

//     // Unique registration event
//     const eventKey = `REGISTRATION:REAL:${userId}`;

//     // Increment all currently qualified real users,
//     // excluding the newly registered user.
//     const result = await User.updateMany(
//         {
//             ...getQualifiedRealUserFilter(),
//             userId: { $ne: userId },
//             processedRegistrationTeamEvents: {
//                 $ne: eventKey
//             }
//         },
//         {
//             $inc: {
//                 globalTeamCount: 1
//             },
//             $addToSet: {
//                 processedRegistrationTeamEvents: eventKey
//             }
//         }
//     );

//     console.log(
//         `[REAL REGISTRATION TEAM] New User ${userId} | ` +
//         `Updated ${result.modifiedCount} qualified users`
//     );

//     return {
//         success: true,
//         registeredUserId: userId,
//         countedUsers: result.modifiedCount
//     };
// }

// async function recordRealTeamRegistration(registeredUserId) {
//     const userId = Number(registeredUserId);

//     if (!Number.isSafeInteger(userId) || userId <= 0) {
//         throw new Error("Invalid registered real user ID.");
//     }

//     const eventKey = `REGISTRATION:REAL:${userId}`;
 
//     const { PACKAGES, LEVELS } = require("../config/packageConfig");

//     const qualifiedUsers = await User.find({
//         ...getQualifiedRealUserFilter(),
//         userId: { $ne: userId },
//         processedRegistrationTeamEvents: { $ne: eventKey }
//     })
//     .select(
//         "userId topUpAmount globalTeamCount globalTeamFrozen"
//     )
//     .lean();

//     let countedUsers = 0;
//     let skippedUsers = 0;

//     for (const user of qualifiedUsers) {
//         const packageConfig = PACKAGES[Number(user.topUpAmount)];

//         const lastLevel = packageConfig
//             ? LEVELS.find(
//                 level => level.level === packageConfig.maxLevel
//             )
//             : null;

//         const target = lastLevel
//             ? Number(lastLevel.requiredTeam)
//             : 0;

//         const globalCount = Number(user.globalTeamCount || 0);

//         const canCount =
//             user.globalTeamFrozen !== true &&
//             (target <= 0 || globalCount < target);

//         if (canCount) {
//             const result = await User.updateOne(
//                 {
//                     userId: user.userId,
//                     ...getQualifiedRealUserFilter(),
//                     processedRegistrationTeamEvents: {
//                         $ne: eventKey
//                     },
//                     globalTeamFrozen: { $ne: true },
//                     ...(target > 0
//                         ? {
//                             $expr: {
//                                 $lt: [
//                                     { $ifNull: ["$globalTeamCount", 0] },
//                                     target
//                                 ]
//                             }
//                         }
//                         : {})
//                 },
//                 {
//                     $inc: {
//                         globalTeamCount: 1
//                     },
//                     $addToSet: {
//                         processedRegistrationTeamEvents: eventKey
//                     }
//                 }
//             );

//             if (result.modifiedCount === 1) {
//                 countedUsers++;

//                 // Freeze exactly when the target is reached.
//                 if (
//                     target > 0 &&
//                     globalCount + 1 >= target
//                 ) {
//                     await User.updateOne(
//                         {
//                             userId: user.userId,
//                             globalTeamCount: { $gte: target }
//                         },
//                         {
//                             $set: {
//                                 globalTeamFrozen: true,
//                                 globalTeamFreezeTarget: target
//                             }
//                         }
//                     );
//                 }

//                 continue;
//             }
//         }

//         // Frozen or target reached: permanently skip this event.
//         const skipped = await User.updateOne(
//             {
//                 userId: user.userId,
//                 processedRegistrationTeamEvents: {
//                     $ne: eventKey
//                 }
//             },
//             {
//                 $addToSet: {
//                     processedRegistrationTeamEvents: eventKey,
//                  },
//                 $set: {
//                     ...(target > 0 && globalCount >= target
//                         ? {
//                             globalTeamFrozen: true,
//                             globalTeamFreezeTarget: target
//                         }
//                         : {})
//                 }
//             }
//         );

//         if (skipped.modifiedCount === 1) {
//             skippedUsers++;
//         }
//     }

//     console.log(
//         `[REAL REGISTRATION TEAM] New User ${userId} | ` +
//         `Counted: ${countedUsers} | Skipped: ${skippedUsers}`
//     );

//     return {
//         success: true,
//         registeredUserId: userId,
//         countedUsers,
//         skippedUsers
//     };
// }

async function recordRealTeamRegistration(registeredUserId) {
    const userId = Number(registeredUserId);

    if (!Number.isSafeInteger(userId) || userId <= 0) {
        throw new Error("Invalid registered real user ID.");
    }

    const eventKey = `REGISTRATION:REAL:${userId}`;

    const { PACKAGES, LEVELS } = require("../config/packageConfig");

    const qualifiedUsers = await User.find({
        ...getQualifiedRealUserFilter(),
        userId: { $ne: userId },
        processedRegistrationTeamEvents: { $ne: eventKey }
    })
    .select("userId topUpAmount")
    .lean();

    let countedUsers = 0;
    let skippedUsers = 0;

    for (const user of qualifiedUsers) {
        const packageConfig = PACKAGES[Number(user.topUpAmount)];

        const lastLevel = packageConfig
            ? LEVELS.find(
                level => level.level === packageConfig.maxLevel
            )
            : null;

        const target = lastLevel
            ? Number(lastLevel.requiredTeam)
            : 0;

        // Atomic update:
        // Count + event marker + freeze flag in one operation.
      
const result = await User.updateOne(
    {
        userId: user.userId,
        ...getQualifiedRealUserFilter(),

        processedRegistrationTeamEvents: {
            $ne: eventKey
        },

        globalTeamFrozen: { $ne: true },

        ...(target > 0
            ? {
                $expr: {
                    $lt: [
                        { $ifNull: ["$globalTeamCount", 0] },
                        target
                    ]
                }
            }
            : {})
    },
    [
        {
            $set: {
                globalTeamCount: {
                    $add: [
                        { $ifNull: ["$globalTeamCount", 0] },
                        1
                    ]
                },

                globalTeamFrozen: {
                    $cond: [
                        {
                            $and: [
                                { $gt: [target, 0] },
                                {
                                    $gte: [
                                        {
                                            $add: [
                                                {
                                                    $ifNull: [
                                                        "$globalTeamCount",
                                                        0
                                                    ]
                                                },
                                                1
                                            ]
                                        },
                                        target
                                    ]
                                }
                            ]
                        },
                        true,
                        { $ifNull: ["$globalTeamFrozen", false] }
                    ]
                },

                globalTeamFreezeTarget: {
                    $cond: [
                        { $gt: [target, 0] },
                        target,
                        {
                            $ifNull: [
                                "$globalTeamFreezeTarget",
                                0
                            ]
                        }
                    ]
                },

                processedRegistrationTeamEvents: {
                    $setUnion: [
                        {
                            $ifNull: [
                                "$processedRegistrationTeamEvents",
                                []
                            ]
                        },
                        [eventKey]
                    ]
                }
            }
        }
    ],
    {
        updatePipeline: true
    }
);


        if (result.modifiedCount === 1) {
            countedUsers++;
            continue;
        }

        // Already frozen or target reached:
        // Permanently mark registration event so it cannot replay
        // after a future package upgrade.
       
const skipped = await User.updateOne(
    {
        userId: user.userId,
        processedRegistrationTeamEvents: {
            $ne: eventKey
        },
        $or: [
            { globalTeamFrozen: true },
            ...(target > 0
                ? [{
                    $expr: {
                        $gte: [
                            { $ifNull: ["$globalTeamCount", 0] },
                            target
                        ]
                    }
                }]
                : [])
        ]
    },
    {
        $addToSet: {
            processedRegistrationTeamEvents: eventKey
        },
        ...(target > 0
            ? {
                $set: {
                    globalTeamFrozen: true,
                    globalTeamFreezeTarget: target
                }
            }
            : {})
    }
);

if (skipped.modifiedCount === 1) {
    skippedUsers++;
}

 
    }

    console.log(
        `[REAL REGISTRATION TEAM] New User ${userId} | ` +
        `Counted: ${countedUsers} | Skipped: ${skippedUsers}`
    );

    return {
        success: true,
        registeredUserId: userId,
        countedUsers,
        skippedUsers
    };
}


// async function recordRealTeamActivation(activatedUserId) {
//     const userId = Number(activatedUserId);

//     if (!Number.isSafeInteger(userId) || userId <= 0) {
//         throw new Error("Invalid activated real user ID.");
//     }

//     const activatedUser = await User.findOne({
//         userId,
//         ...getQualifiedRealUserFilter()
//     })
//         .select("userId sponsorId")
//         .lean();

//     if (!activatedUser) {
//         return {
//             success: false,
//             reason: "REAL_USER_NOT_ACTIVE",
//             countedAncestors: 0
//         };
//     }

//     let currentSponsorId = activatedUser.sponsorId;

//     const visited = new Set([String(userId)]);
//     const processed = [];

//     let depth = 0;
//     const MAX_DEPTH = 100;

//     while (currentSponsorId && depth < MAX_DEPTH) {
//         const ancestorId = Number(currentSponsorId);
//         const key = String(ancestorId);

//         if (
//             !Number.isSafeInteger(ancestorId) ||
//             ancestorId <= 0 ||
//             visited.has(key)
//         ) {
//             break;
//         }

//         visited.add(key);

//         const ancestor = await User.findOne({
//             userId: ancestorId
//         })
//             .select("userId sponsorId")
//             .lean();

//         if (!ancestor) {
//             console.warn(
//                 `[REAL TEAM] Sponsor ${ancestorId} not found.`
//             );
//             break;
//         }

//         const counted = await addCount({
//             ancestorUserId: ancestorId,
//             activatedUserId: userId,
//             memberType: "REAL"
//         });

//         if (counted) {
//             processed.push(ancestorId);
//         }

//         currentSponsorId = ancestor.sponsorId;
//         depth++;
//     }

//     // // Backfill existing FakeUsers and DemoUsers.
//     // const fakeSync = await syncFakeUsersForQualifiedUser(userId);
//     // const demoSync = await syncDemoUsersForQualifiedUser(userId);

//    console.log(
//     `[REAL TEAM] ${userId} | Real: ${processed.length}`
// );

//     return {
//         success: true,
//         activatedUserId: userId,
//         countedAncestors: processed.length,
//         ancestors: processed
//     };
// }

async function recordRealTeamActivation(activatedUserId) {
    const userId = Number(activatedUserId);

    if (!Number.isSafeInteger(userId) || userId <= 0) {
        throw new Error("Invalid activated real user ID.");
    }

    // Check newly activated user
    const activatedUser = await User.findOne({
        userId,
        ...getQualifiedRealUserFilter()
    })
    .select("userId")
    .lean();

    if (!activatedUser) {
        return {
            success: false,
            reason: "REAL_USER_NOT_ACTIVE",
            countedUsers: 0
        };
    }

    // Find ALL qualified real users
    const qualifiedUsers = await User.find(
        getQualifiedRealUserFilter()
    )
    .select("userId")
    .lean();

    let counted = 0;

    // Count this new activation for every qualified user
    for (const qualifiedUser of qualifiedUsers) {

        // Do not count a user in their own Global Team
        if (Number(qualifiedUser.userId) === userId) {
            continue;
        }

        const wasCounted = await addCount({
            ancestorUserId: qualifiedUser.userId,
            activatedUserId: userId,
            memberType: "REAL"
        });

        if (wasCounted) {
            counted++;
        }
    }

    console.log(
        `[REAL GLOBAL TEAM] New User ${userId} | Counted for ${counted} qualified users`
    );

    return {
        success: true,
        activatedUserId: userId,
        countedUsers: counted
    };
}


// ======================================================
// FAKE USER ACTIVATION
// Every qualified real user gets +1.
// ======================================================

async function recordFakeTeamActivation(fakeUserId) {
    const userId = Number(fakeUserId);

    if (!Number.isSafeInteger(userId) || userId <= 0) {
        throw new Error("Invalid FakeUser ID.");
    }

    const fakeUser = await FakeUser.findOne({
        userId,
        isToppedUp: true,
        topUpAmount: { $gt: 0 }
    })
        .select("userId")
        .lean();

    if (!fakeUser) {
        return {
            success: false,
            reason: "FAKE_USER_NOT_ACTIVE",
            countedUsers: 0
        };
    }

    const qualifiedUsers = await User.find(
        getQualifiedRealUserFilter()
    )
        .select("userId")
        .lean();

    let counted = 0;

    for (const qualifiedUser of qualifiedUsers) {
        const wasCounted = await addCount({
            ancestorUserId: qualifiedUser.userId,
            activatedUserId: userId,
            memberType: "FAKE"
        });

        if (wasCounted) counted++;
    }

    console.log(
        `[FAKE TEAM] ${userId} counted for ${counted} real users.`
    );

    return {
        success: true,
        fakeUserId: userId,
        countedUsers: counted
    };
}


// ======================================================
// SYNC EXISTING FAKE USERS
// ======================================================

async function syncFakeUsersForQualifiedUser(realUserId) {
    const userId = Number(realUserId);

    const qualifiedUser = await User.findOne({
        userId,
        ...getQualifiedRealUserFilter()
    })
        .select("userId")
        .lean();

    if (!qualifiedUser) {
        return {
            success: false,
            reason: "REAL_USER_NOT_QUALIFIED",
            counted: 0
        };
    }

    const activeFakeUsers = await FakeUser.find({
        isToppedUp: true,
        topUpAmount: { $gt: 0 }
    })
        .select("userId")
        .lean();

    let counted = 0;

    for (const fakeUser of activeFakeUsers) {
        const wasCounted = await addCount({
            ancestorUserId: userId,
            activatedUserId: fakeUser.userId,
            memberType: "FAKE"
        });

        if (wasCounted) counted++;
    }

    return {
        success: true,
        realUserId: userId,
        counted
    };
}


// ======================================================
// DEMO USER ACTIVATION
// Every qualified real user gets +1.
// ======================================================

async function recordDemoTeamActivation(demoCode) {
    const code = String(demoCode || "").trim();

    if (!code) {
        throw new Error("Invalid DemoUser code.");
    }

    const demoUser = await DemoUser.findOne({
        demoCode: code,
        isDemo: true
    })
        .select("demoCode")
        .lean();

    if (!demoUser) {
        return {
            success: false,
            reason: "DEMO_USER_NOT_FOUND",
            countedUsers: 0
        };
    }

    const qualifiedUsers = await User.find(
        getQualifiedRealUserFilter()
    )
        .select("userId")
        .lean();

    let counted = 0;

    for (const qualifiedUser of qualifiedUsers) {
        const wasCounted = await addCount({
            ancestorUserId: qualifiedUser.userId,
            activatedUserId: code,
            memberType: "DEMO"
        });

        if (wasCounted) counted++;
    }

    console.log(
        `[DEMO TEAM] ${code} counted for ${counted} real users.`
    );

    return {
        success: true,
        demoCode: code,
        countedUsers: counted
    };
}


// ======================================================
// SYNC EXISTING DEMO USERS
// ======================================================

async function syncDemoUsersForQualifiedUser(realUserId) {
    const userId = Number(realUserId);

    const qualifiedUser = await User.findOne({
        userId,
        ...getQualifiedRealUserFilter()
    })
        .select("userId")
        .lean();

    if (!qualifiedUser) {
        return {
            success: false,
            reason: "REAL_USER_NOT_QUALIFIED",
            counted: 0
        };
    }

    const activeDemoUsers = await DemoUser.find({
        isDemo: true
    })
        .select("demoCode")
        .lean();

    let counted = 0;

    for (const demoUser of activeDemoUsers) {
        const wasCounted = await addCount({
            ancestorUserId: userId,
            activatedUserId: demoUser.demoCode,
            memberType: "DEMO"
        });

        if (wasCounted) counted++;
    }

    return {
        success: true,
        realUserId: userId,
        counted
    };
}


// ======================================================
// EXPORTS
// ======================================================
module.exports = {
    recordRealTeamRegistration,
    recordRealTeamActivation,
    recordFakeTeamActivation,
    syncFakeUsersForQualifiedUser,
    recordDemoTeamActivation,
    syncDemoUsersForQualifiedUser
};