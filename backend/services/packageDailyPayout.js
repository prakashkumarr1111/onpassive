
"use strict";

const mongoose = require("mongoose");

const PackageSubscription = require("../models/PackageSubscription");
const User = require("../models/User");
const Transaction = require("../models/Transaction");

const TIMEZONE = "Asia/Kolkata";

// ============================================
// IST DATE KEY
// ============================================

function getISTDateKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);

  const values = {};

  for (const part of parts) {
    values[part.type] = part.value;
  }

  return `${values.year}-${values.month}-${values.day}`;
}

// ============================================
// DAILY PACKAGE ROI PAYOUT
// NO MONGODB SESSION / TRANSACTION
// ============================================

async function processPackageDailyPayouts() {
  const todayKey = getISTDateKey();

  const subscriptions = await PackageSubscription.find({
    status: "ACTIVE"
  }).select("_id userId packageAmount packageName");

  const results = {
    processed: 0,
    paid: 0,
    skipped: 0,
    failed: 0,
    errors: []
  };

  for (const item of subscriptions) {
    try {
      const subscriptionId = item._id;

      const freshSubscription =
        await PackageSubscription.findById(subscriptionId).lean();

      if (
        !freshSubscription ||
        freshSubscription.status !== "ACTIVE"
      ) {
        results.skipped++;
        continue;
      }

      for (const level of freshSubscription.levels || []) {
        try {
          const requiredDays = Number(level.payoutDays || 0);
          const completedDays = Number(level.payoutDaysCompleted || 0);

          // Qualification check
          if (
            level.teamQualified !== true ||
            level.directsQualified !== true ||
            level.qualified !== true ||
            !level.payoutStartedAt
          ) {
            results.skipped++;
            continue;
          }

          // Completed level check
          if (
            requiredDays <= 0 ||
            completedDays >= requiredDays ||
            level.completedAt
          ) {
            results.skipped++;
            continue;
          }

          // Same-day qualification means payout starts next day.
          const startDayKey = getISTDateKey(
            new Date(level.payoutStartedAt)
          );

          if (startDayKey >= todayKey) {
            results.skipped++;
            continue;
          }

          // Prevent same-day duplicate payout
          if (level.lastPayoutDate === todayKey) {
            results.skipped++;
            continue;
          }

          const dailyIncome = Number(level.dailyIncome || 0);
          const totalIncome = Number(level.totalIncome || 0);
          const totalPaid = Number(level.totalPaid || 0);

          const remainingIncome = Math.max(
            0,
            Number((totalIncome - totalPaid).toFixed(8))
          );

          const amount = Number(
            Math.min(dailyIncome, remainingIncome).toFixed(8)
          );

          if (!Number.isFinite(amount) || amount <= 0) {
            results.skipped++;
            continue;
          }

          const userId = Number(freshSubscription.userId);

          const idempotencyKey =
            `package-daily:${subscriptionId}:L${level.level}:${todayKey}`;

          const decimalAmount =
            mongoose.Types.Decimal128.fromString(
              amount.toFixed(8)
            );

          // ========================================
          // STEP 1: CREDIT ROI INCOME ONLY
          // walletBalance and Level Income untouched
          // ========================================

          const userCreditResult = await User.updateOne(
            {
              userId,
              processedPackagePayouts: {
                $ne: idempotencyKey
              }
            },
            {
              $inc: {
                roiIncome: amount,
                totalRoiIncome: amount
              },
              $addToSet: {
                processedPackagePayouts: idempotencyKey
              }
            }
          );

          if (!userCreditResult.matchedCount) {
            const existingUser = await User.findOne({
              userId
            }).select("processedPackagePayouts");

            if (!existingUser) {
              throw new Error(`User not found: ${userId}`);
            }

            const alreadyCredited =
              existingUser.processedPackagePayouts?.includes(
                idempotencyKey
              );

            if (!alreadyCredited) {
              throw new Error(
                `ROI credit could not be completed for user ${userId}`
              );
            }
          }

          const creditedNow =
            userCreditResult.modifiedCount === 1;

          // Read wallet balance only for transaction snapshot.
          // This does NOT increase walletBalance.
          const user = await User.findOne({ userId })
            .select("walletBalance")
            .lean();

          if (!user) {
            throw new Error(`User not found: ${userId}`);
          }

          const decimalWallet =
            mongoose.Types.Decimal128.fromString(
              Number(user.walletBalance || 0).toFixed(8)
            );

          // ========================================
          // STEP 2: CREATE TRANSACTION RECORD
          // ========================================

          try {
            await Transaction.updateOne(
              { idempotencyKey },
              {
                $setOnInsert: {
                  userId,
                  type: "roi_income",
                  source: "package_daily_payout",

                  amount: decimalAmount,
                  grossAmount: decimalAmount,
                  netAmount: decimalAmount,
                  fee: mongoose.Types.Decimal128.fromString("0"),

                  walletBalance: decimalWallet,

                  package: freshSubscription.packageAmount,
                  packageName: freshSubscription.packageName,
                  subscriptionId: freshSubscription._id,

                  level: Number(level.level),

                  idempotencyKey,

                  plan: "USDT Package System",

                  description:
                    `Daily package ROI for Level ${level.level}`,

                  status: "completed",
                  date: new Date()
                }
              },
              { upsert: true }
            );
          } catch (transactionError) {
            if (transactionError.code !== 11000) {
              throw transactionError;
            }
          }

          // ========================================
          // STEP 3: UPDATE PACKAGE SUBSCRIPTION
          // ========================================

          const newTotalPaid = Number(
            (totalPaid + amount).toFixed(8)
          );

          const newCompletedDays = completedDays + 1;

          const isCompleted =
            newCompletedDays >= requiredDays ||
            newTotalPaid >= totalIncome;

          const subscriptionUpdate = {
            $inc: {
              "levels.$[lv].totalPaid": amount,
              "levels.$[lv].payoutDaysCompleted": 1,
              totalPaid: amount
            },
            $set: {
              "levels.$[lv].lastPayoutDate": todayKey
            }
          };

          if (isCompleted) {
            subscriptionUpdate.$set[
              "levels.$[lv].completedAt"
            ] = new Date();
          }

          const updateResult = await PackageSubscription.updateOne(
            {
              _id: subscriptionId,
              status: "ACTIVE"
            },
            subscriptionUpdate,
            {
              arrayFilters: [
                {
                  "lv.level": Number(level.level),
                  "lv.teamQualified": true,
                  "lv.directsQualified": true,
                  "lv.qualified": true,
                  "lv.lastPayoutDate": { $ne: todayKey },
                  "lv.payoutDaysCompleted": {
                    $lt: requiredDays
                  },
                  "lv.completedAt": null
                }
              ]
            }
          );

          if (updateResult.modifiedCount === 0) {
            const latestSubscription =
              await PackageSubscription.findById(
                subscriptionId
              ).lean();

            const latestLevel =
              latestSubscription?.levels?.find(
                lv => Number(lv.level) === Number(level.level)
              );

            if (latestLevel?.lastPayoutDate !== todayKey) {
              throw new Error(
                `Subscription progress update failed for Level ${level.level}`
              );
            }
          }

          if (creditedNow) {
            results.paid++;
          } else {
            results.skipped++;
          }

          console.log(
            `[PACKAGE DAILY ROI] User ${userId} | Level ${level.level} | Amount ${amount} | Date ${todayKey} | ROI credited: ${creditedNow}`
          );

        } catch (levelError) {
          results.failed++;

          results.errors.push({
            subscriptionId: subscriptionId.toString(),
            userId: freshSubscription.userId,
            level: level.level,
            message: levelError.message
          });

          console.error(
            "[PACKAGE LEVEL ROI ERROR]",
            freshSubscription.userId,
            `Level ${level.level}`,
            levelError
          );
        }
      }

      results.processed++;

    } catch (error) {
      results.failed++;

      results.errors.push({
        subscriptionId: item._id.toString(),
        userId: item.userId,
        message: error.message
      });

      console.error(
        "[PACKAGE DAILY ROI ERROR]",
        item.userId,
        error
      );
    }
  }

  console.log("[PACKAGE DAILY ROI SUMMARY]", results);

  return results;
}

module.exports = {
  processPackageDailyPayouts,
  getISTDateKey
};
