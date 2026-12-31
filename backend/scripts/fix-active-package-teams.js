
require("dotenv").config();

const mongoose = require("mongoose");
const readline = require("readline");

const User = require("../models/User");
const PackageSubscription = require("../models/PackageSubscription");

const TARGET_TEAM = 100;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

async function main() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI missing from .env");
  }

  await mongoose.connect(process.env.MONGO_URI);

  // Only users with ACTIVE package subscriptions.
  const subscriptions = await PackageSubscription.find({
    status: "ACTIVE"
  });

  const userIds = [
    ...new Set(subscriptions.map(s => Number(s.userId)))
  ];

  const users = await User.find({
    userId: { $in: userIds },
    isToppedUp: true,
    topUpAmount: { $gt: 0 },
    isBlocked: { $ne: true }
  });

  const userMap = new Map(
    users.map(user => [Number(user.userId), user])
  );

  const eligible = [];
  const skipped = [];

  for (const subscription of subscriptions) {
    const userId = Number(subscription.userId);
    const user = userMap.get(userId);

    if (!user) continue;

    const realCount = Math.max(
      0,
      Number(user.realGlobalTeamCount || 0)
    );

    if (realCount > TARGET_TEAM) {
      skipped.push({
        userId,
        reason: `Real team ${realCount} is above 100`
      });
      continue;
    }

    eligible.push({
      user,
      subscription,
      realCount
    });
  }

  console.log("\n========== DRY RUN REPORT ==========");
  console.log("Active subscriptions:", subscriptions.length);
  console.log("Eligible users:", eligible.length);
  console.log("Skipped users:", skipped.length);

  for (const item of eligible) {
    console.log(
      `User ${item.user.userId} | Global ${item.user.globalTeamCount} -> 100` +
      ` | Package team ${item.user.packageTeamCount || 0} -> 100` +
      ` | Subscription ${item.subscription._id}`
    );
  }

  for (const item of skipped) {
    console.log("SKIPPED:", item.userId, item.reason);
  }

  console.log("\nNo database changes have been made yet.");

  const answer = (
    await ask("\nType YES to apply these changes, or NO to cancel: ")
  ).trim().toUpperCase();

  if (answer !== "YES") {
    console.log("Cancelled. No changes made.");
    return;
  }

  let updatedUsers = 0;
  let updatedSubscriptions = 0;

  for (const item of eligible) {
    const { user, subscription, realCount } = item;

    // Preserve real team count. Adjust demo portion to make total 100.
    const adjustedDemoCount = TARGET_TEAM - realCount;

    user.globalTeamCount = TARGET_TEAM;
    user.demoTeamCount = adjustedDemoCount;
    user.packageTeamCount = TARGET_TEAM;

    await user.save();
    updatedUsers++;

    // Only update ACTIVE subscription team progress.
    // Preserve direct qualification and all payout history.
    for (const level of subscription.levels || []) {
      level.currentTeam = TARGET_TEAM;
      level.teamQualified =
        TARGET_TEAM >= Number(level.requiredTeam || 0);
    }

    await subscription.save();
    updatedSubscriptions++;
  }

  console.log("\n========== UPDATE COMPLETE ==========");
  console.log("Users updated:", updatedUsers);
  console.log("Active subscriptions updated:", updatedSubscriptions);
  console.log("Skipped users:", skipped.length);
  console.log("Payout history and wallet balances were not changed.");
}

main()
  .catch(error => {
    console.error("SCRIPT ERROR:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    rl.close();
    await mongoose.disconnect().catch(() => {});
  });
