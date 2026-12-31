const cron = require("node-cron");
const DemoUser = require("../models/DemoUser");

const {
    recordDemoTeamActivation
} = require("../services/globalTeamProgressService");

// ==========================================
// CREATE NEW DEMO USER
// ==========================================

async function createDemoUser() {
    try {
        const now = new Date();

        // One unique DEMO user every 2 minutes.
        const slotTime = new Date(
            Math.floor(now.getTime() / 120000) * 120000
        );

        const demoCode = `DEMO-${slotTime.getTime()}`;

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
            console.log(`[DEMO USER CRON] Created: ${demoCode}`);
        } else {
            console.log(`[DEMO USER CRON] Already exists: ${demoCode}`);
        }

        // Count this new DEMO event.
        // Ledger prevents duplicate event counting.
        await recordDemoTeamActivation(demoCode);

    } catch (error) {
        console.error("[DEMO USER CRON ERROR]", error);
    }
}

// ==========================================
// START CRON
// ==========================================

function startDemoUserCron() {
    cron.schedule(
        "*/2 * * * *",
        createDemoUser,
        {
            timezone: "Asia/Kolkata"
        }
    );

    console.log(
        "[DEMO USER CRON] Started: one DEMO every 2 minutes."
    );

    // No old DEMO users sync here.
}

module.exports = {
    startDemoUserCron,
    createDemoUser
};