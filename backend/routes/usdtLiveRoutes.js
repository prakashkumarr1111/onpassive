
const express = require("express");
const router = express.Router();

const UsdtLiveTransaction = require("../models/UsdtLiveTransaction");
const Deposit = require("../models/Deposit");

// GET /api/live-transactions
router.get("/", async (req, res) => {
  try {
    const limit = Math.min(
      Math.max(parseInt(req.query.limit, 10) || 100, 1),
      200
    );

    const category = String(req.query.category || "").toUpperCase();

    // 1 January 2027, 00:00:00 India time
    const startDate = new Date("2026-12-31T18:30:00.000Z");

    // 1. Existing blockchain transactions
    const filter = {
      transactionDate: { $gte: startDate }
    };

    if (["CENTRAL_WALLET", "USDT_15_35"].includes(category)) {
      filter.categories = category;
    }

    const liveTransactions = await UsdtLiveTransaction.find(filter)
      .sort({ blockNumber: -1, logIndex: -1 })
      .limit(limit)
      .lean();

    // 2. Deposit collection entries from 1 January 2027 onwards
    const depositFilter = {
      status: "approved",
      currency: "USDT",
      createdAt: { $gte: startDate },
      txnHash: { $exists: true, $nin: ["", null] }
    };

    const deposits = await Deposit.find(depositFilter)
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    // 3. Convert deposits to existing frontend format
    const formattedDeposits = deposits.map((deposit) => ({
      _id: String(deposit._id),
      txHash: String(deposit.txnHash).trim(),
      logIndex: -1,
      amount: Number(deposit.amount?.toString() || 0),
      transactionDate: deposit.createdAt,
      transactionUrl: `https://bscscan.com/tx/${deposit.txnHash}`,
      source: "DEPOSIT"
    }));

    // 4. Merge both collections
    const combined = [
      ...liveTransactions,
      ...formattedDeposits
    ];

    // 5. Remove duplicate transaction hashes
    const uniqueTransactions = [];
    const seen = new Set();

    for (const tx of combined) {
      const hash = String(tx.txHash || "").toLowerCase();

      const key = hash
        ? hash
        : `${tx._id}-${tx.logIndex}`;

      if (seen.has(key)) continue;

      seen.add(key);
      uniqueTransactions.push(tx);
    }

    // 6. Latest entries first
    uniqueTransactions.sort((a, b) => {
      return (
        new Date(b.transactionDate || 0).getTime() -
        new Date(a.transactionDate || 0).getTime()
      );
    });

    const transactions = uniqueTransactions.slice(0, limit);

    res.json({
      success: true,
      count: transactions.length,
      transactions
    });

  } catch (error) {
    console.error("[LIVE TRANSACTIONS API]", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch transactions"
    });
  }
});

module.exports = router;
