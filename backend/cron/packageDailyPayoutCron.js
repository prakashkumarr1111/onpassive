
"use strict";

const cron = require("node-cron");

const {
  refreshAllPackageProgress
} = require("../services/packageProgress");

const {
  processPackageDailyPayouts
} = require("../services/packageDailyPayout");

const TIMEZONE = "Asia/Kolkata";

let isRunning = false;

// ============================================
// DAILY PACKAGE PAYOUT CRON
// ============================================

function startPackageDailyPayoutCron() {

  cron.schedule(
    "23 17 * * *",
    async () => {

      if (isRunning) {
        console.log(
          "[PACKAGE CRON] Previous job still running. Skipping."
        );
        return;
      }

      isRunning = true;

      try {
        console.log(
          "[PACKAGE CRON] Started at:",
          new Date().toLocaleString("en-IN", {
            timeZone: TIMEZONE
          })
        );

        // STEP 1: Refresh team and direct qualification
        const progressResult =
          await refreshAllPackageProgress();

        console.log(
          "[PACKAGE CRON] Progress result:",
          progressResult
        );

        // STEP 2: Process daily package payouts
        const payoutResult =
          await processPackageDailyPayouts();

        console.log(
          "[PACKAGE CRON] Payout result:",
          payoutResult
        );

        console.log(
          "[PACKAGE CRON] Completed successfully"
        );

      } catch (error) {

        console.error(
          "[PACKAGE CRON ERROR]",
          error
        );

      } finally {
        isRunning = false;
      }

    },
    {
      timezone: TIMEZONE
    }
  );

  console.log(
    "[PACKAGE CRON] Scheduled daily at 12:30 AM IST"
  );
}

module.exports = {
  startPackageDailyPayoutCron
};
