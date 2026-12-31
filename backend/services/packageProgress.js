
"use strict";

const mongoose = require("mongoose");

const PackageSubscription = require("../models/PackageSubscription");
const User = require("../models/User");

const {
    LEVELS,
    PACKAGES
} = require("../config/packageConfig");


// ============================================
// HELPERS
// ============================================

function getPackageConfig(packageAmount) {
    const config = PACKAGES[Number(packageAmount)];

    if (!config) {
        throw new Error(
            `Invalid package amount: ${packageAmount}`
        );
    }

    return config;
}


// ============================================
// INITIALIZE LEVEL PROGRESS
// ============================================

function initializeLevelProgress(subscription) {
    const packageConfig = getPackageConfig(
        subscription.packageAmount
    );

    const existingLevels = Array.isArray(subscription.levels)
        ? subscription.levels
        : [];

    const existingMap = new Map(
        existingLevels.map(item => [
            Number(item.level),
            item
        ])
    );

    const configuredLevels = LEVELS.filter(item =>
        item.level >= packageConfig.minLevel &&
        item.level <= packageConfig.maxLevel
    );

    subscription.packageName = packageConfig.name;
    subscription.minimumLevel = packageConfig.minLevel;
    subscription.maximumLevel = packageConfig.maxLevel;

    subscription.levels = configuredLevels.map(config => {
        const existing = existingMap.get(config.level);

        if (existing) {
            existing.requiredDirects = config.requiredDirects;

            existing.requiredDirectPackageAmount =
                config.directPackageAmount;

            existing.requiredTeam = config.requiredTeam;
            existing.payoutDays = config.payoutDays;
            existing.totalIncome = config.income;

            if (
                Number(existing.payoutDaysCompleted || 0) === 0 &&
                !existing.payoutStartedAt
            ) {
                existing.dailyIncome =
                    config.income / config.payoutDays;
            }

            return existing;
        }

        return {
            level: config.level,

            requiredDirects: config.requiredDirects,

            requiredDirectPackageAmount:
                config.directPackageAmount,

            requiredTeam: config.requiredTeam,

            currentTeam: 0,
            currentDirects: 0,

            teamQualified: false,
            directsQualified: false,
            qualified: false,

            qualifiedAt: null,
            payoutStartedAt: null,

            payoutDays: config.payoutDays,
            payoutDaysCompleted: 0,

            totalIncome: config.income,
            dailyIncome: config.income / config.payoutDays,

            totalPaid: 0,
            lastPayoutDate: null,
            completedAt: null
        };
    });
}


// ============================================
// GET COMBINED GLOBAL TEAM COUNT
// REAL + FAKE + DEMO
// ============================================

async function getUserTeamCount(userId) {
    const user = await User.findOne({
        userId: Number(userId)
    })
    .select("packageTeamCount")
    .lean();

    if (!user) {
        throw new Error(`User not found: ${userId}`);
    }

    return Number(user.packageTeamCount || 0);
}


// ============================================
// GET QUALIFYING DIRECT COUNTS
// Real direct users with ACTIVE subscriptions.
// ============================================

async function getQualifyingDirectCounts(userId, levels) {

    const requiredAmounts = [
        ...new Set(
            levels
                .filter(level =>
                    Number(level.requiredDirects) > 0 &&
                    Number(level.requiredDirectPackageAmount) > 0
                )
                .map(level =>
                    Number(level.requiredDirectPackageAmount)
                )
        )
    ];

    const result = new Map();

    for (const amount of requiredAmounts) {
        result.set(amount, 0);
    }

    if (requiredAmounts.length === 0) {
        return result;
    }

    // Find real direct users.
    const directUsers = await User.find({
        sponsorId: Number(userId),
        isBlocked: { $ne: true }
    })
        .select("userId")
        .lean();

    const directUserIds = directUsers.map(user =>
        Number(user.userId)
    );

    if (directUserIds.length === 0) {
        return result;
    }

    // FIXED QUERY:
    // Only active subscriptions qualify.
    // Fetch subscriptions from the minimum required package.
    const minimumRequiredAmount = Math.min(
        ...requiredAmounts
    );

    const qualifyingSubscriptions =
        await PackageSubscription.find({
            userId: { $in: directUserIds },
            status: "ACTIVE",
            packageAmount: {
                $gte: minimumRequiredAmount
            }
        })
            .select("userId packageAmount")
            .lean();

    // Count each direct user only once per package threshold.
    for (const amount of requiredAmounts) {

        const qualifiedIds = new Set(
            qualifyingSubscriptions
                .filter(item =>
                    Number(item.packageAmount) >= amount
                )
                .map(item =>
                    Number(item.userId)
                )
        );

        result.set(amount, qualifiedIds.size);
    }

    return result;
}


// ============================================
// UPDATE TEAM + DIRECT + QUALIFICATION
// ============================================

