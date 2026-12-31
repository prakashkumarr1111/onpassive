
const cron = require("node-cron");

const DemoUser = require("../models/DemoUser");

const {
    recordDemoTeamActivation
} = require("../services/globalTeamProgressService");


// ======================================================
// CREATE DEMO USER + UPDATE GLOBAL TEAM COUNT
// ======================================================

async function createDemoUser() {
    try {
        const now = new Date();

        // Current 5-minute slot
        const slotTime = new Date(
            Math.floor(now.getTime() / 300000) * 300000
        );

        const demoCode = `DEMO-${slotTime.getTime()}`;

        // Create only one DemoUser per 5-minute slot
        const result = await DemoUser.updateOne(
            { demoCode },
            {
                $setOnInsert: {
                    demoCode,
                    name: `Demo User ${slotTime.getTime()}`,
                    country: "India",
                    packageAmount: 30,
                    isDemo: true,
                    createdAt: now
                }
            },
            { upsert: true }
        );

        if (result.upsertedCount > 0) {
            console.log(
                `[DEMO USER CRON] Created: ${demoCode}`
            );
        } else {
            console.log(
                `[DEMO USER CRON] Already exists: ${demoCode}`
            );
        }

        // Always attempt counting.
        // DemoTeamLedger prevents duplicate counting.
        await recordDemoTeamActivation(demoCode);

    } catch (error) {
        console.error(
            "[DEMO USER CRON ERROR]",
            error
        );
    }
}


// ======================================================
// RETRY OLD DEMO USERS
// This helps recover counting failures.
// ======================================================

async function syncPendingDemoUsers() {
    try {
        const demoUsers = await DemoUser.find({
            isDemo: true
        })
            .select("demoCode")
            .sort({ createdAt: 1 })
            .lean();

        let synced = 0;

        for (const demoUser of demoUsers) {
            try {
                const result = await recordDemoTeamActivation(
                    demoUser.demoCode
                );

                if (result.success) {
                    synced += result.countedUsers;
                }

            } catch (error) {
                console.error(
                    `[DEMO USER SYNC ERROR] ${demoUser.demoCode}:`,
                    error.message
                );
            }
        }

        console.log(
            `[DEMO USER SYNC] Completed. New counts: ${synced}`
        );

    } catch (error) {
        console.error(
            "[DEMO USER SYNC ERROR]",
            error
        );
    }
}


// ======================================================
// START CRON
// ======================================================

function startDemoUserCron() {

    // Every 5 minutes create one DemoUser
    cron.schedule("*/2 * * * *", async () => {
        await createDemoUser();
    });

    // Retry previous DemoUsers every 10 minutes
    cron.schedule("*/10 * * * *", async () => {
        await syncPendingDemoUsers();
    });

    console.log(
        "[DEMO USER CRON] Scheduled: 1 user every 2 minutes."
    );

    console.log(
        "[DEMO USER CRON] Pending DemoUser sync: every 10 minutes."
    );
}


module.exports = {
    startDemoUserCron,
    createDemoUser,
    syncPendingDemoUsers
};
