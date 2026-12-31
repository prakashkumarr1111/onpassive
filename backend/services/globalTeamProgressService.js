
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

    const eventKey = `TEAM:${memberType}:${memberId}`;

    let increment = {};

    if (memberType === "REAL") {
        increment = {
            globalTeamCount: 1,
            realGlobalTeamCount: 1
        };
    } else if (memberType === "FAKE") {
        increment = {
            globalTeamCount: 1
        };
    } else if (memberType === "DEMO") {
        increment = {
            globalTeamCount: 1,
            demoTeamCount: 1
        };
    } else {
        throw new Error("Invalid member type.");
    }

    // Atomic operation on ONE User document.
    // The same event can increment only once.

    const result = await User.updateOne(
        {
            userId,
            processedTeamEvents: { $ne: eventKey }
        },
        {
            $inc: increment,
            $addToSet: {
                processedTeamEvents: eventKey
            }
        }
    );

    if (result.matchedCount === 0) {
        const userExists = await User.exists({ userId });

        if (!userExists) {
            throw new Error(
                `Real user ${userId} not found.`
            );
        }
    }

    const wasCounted = result.modifiedCount === 1;

    // ==============================================
// PACKAGE TEAM COUNT — CONTINUOUS USER COUNT
// Only new REAL + DEMO members
// ==============================================

if (
    wasCounted &&
    (memberType === "REAL" || memberType === "DEMO")
) {
    const packageEventKey = `${memberType}:${memberId}`;

    const packageCountResult = await User.updateOne(
        {
            userId,
            packageTeamStarted: true,
            processedPackageTeamEvents: {
                $ne: packageEventKey
            }
        },
        {
            $inc: {
                packageTeamCount: 1
            },
            $addToSet: {
                processedPackageTeamEvents: packageEventKey
            }
        }
    );

    if (packageCountResult.modifiedCount === 1) {
        console.log(
            `[PACKAGE TEAM +1] User ${userId} | ${packageEventKey}`
        );

        try {
            const PackageSubscription = require(
                "../models/PackageSubscription"
            );

        const {
  refreshUserPackageProgress
} = require("./packageProgress");

            await refreshUserPackageProgress(userId);

        } catch (packageError) {
            console.error(
                "[PACKAGE PROGRESS REFRESH ERROR]",
                userId,
                packageError
            );
        }
    }
}

    // Maintain ledger as an audit record.
    // It is not responsible for deciding whether to increment.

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

    return wasCounted;
}


// ======================================================
// REAL USER FIRST ACTIVATION
// Count in sponsor and every real upline.
// ======================================================

async function recordRealTeamActivation(activatedUserId) {
    const userId = Number(activatedUserId);

    if (!Number.isSafeInteger(userId) || userId <= 0) {
        throw new Error("Invalid activated real user ID.");
    }

    const activatedUser = await User.findOne({
        userId,
        ...getQualifiedRealUserFilter()
    })
        .select("userId sponsorId")
        .lean();

    if (!activatedUser) {
        return {
            success: false,
            reason: "REAL_USER_NOT_ACTIVE",
            countedAncestors: 0
        };
    }

    let currentSponsorId = activatedUser.sponsorId;

    const visited = new Set([String(userId)]);
    const processed = [];

    let depth = 0;
    const MAX_DEPTH = 100;

    while (currentSponsorId && depth < MAX_DEPTH) {
        const ancestorId = Number(currentSponsorId);
        const key = String(ancestorId);

        if (
            !Number.isSafeInteger(ancestorId) ||
            ancestorId <= 0 ||
            visited.has(key)
        ) {
            break;
        }

        visited.add(key);

        const ancestor = await User.findOne({
            userId: ancestorId
        })
            .select("userId sponsorId")
            .lean();

        if (!ancestor) {
            console.warn(
                `[REAL TEAM] Sponsor ${ancestorId} not found.`
            );
            break;
        }

        const counted = await addCount({
            ancestorUserId: ancestorId,
            activatedUserId: userId,
            memberType: "REAL"
        });

        if (counted) {
            processed.push(ancestorId);
        }

        currentSponsorId = ancestor.sponsorId;
        depth++;
    }

    // // Backfill existing FakeUsers and DemoUsers.
    // const fakeSync = await syncFakeUsersForQualifiedUser(userId);
    // const demoSync = await syncDemoUsersForQualifiedUser(userId);

   console.log(
    `[REAL TEAM] ${userId} | Real: ${processed.length}`
);

    return {
        success: true,
        activatedUserId: userId,
        countedAncestors: processed.length,
        ancestors: processed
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
    recordRealTeamActivation,
    recordFakeTeamActivation,
    syncFakeUsersForQualifiedUser,
    recordDemoTeamActivation,
    syncDemoUsersForQualifiedUser
};