async function updateLevelTeamProgress(subscription) {
    // Package team count: REAL + DEMO
    // FAKE members package progress mein count nahi honge.
    const teamCount = await getUserTeamCount(
        subscription.userId
    );

    const directCounts = await getQualifyingDirectCounts(
        subscription.userId,
        subscription.levels
    );

    const now = new Date();

    for (const level of subscription.levels) {

        // ========================================
        // TEAM COUNT
        // ========================================

        // Team count continuously update hota rahega.
        level.currentTeam = teamCount;

        // Team qualification sirf ek baar trigger hogi.
        if (!level.teamQualified) {
            level.teamQualified =
                teamCount >= Number(level.requiredTeam || 0);
        }

        // ========================================
        // COMPLETED PAYOUT PROTECTION
        // ========================================

        // Payout complete hai to payout/direct progress
        // dobara modify nahi karna.
        const payoutCompleted =
            Number(level.payoutDaysCompleted || 0) >=
            Number(level.payoutDays || 0);

        if (payoutCompleted) {
            continue;
        }

        // ========================================
        // DIRECT QUALIFICATION
        // ========================================

        const requiredDirects = Number(
            level.requiredDirects || 0
        );

        const requiredPackageAmount = Number(
            level.requiredDirectPackageAmount || 0
        );

        if (requiredDirects === 0) {
            level.currentDirects = 0;
            level.directsQualified = true;
        } else {
            const qualifyingCount =
                directCounts.get(requiredPackageAmount) || 0;

            level.currentDirects = qualifyingCount;

            level.directsQualified =
                qualifyingCount >= requiredDirects;
        }

        // ========================================
        // BOTH CONDITIONS MUST BE COMPLETE
        // ========================================

        const isQualified =
            level.teamQualified &&
            level.directsQualified;

        if (isQualified && !level.qualified) {
            level.qualified = true;
            level.qualifiedAt = now;

            console.log(
                `[PACKAGE LEVEL QUALIFIED] User ${subscription.userId} | Level ${level.level} | Team ${teamCount} | Directs ${level.currentDirects}`
            );
        }

        // ========================================
        // START PAYOUT ONLY ONCE
        // ========================================

        if (
            level.qualified &&
            !level.payoutStartedAt &&
            Number(level.payoutDaysCompleted || 0) === 0
        ) {
            level.payoutStartedAt = now;

            console.log(
                `[PACKAGE PAYOUT STARTED] User ${subscription.userId} | Level ${level.level}`
            );
        }
    }

    return subscription;
}


// ============================================
// UPDATE PACKAGE PROGRESS
// ============================================

async function updatePackageProgress(subscriptionId) {

    if (!mongoose.Types.ObjectId.isValid(subscriptionId)) {
        throw new Error("Invalid package subscription ID.");
    }

    const subscription =
        await PackageSubscription.findById(subscriptionId);

    if (!subscription) {
        throw new Error("Package subscription not found.");
    }

    if (subscription.status !== "ACTIVE") {
        return subscription;
    }

    initializeLevelProgress(subscription);

    await updateLevelTeamProgress(subscription);

    await subscription.save();

    return subscription;
}

// ============================================
// REFRESH ALL ACTIVE PACKAGES FOR ONE USER
// ============================================

async function refreshUserPackageProgress(userId) {

    const subscriptions = await PackageSubscription.find({
        userId: Number(userId),
        status: "ACTIVE"
    })
    .select("_id")
    .lean();

    for (const subscription of subscriptions) {
        await updatePackageProgress(subscription._id);
    }

    return {
        success: true,
        userId: Number(userId),
        processed: subscriptions.length
    };
}

// ============================================
// REFRESH ALL ACTIVE SUBSCRIPTIONS
// ============================================

async function refreshAllPackageProgress() {

    const subscriptions = await PackageSubscription.find({
        status: "ACTIVE"
    })
        .select("_id userId");

    const results = {
        processed: 0,
        failed: 0,
        errors: []
    };

    for (const subscription of subscriptions) {

        try {

            await updatePackageProgress(subscription._id);

            results.processed++;

        } catch (error) {

            results.failed++;

            results.errors.push({
                subscriptionId: subscription._id.toString(),
                userId: subscription.userId,
                message: error.message
            });

            console.error(
                "[PACKAGE LEVEL PROGRESS ERROR]",
                subscription.userId,
                error
            );
        }
    }

    console.log(
        `[PACKAGE PROGRESS] Processed: ${results.processed}, Failed: ${results.failed}`
    );

    return results;
}


// ============================================
// EXPORTS
// ============================================

module.exports = {
    updatePackageProgress,
    refreshAllPackageProgress,
    refreshUserPackageProgress,
    initializeLevelProgress,
    updateLevelTeamProgress,
    getQualifyingDirectCounts,
    getUserTeamCount
};
