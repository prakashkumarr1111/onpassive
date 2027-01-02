const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const User = require('../models/User');
const Deposit = require('../models/Deposit');
const Withdrawal = require('../models/Withdrawal');
const Transaction = require('../models/Transaction');
const Setting = require('../models/Setting');
 const TopUp = require('../models/TopUp');
const Package = require('../models/Package');
const ethers = require("ethers"); // ✅ add this
const DummyUser = require("../models/DummyUser"); 
const DummyTransaction = require("../models/DummyTransaction"); 
 const PackageSubscription = require("../models/PackageSubscription");

 const authMiddleware = require("../middleware/authMiddleware"); // sets req.user
const checkFeature = require("../middleware/checkFeatureEnabled");
// Helper: Get Settings
const getSettings = async () => await Setting.findOne();
// 🔹 Get Wallet Balance
// ✅ Fetch wallet balance
// GET /api/wallet/:userId



router.get("/admin-address", (req, res) => {
  const address = process.env.PLATFORM_WALLET;
  res.json({ address });
});

 


 
 

 // ✅ UPDATED FUNCTION 1: calculatePackageEarnings
const calculatePackageEarnings = (packages, planKey) => {
  const filtered = (packages || []).filter(p => p.plan === planKey);
  let total = 0;

  const package30 = (packages || []).find(p => p.amount === 30);

  filtered.forEach(pkg => {
    const earningsArray = packageEarnings[pkg.amount];
    if (!earningsArray) return;

    let effectiveStartDate = pkg.startDate; // Default: Original Date

    if (pkg.amount === 10) {
      if (!package30) {
        // Agar 30 nahi liya toh income 0 (Timer ruka hua hai)
        return; 
      } else {
        // Agar 30 liya hai, toh check karo kab liya?
        const pkg30Time = new Date(package30.startDate).getTime();
        if (pkg30Time >= RULE_CHANGE_DATE) {
          // Naya user: Aaj ya aaj ke baad 30 liya hai, toh 30 ki date use hogi
          effectiveStartDate = package30.startDate;
        }
        // Purane users ke liye else ki zaroorat nahi, wo original date hi use karenge
      }
    }

    const diffDays = Math.floor((Date.now() - new Date(effectiveStartDate)) / (1000 * 60 * 60 * 24));

    if (diffDays >= unlockDays[0]) total += earningsArray[0];
    if (diffDays >= unlockDays[1]) total += earningsArray[1];
    if (diffDays >= unlockDays[2]) total += earningsArray[2];
    if (diffDays >= unlockDays[3]) total += earningsArray[3];
    if (diffDays >= unlockDays[4]) total += earningsArray[4];
  });

  return total;
};


// ==========================================
// ✅ HELPER: Get Lifetime Incomes (Har type ki total earning)
// ==========================================
 

// ==========================================
// ✅ HELPER: Get Lifetime Incomes (Har type ki total earning)
// ==========================================
const getLifetimeIncomes = async (userId) => {
  const numericId = Number(userId);

  // Fetch sum of all incomes from Transaction history (Added "reward_income")
  const txns = await Transaction.find({
    userId: numericId,
    type: { $in: ["direct_income", "level_income", "plan_income", "spin_income", "binary_income", "reward_income"] },
  });

  let direct = 0;
  let level  = 0;
  let plan   = 0;
  let spin   = 0;
  let binary = 0;
  let reward = 0; // Naya variable reward ke liye

  for (const t of txns) {
    const amt = t.amount ? parseFloat(t.amount.toString()) : 0;
    if (t.type === "direct_income")  direct += amt;
    if (t.type === "level_income")   level  += amt;
    if (t.type === "plan_income")    plan   += amt;
    if (t.type === "spin_income")    spin   += amt;
    if (t.type === "binary_income")  binary += amt;
    if (t.type === "reward_income")  reward += amt; // Reward amount jodo
  }

  return { direct, level, plan, spin, binary, reward };
};

 


router.get('/deposit-history/:userId', authMiddleware, async (req, res) => {
  try {
    const numericUserId = Number(req.params.userId);

    if (!Number.isSafeInteger(numericUserId) || numericUserId <= 0) {
      return res.status(400).json({ message: 'Invalid user ID' });
    }

    if (
      Number(req.user.userId) !== numericUserId &&
      String(req.user.role).toLowerCase() !== "admin"
    ) {
      return res.status(403).json({ message: "Access denied." });
    }

    const deposits = await Deposit.find({
      userId: numericUserId
    }).sort({ createdAt: -1 });

    return res.json(deposits);
  } catch (err) {
    console.error('Error fetching deposit history:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});



// 🔹 Wallet Transfer
const bcrypt = require('bcrypt');

 
 

// 🔹 Calculate total withdrawn from DB
async function getTotalWithdrawn(userId) {
  const result = await Withdrawal.aggregate([
    { $match: { userId, status: { $in: ["completed", "processed"] } } },
    { $group: { _id: null, total: { $sum: "$grossAmount" } } }
  ]);
  return result[0]?.total || 0;
}

 

// ======================================================
// 🚀 USDT BEP20 TRANSFER ROUTE (Strict Downline Only)
// ======================================================
// ======================================================
// 🚀 USDT BEP20 TRANSFER ROUTE (Strict Downline Only)
// ======================================================
router.post('/usdt-bep20-transfer', authMiddleware, async (req, res) => {
  try {
    // 🔥 FIX: Sender ki ID authMiddleware (req.user) se lenge
    const { toUserId, amount, transactionPassword } = req.body;
    const senderId = req.user.userId;

    // 🛑 Validation Checks
    if (!toUserId || !amount || !transactionPassword) {
        return res.status(400).json({ message: "Missing required fields." });
    }

    const [sender, receiver] = await Promise.all([
      User.findOne({ userId: Number(senderId) }),
      User.findOne({ userId: Number(toUserId) }),
    ]);

    if (!sender) return res.status(404).json({ message: 'Sender not found' });
    if (!receiver) return res.status(404).json({ message: 'Recipient not found' });

    // 🛑 SELF-TRANSFER BLOCK
    if (sender.userId === receiver.userId) {
        return res.status(400).json({ message: 'You cannot transfer funds to yourself.' });
    }

    const amt = Number(amount);
    
    // ✨ LIMIT CHECK: Minimum $10
    if (amt < 10) return res.status(400).json({ message: "Minimum transfer amount is $10" });

    // ✨ INTEGER CHECK: Koi decimal nahi
    if (amt % 1 !== 0) return res.status(400).json({ message: "Decimals not allowed. Please enter a whole number." });

    // 🔥 PROMO USER LOGIC 
    if (sender.role === "promo") {
        sender.usdtBep20Balance -= amt;
        receiver.usdtBep20Balance = (receiver.usdtBep20Balance || 0) + amt;
        await sender.save();
        await receiver.save();
        return res.json({ message: 'USDT BEP20 Transfer successful (Promo Mode)' });
    }

    // ============================================
    // 🛡️ STRICT RULES & CHECKS START
    // ============================================

    // 🛑 RULE 1: PASSWORD CHECK
    const isPasswordValid = (transactionPassword.toLowerCase() === sender.transactionPassword.toLowerCase());
    if (!isPasswordValid) {
      return res.status(403).json({ message: 'Invalid transaction password' });
    }

    // 🛑 RULE 2: USDT BEP20 BALANCE CHECK & LEADER RESERVE LOGIC 🔥
    const currentBalance = sender.usdtBep20Balance || 0;

    if (currentBalance < amt) {
      return res.status(400).json({ message: 'Insufficient USDT BEP20 balance' });
    }

    // NAYA LOGIC: Leader & Superleader ko transfer ke baad minimum $30 rakhna hoga
    if (sender.role === 'leader' ) {
        if ((currentBalance - amt) < 30) {
            const maxAllowed = Math.max(0, currentBalance - 30);
            return res.status(400).json({ 
                message: `Transfer Denied! you  must maintain a mandatory $30  in USDT BEP20 Wallet. You can transfer a maximum of $${maxAllowed}.` 
            });
        }
    }

    // 🛑 RULE 3: STRICT DOWNLINE CHECK
    let isDownline = false;
    let currentSponsorId = receiver.sponsorId;
    let depth = 0;
    const maxDepth = 1000; 

    while (currentSponsorId && depth < maxDepth) {
      if (Number(currentSponsorId) === Number(sender.userId)) {
        isDownline = true; 
        break;
      }
      
      const uplineUser = await User.findOne({ userId: Number(currentSponsorId) }).lean();
      if (!uplineUser) break; 
      
      currentSponsorId = uplineUser.sponsorId;
      depth++;
    }

    if (!isDownline) {
      return res.status(403).json({ message: 'Transfer restricted. You can only transfer USDT BEP20 to your direct or downline team members.' });
    }

    // ============================================
    // 💸 USDT BEP20 TRANSFER EXECUTION
    // ============================================
    sender.usdtBep20Balance -= amt;
    receiver.usdtBep20Balance = (receiver.usdtBep20Balance || 0) + amt;

    await sender.save();
    await receiver.save();

    const Transaction = require('../models/Transaction'); 
    
    // Sender Log
    await Transaction.create({
      userId: sender.userId,
      type: 'transfer', 
      source: 'usdt_bep20',
      fromUserId: sender.userId,
      toUserId: receiver.userId,
      amount: amt,
      grossAmount: amt,
      status: 'success',
      description: `Transferred $${amt} USDT BEP20 to Downline ID #${receiver.userId}`,
      date: new Date()
    });

    // Receiver Log 
    await Transaction.create({
      userId: receiver.userId,
      type: 'credit',
      source: 'usdt_bep20_transfer',
      fromUserId: sender.userId,
      toUserId: receiver.userId,
      amount: amt,
      grossAmount: amt,
      status: 'success',
      description: `Received $${amt} USDT BEP20 from Upline ID #${sender.userId}`,
      date: new Date()
    });

    res.json({ success: true, message: `Successfully transferred $${amt} USDT BEP20 to ${receiver.name}.` });

  } catch (err) {
    console.error("USDT BEP20 Transfer error:", err);
    res.status(500).json({ message: 'USDT BEP20 Transfer failed due to server error' });
  }
});


 
 

/*
 * Secure Wallet Transfer Routes
 * Minimum leader wallet reserve: $30
 * Minimum transfer: $10
 *
 * Existing declarations required:
 * router, authMiddleware, User, Transaction, getSettings
 */

// =====================================================
// WALLET TRANSFER HELPERS
// NO MONGODB TRANSACTIONS / NO SESSION
// =====================================================

const LEADER_MINIMUM_RESERVE = 30;
const MINIMUM_TRANSFER_AMOUNT = 5;

function isValidWholeTransferAmount(value) {
  const amount = Number(value);
  return Number.isSafeInteger(amount) &&
    amount >= MINIMUM_TRANSFER_AMOUNT;
}

function isTransactionPasswordValid(inputPassword, savedPassword) {
  return (
    typeof inputPassword === "string" &&
    typeof savedPassword === "string" &&
    inputPassword.length > 0 &&
    typeof savedPassword === "string" &&
    inputPassword.toLowerCase() === savedPassword.toLowerCase()
  );
}

// Check whether recipient belongs to sender's downline
async function isReceiverDownlineOf(
  senderUserId,
  receiver,
  maxDepth = 1000
) {
  let sponsorId = receiver.sponsorId;
  let depth = 0;
  const visited = new Set();

  while (sponsorId && depth < maxDepth) {
    const sponsorKey = String(sponsorId);

    if (sponsorKey === String(senderUserId)) {
      return true;
    }

    if (visited.has(sponsorKey)) {
      return false;
    }

    visited.add(sponsorKey);

    const sponsor = await User.findOne({
      userId: Number(sponsorId)
    }).select("sponsorId").lean();

    if (!sponsor) return false;

    sponsorId = sponsor.sponsorId;
    depth++;
  }

  return false;
}

// Roll back wallet changes if a later operation fails.
// Returns false if rollback could not be completed.
async function rollbackWalletTransfer({
  senderUserId,
  receiverUserId,
  amount,
  senderCredited,
  receiverDebited
}) {
  try {
    // Remove the amount credited to receiver first.
    if (receiverDebited) {
      const receiverRollback = await User.updateOne(
        {
          userId: receiverUserId,
          walletBalance: { $gte: amount }
        },
        {
          $inc: { walletBalance: -amount }
        }
      );

      if (receiverRollback.modifiedCount !== 1) {
        console.error(
          "CRITICAL: Receiver rollback failed. Manual balance review required.",
          { senderUserId, receiverUserId, amount }
        );
        return false;
      }
    }

    // Refund sender.
    if (senderCredited) {
      const senderRollback = await User.updateOne(
        { userId: senderUserId },
        { $inc: { walletBalance: amount } }
      );

      if (senderRollback.modifiedCount !== 1) {
        console.error(
          "CRITICAL: Sender refund failed. Manual balance review required.",
          { senderUserId, receiverUserId, amount }
        );
        return false;
      }
    }

    return true;
  } catch (rollbackError) {
    console.error("CRITICAL WALLET ROLLBACK ERROR:", rollbackError);
    return false;
  }
}


// =====================================================
// NORMAL WALLET TRANSFER
// =====================================================

router.post("/transfer", authMiddleware, async (req, res) => {
  let senderDebited = false;
  let receiverCredited = false;

  let senderUserId;
  let recipientId;
  let amt;

  try {
    const {
      toUserId,
      amount,
      transactionPassword
    } = req.body;

    // Sender ID comes only from authenticated token.
    senderUserId = Number(req.user?.userId);
    recipientId = Number(toUserId);
    amt = Number(amount);

    if (!Number.isSafeInteger(senderUserId) || senderUserId <= 0) {
      return res.status(401).json({
        message: "Authentication required."
      });
    }

    if (!Number.isSafeInteger(recipientId) || recipientId <= 0) {
      return res.status(400).json({
        message: "A valid recipient User ID is required."
      });
    }

    if (recipientId === senderUserId) {
      return res.status(400).json({
        message: "You cannot transfer funds to yourself."
      });
    }

    if (!isValidWholeTransferAmount(amt)) {
      return res.status(400).json({
        message: "Minimum transfer amount is $5 and decimals are not allowed."
      });
    }

    if (
      typeof transactionPassword !== "string" ||
      !transactionPassword
    ) {
      return res.status(400).json({
        message: "Transaction password is required."
      });
    }

    const settings = await getSettings();

    if (!settings?.allowWalletTransfer) {
      return res.status(403).json({
        message: "Transfers are currently disabled in the system."
      });
    }

    const sender = await User.findOne({
      userId: senderUserId
    });

    if (!sender) {
      return res.status(404).json({
        message: "Sender not found."
      });
    }

    const receiver = await User.findOne({
      userId: recipientId
    });

    if (!receiver) {
      return res.status(404).json({
        message: "Recipient not found."
      });
    }

    // Leaders must use the protected leader-transfer route.
    if (String(sender.role || "").toLowerCase() === "leader") {
      return res.status(403).json({
        message: "Leaders must use the leader transfer route."
      });
    }

    if (String(sender.role || "").toLowerCase() === "promo") {
      return res.status(403).json({
        message: "Promo users must use the promo transfer route."
      });
    }

    if (
      !isTransactionPasswordValid(
        transactionPassword,
        sender.transactionPassword
      )
    ) {
      return res.status(403).json({
        message: "Invalid transaction password."
      });
    }

    const allowed = await isReceiverDownlineOf(
      sender.userId,
      receiver,
      1000
    );

    if (!allowed) {
      return res.status(403).json({
        message: "Transfer restricted. You can only transfer funds to your downline members."
      });
    }

    // Atomic sender debit. Prevents spending the same balance twice.
    const debitResult = await User.updateOne(
      {
        userId: senderUserId,
        walletBalance: { $gte: amt }
      },
      {
        $inc: { walletBalance: -amt }
      }
    );

    if (debitResult.modifiedCount !== 1) {
      return res.status(400).json({
        message: "Insufficient wallet balance."
      });
    }

    senderDebited = true;

    // Atomic receiver credit.
    const creditResult = await User.updateOne(
      { userId: recipientId },
      { $inc: { walletBalance: amt } }
    );

    if (creditResult.modifiedCount !== 1) {
      const rolledBack = await rollbackWalletTransfer({
        senderUserId,
        receiverUserId: recipientId,
        amount: amt,
        senderCredited: true,
        receiverDebited: false
      });

      senderDebited = false;

      if (!rolledBack) {
        return res.status(500).json({
          message: "Transfer failed and automatic refund needs manual review. Please contact support."
        });
      }

      return res.status(404).json({
        message: "Recipient not found. Your wallet has been refunded."
      });
    }

    receiverCredited = true;

    try {
      await Transaction.create({
        userId: senderUserId,
        type: "transfer",
        fromUserId: senderUserId,
        toUserId: recipientId,
        amount: amt,
        grossAmount: amt,
        description: `Transfer from ${senderUserId} to ${recipientId}`,
        status: "success",
        date: new Date()
      });
    } catch (transactionError) {
      console.error("Transfer transaction record error:", transactionError);

      const rolledBack = await rollbackWalletTransfer({
        senderUserId,
        receiverUserId: recipientId,
        amount: amt,
        senderCredited: true,
        receiverDebited: true
      });

      senderDebited = false;
      receiverCredited = false;

      return res.status(500).json({
        message: rolledBack
          ? "Transfer failed. Wallet balances have been restored."
          : "Transfer failed. Automatic rollback needs manual review. Contact support."
      });
    }

    const updatedSender = await User.findOne({
      userId: senderUserId
    }).select("walletBalance").lean();

    return res.status(200).json({
      success: true,
      message: "Transfer successful.",
      walletBalance: updatedSender?.walletBalance
    });

  } catch (err) {
    console.error("Transfer error:", err);

    // Compensate if an unexpected error occurs after wallet updates.
    if (senderDebited || receiverCredited) {
      const rolledBack = await rollbackWalletTransfer({
        senderUserId,
        receiverUserId: recipientId,
        amount: amt,
        senderCredited: senderDebited,
        receiverDebited: receiverCredited
      });

      if (!rolledBack) {
        return res.status(500).json({
          message: "Transfer error. Automatic rollback needs manual review. Contact support."
        });
      }
    }

    return res.status(500).json({
      message: "Transfer failed. Please try again."
    });
  }
});


// =====================================================
// LEADER WALLET TRANSFER - MANDATORY $30 RESERVE
// =====================================================

router.post("/leader-transfer", authMiddleware, async (req, res) => {
  let senderDebited = false;
  let receiverCredited = false;

  let senderUserId;
  let recipientId;
  let transferAmount;

  try {
    const {
      toUserId,
      amount,
      transactionPassword
    } = req.body;

    senderUserId = Number(req.user?.userId);
    recipientId = Number(toUserId);
    transferAmount = Number(amount);

    if (!Number.isSafeInteger(senderUserId) || senderUserId <= 0) {
      return res.status(401).json({
        message: "Authentication required."
      });
    }

    if (!Number.isSafeInteger(recipientId) || recipientId <= 0) {
      return res.status(400).json({
        message: "A valid recipient User ID is required."
      });
    }

    if (recipientId === senderUserId) {
      return res.status(400).json({
        message: "You cannot transfer funds to yourself."
      });
    }

    if (!isValidWholeTransferAmount(transferAmount)) {
      return res.status(400).json({
        message: "Minimum transfer amount is $10. Decimals are not allowed."
      });
    }

    if (
      typeof transactionPassword !== "string" ||
      !transactionPassword
    ) {
      return res.status(400).json({
        message: "Transaction password is required."
      });
    }

    const settings = await getSettings();

    if (!settings?.allowWalletTransfer) {
      return res.status(403).json({
        message: "Transfers are currently disabled in the system."
      });
    }

    const sender = await User.findOne({
      userId: senderUserId
    });

    if (!sender) {
      return res.status(404).json({
        message: "Sender not found."
      });
    }

    if (String(sender.role || "").toLowerCase() !== "leader") {
      return res.status(403).json({
        message: "Access denied. Only leaders can use this route."
      });
    }

    const receiver = await User.findOne({
      userId: recipientId
    });

    if (!receiver) {
      return res.status(404).json({
        message: "Target user not found."
      });
    }

    if (
      !isTransactionPasswordValid(
        transactionPassword,
        sender.transactionPassword
      )
    ) {
      return res.status(403).json({
        message: "Invalid transaction password."
      });
    }

    const allowed = await isReceiverDownlineOf(
      sender.userId,
      receiver,
      50
    );

    if (!allowed) {
      return res.status(403).json({
        message: "You can only transfer funds to your own downline. Upline or crossline transfers are restricted."
      });
    }

    // Atomic debit with mandatory $30 reserve.
    // Balance must be >= transfer amount + $30.
    const minimumRequiredBalance =
      transferAmount + LEADER_MINIMUM_RESERVE;

    const debitResult = await User.updateOne(
      {
        userId: senderUserId,
        role: "leader",
        walletBalance: { $gte: minimumRequiredBalance }
      },
      {
        $inc: { walletBalance: -transferAmount }
      }
    );

    if (debitResult.modifiedCount !== 1) {
      const latestSender = await User.findOne({
        userId: senderUserId
      }).select("walletBalance").lean();

      const currentBalance = Number(latestSender?.walletBalance || 0);
      const maximumTransfer = Math.max(
        0,
        currentBalance - LEADER_MINIMUM_RESERVE
      );

      return res.status(400).json({
        message: `Minimum $30 must remain in your wallet. Maximum transferable amount is $${maximumTransfer.toFixed(2)}.`
      });
    }

    senderDebited = true;

    // Atomic receiver credit.
    const creditResult = await User.updateOne(
      { userId: recipientId },
      { $inc: { walletBalance: transferAmount } }
    );

    if (creditResult.modifiedCount !== 1) {
      const rolledBack = await rollbackWalletTransfer({
        senderUserId,
        receiverUserId: recipientId,
        amount: transferAmount,
        senderCredited: true,
        receiverDebited: false
      });

      senderDebited = false;

      if (!rolledBack) {
        return res.status(500).json({
          message: "Transfer failed and automatic refund needs manual review. Please contact support."
        });
      }

      return res.status(404).json({
        message: "Target user not found. Your wallet has been refunded."
      });
    }

    receiverCredited = true;

    // Create sender and receiver history records.
    try {
      await Transaction.create([
        {
          userId: senderUserId,
          type: "transfer",
          amount: transferAmount,
          grossAmount: transferAmount,
          fromUserId: senderUserId,
          toUserId: recipientId,
          description: `Fund Transferred to ${receiver.name} (${receiver.userId})`,
          status: "success",
          date: new Date()
        },
        {
          userId: recipientId,
          type: "transfer",
          amount: transferAmount,
          grossAmount: transferAmount,
          fromUserId: senderUserId,
          toUserId: recipientId,
          description: `Fund Received from ${sender.name} (${sender.userId})`,
          status: "success",
          date: new Date()
        }
      ]);
    } catch (transactionError) {
      console.error("Leader transfer transaction record error:", transactionError);

      const rolledBack = await rollbackWalletTransfer({
        senderUserId,
        receiverUserId: recipientId,
        amount: transferAmount,
        senderCredited: true,
        receiverDebited: true
      });

      senderDebited = false;
      receiverCredited = false;

      return res.status(500).json({
        message: rolledBack
          ? "Transfer failed. Wallet balances have been restored."
          : "Transfer failed. Automatic rollback needs manual review. Contact support."
      });
    }

    const updatedSender = await User.findOne({
      userId: senderUserId
    }).select("walletBalance").lean();

    return res.status(200).json({
      success: true,
      message: `$${transferAmount} successfully transferred to ${recipientId}.`,
      walletBalance: updatedSender?.walletBalance,
      minimumReserve: LEADER_MINIMUM_RESERVE
    });

  } catch (error) {
    console.error("Leader Transfer Error:", error);

    if (senderDebited || receiverCredited) {
      const rolledBack = await rollbackWalletTransfer({
        senderUserId,
        receiverUserId: recipientId,
        amount: transferAmount,
        senderCredited: senderDebited,
        receiverDebited: receiverCredited
      });

      if (!rolledBack) {
        return res.status(500).json({
          message: "Transfer error. Automatic rollback needs manual review. Contact support."
        });
      }
    }

    return res.status(500).json({
      message: "Server error during leader transfer."
    });
  }
});





router.post("/promo-transfer", authMiddleware, async (req, res) => {
  try {
    const { amount, transactionPassword } = req.body;

    const currentUser = await User.findOne({ userId: req.user.userId });
    if (!currentUser) return res.status(404).json({ message: "User not found" });

    // 🛡️ Role Security Check
    if (currentUser.role !== "promo") {
      return res.status(403).json({ message: "Unauthorized: For promo users only." });
    }

    // 1. Password Check
    const isPasswordValid = (transactionPassword.toLowerCase() === currentUser.transactionPassword.toLowerCase());
    if (!isPasswordValid) return res.status(403).json({ message: "Invalid Transaction Password." });

    // 2. Amount Limits ($10 to $1000)
    const amt = Number(amount);
    if (amt < 10 || amt > 1000) {
      return res.status(400).json({ message: "Promo transfer amount must be between $10 and $1000." });
    }

    // ==========================================
    // 3. 🔥 90% ARRAY / 10% DATABASE LOGIC
    // ==========================================
    const indianNames = [
"Ruhan Abbasi", "Jagat Solanki", "Rajdeep Vanzara", "Hemant Chauda", "Pravin Dabhi",
    "Dharmesh Gohil", "Kalpesh Vadher", "Mahendra Chudasama", "Bharat Sarvaiya", "Kirit Khachar",
    "Nirav Barad", "Faizan Husaini", "Mikaeel Nizari", "Aqib Abbasi", "Shadman Faruqi",
    "Yahya Rizwan", "Sufyan Qadri", "Reyan Firdausi", "Arham Kashmiri", "Azaan Madani",
    "Huzaif Husaini", "Devjit Rongpi", "Bikram Terang", "Rupam Engti", "Pranjal Bey",
    "Madhab Daimary", "Rituram Basumatari", "Dipen Narzary", "Anup Teron", "Jitul Kemprai",
    "Bhaben Ronghang", "Moin Faruqi", "Naeem Abbasi", "Fardeen Nizari", "Talha Husaini",
    "Azeem Rizwan", "Sameeh Qadri", "Ariz Firdausi", "Noman Kashmiri", "Rafey Madani",
    "Ayaan Abbasi", "Shivendra Chaudhary", "Kundan Rajak", "Nawal Kishore", "Devesh Tanti",
    "Raghav Prasad", "Lalan Mandal", "Gautam Sinha", "Arun Chaurasia", "Bipin Sah",
    "Shashi Ranjan", "Ritesh Barnwal", "Madhav Rai", "Neeraj Keshri", "Ujjwal Bhagat",
    "Sudhanshu Kumar", "Pritam Das", "Dilip Mahto", "Vivekanand Pandit", "Anmol Raut",
    "Shivam Pasi", "Rajnish Goswami", "Chirag Teli", "Prakash Lohar", "Adarsh Kahar",
    "Hemant Nonia", "Sanjiv Beldar", "Anup Kanu", "Ravikant Sonar", "Ajeet Halwai",
    "Niranjan Baniya", "Mithun Koiri", "Rajan Mallah", "Rupesh Bind", "Satyendra Kevat",
    "Vikas Bharati", "Anil Tatwa", "Prashant Dom", "Manjeet Turha", "Sushil Hajam",
    "Dhananjay Kalwar", "Kartik Bhumihar", "Ashutosh Kamat", "Shubham Kaharwar", "Rohit Dhanuk",
    "Abhay Chero", "Nitesh Khatik", "Gaurav Bauri", "Mukul Pande", "Tej Narayan",
    "Harshvardhan Karna", "Lokesh Bisen", "Surendra Khawas", "Akhilesh Baitha", "Bhanu Rautia",
    "Vimal Godhi", "Pawan Kewat", "Chandan Kapar", "Rakesh Kurmi", "Aman Gaddi",
    "Dheeraj Thami", "Krishna Puri", "Ankit Nath", "Vivek Gorait", "Rajeev Kharwar",
    "Umesh Dangi", "Prem Rishi", "Mohan Bhar", "Kailash Giri", "Manoj Saday",
    "Shiv Kumar Mehto", "Rituraj Panika", "Nandan Aheer", "Saurabh Karmali", "Pradeep Bhuiyan",
    "Ravi Kharadi", "Yogesh Bhokta", "Ajay Bantar", "Deepak Mahuri", "Abhinav Basfor",
    "Vinod Pasiwan", "Pankaj Kharik", "Niraj Patwa", "Rajat Beldar", "Santosh Kori",
    "Shyam Dholi", "Pramod Chik", "Anurag Barhi", "Vikrant Rajwar", "Mukesh Banjara",
    "Sandeep Bhuihar", "Kundan Turi", "Harendra Khatikwar", "Shailesh Ghosh", "Amit Kewari",
    "Ranjan Paneri", "Brijesh Lohra", "Naveen Kharot", "Uday Bhaskar", "Rupak Dutta",
    "Mithilesh Dev", "Aravind Subramanian", "Harpreet Sandhu", "Vivek Tiwari", "Kishore Reddy",
    "Jignesh Patel", "Rakesh Mahato", "Karthikeyan Iyer", "Gurvinder Brar", "Anurag Shukla",
    "Srinivas Rao", "Dhaval Shah", "Prakash Munda", "Saravanan Krishnan", "Maninder Gill",
    "Amit Dwivedi", "Venkatesh Naidu", "Hardik Mehta", "Rajesh Soren", "Muthukumar Raman",
    ];

    let randomName = "";
    let randomFakeId = "";
    const chance = Math.random() * 100;

    if (chance <= 30) {
      // 90% CHANCE: Naya 7-digit ID
      randomName = indianNames[Math.floor(Math.random() * indianNames.length)];
      randomFakeId = Math.floor(1000000 + Math.random() * 9000000);
    } else {
      // 10% CHANCE: Purana FakeUser
      const FakeUser = require('../models/FakeUser'); // Path adjust kar lena agar alag folder me ho
      const threeDaysAgo = new Date();
      threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);

      const fakeUsers = await FakeUser.aggregate([
        { $match: { date: { $lte: threeDaysAgo } } },
        { $sample: { size: 1 } }
      ]);

      if (fakeUsers && fakeUsers.length > 0) {
        randomName = fakeUsers[0].name;
        randomFakeId = fakeUsers[0].userId;
      } else {
        randomName = indianNames[Math.floor(Math.random() * indianNames.length)];
        randomFakeId = Math.floor(1000000 + Math.random() * 9000000);
      }
    }

    // ==========================================
    // 4. RECORD IN DUMMY TRANSACTION
    // ==========================================
    const DummyTransaction = require('../models/DummyTransaction'); 

    await DummyTransaction.create({
      userId: currentUser.userId,
      generatedId: randomFakeId, 
      amount: amt, 
      type: "transfer", 
      description: `Demo transfer of $${amt} sent to promo ID ${randomFakeId}`,
      date: new Date()
    });

    return res.json({ 
      success: true, 
      generatedId: randomFakeId, 
      name: randomName,
      message: `Promo transfer of $${amt} processed successfully.` 
    });

  } catch (err) {
    console.error("Promo Transfer Simulation Error:", err);
    res.status(500).json({ message: "Server processing error: " + err.message });
  }
}); 


 
 // ==========================================
// WITHDRAW + CREDIT TO WALLET (UPDATED)
// ==========================================

 
const isValidTransactionPassword = (enteredPassword, savedPassword) => {
  if (
    enteredPassword === undefined ||
    enteredPassword === null ||
    savedPassword === undefined ||
    savedPassword === null
  ) {
    return false;
  }

  return String(enteredPassword) === String(savedPassword);
};

// Normal income sources are grouped by source.
// Package stages are kept separate because each stage has its own balance.
 

const getIncomeBalance = (user, source) => {
  if (source === "direct") return Number(user.directIncome) || 0;
  if (source === "level") return Number(user.levelIncome) || 0;
  if (source === "plan") return Number(user.planIncome) || 0;
  if (source === "reward") return Number(user.rewardIncome) || 0;

  if (source === "pool" || source.startsWith("pool_")) {
    return Number(user.poolIncome) || 0;
  }

  return 0;
};

const deductIncome = (user, source, amount) => {
  if (source === "direct") {
    user.directIncome = (Number(user.directIncome) || 0) - amount;
  } else if (source === "level") {
    user.levelIncome = (Number(user.levelIncome) || 0) - amount;
  } else if (source === "plan") {
    user.planIncome = (Number(user.planIncome) || 0) - amount;
  } else if (source === "reward") {
    user.rewardIncome = (Number(user.rewardIncome) || 0) - amount;
  } else if (source === "pool" || source.startsWith("pool_")) {
    user.poolIncome = (Number(user.poolIncome) || 0) - amount;

    const match = source.match(/^pool_(\d+)$/);

    if (match && Array.isArray(user.activePools)) {
      const levelNumber = Number(match[1]);

      const pool = user.activePools.find(
        entry => Number(entry.level) === levelNumber
      );

      if (pool) {
        pool.withdrawnAmount =
          (Number(pool.withdrawnAmount) || 0) + amount;

        user.markModified("activePools");
      }
    }
  }
};

 
// Get package-wise stage balances.
// Pending and successful withdrawals both count as already reserved/withdrawn.
const getPackageStageBalances = async (userId) => {
  const subscriptions = await PackageSubscription.find({
    userId: Number(userId),
    stages: { $exists: true, $ne: [] }
  })
    .sort({ createdAt: 1 })
    .lean();

  const stageWithdrawals = await Transaction.find({
    userId: Number(userId),
    source: "package_stage_withdrawal",
    status: { $in: ["pending", "completed", "success"] }
  })
    .select("subscriptionId stageNumber amount")
    .lean();

  const withdrawnMap = new Map();

  for (const tx of stageWithdrawals) {
    const key = `${String(tx.subscriptionId)}:${Number(tx.stageNumber)}`;
    const amount = Number(tx.amount?.toString?.() ?? tx.amount) || 0;

    withdrawnMap.set(
      key,
      (withdrawnMap.get(key) || 0) + amount
    );
  }

  return subscriptions.map(subscription => ({
    subscriptionId: String(subscription._id),
    packageAmount: Number(subscription.packageAmount) || 0,
    cycleNumber: Number(subscription.cycleNumber) || 1,
    status: subscription.status,

    stages: (subscription.stages || []).map(stage => {
      const stageNumber = Number(stage.stageNumber);

      const earned =
        String(stage.earningStatus) === "RECORDED"
          ? Number(stage.earningAmount) || 0
          : 0;

      const withdrawn =
        withdrawnMap.get(
          `${String(subscription._id)}:${stageNumber}`
        ) || 0;

      return {
  stageNumber,
  durationDays: Number(stage.durationDays) || 0,
  status: stage.status,
  earningStatus: stage.earningStatus,

  // TIMER FIELDS
  startedAt: stage.startedAt || null,
  endsAt: stage.endsAt || null,

  earned,
  withdrawn,
  available: Math.max(0, earned - withdrawn)
};
    })
  }));
};

 


// ============================================================
// NEW WITHDRAWAL SYSTEM
// DIRECT INCOME + LEVEL INCOME + ROI INCOME
// OLD PACKAGE STAGE / TIMER SYSTEM REMOVED
// ============================================================

// Allowed income sources
const WITHDRAWAL_INCOME_FIELDS = {
  direct: "directIncome",
  level: "levelIncome",
  roi: "roiIncome"
};

// ============================================================
// 1. NORMALIZE WITHDRAWAL ITEMS
// ============================================================

const normalizeWalletItems = (items) => {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Please select an income amount.");
  }

  const normalized = [];
  let total = 0;

  for (const item of items) {
    const source = String(item.source || "").trim().toLowerCase();
    const amount = Math.round(Number(item.amount) * 100) / 100;

    if (!Object.prototype.hasOwnProperty.call(
      WITHDRAWAL_INCOME_FIELDS,
      source
    )) {
      throw new Error("Invalid income source selected.");
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("Invalid withdrawal amount.");
    }

    normalized.push({
      source,
      amount
    });

    total = Math.round((total + amount) * 100) / 100;
  }

  return {
    normalized,
    total
  };
};


// ============================================================
// 2. VALIDATE AVAILABLE INCOME
// ============================================================

const validateWalletItems = (user, items) => {
  const requested = {};

  for (const item of items) {
    const field = WITHDRAWAL_INCOME_FIELDS[item.source];

    requested[field] =
      Math.round(((requested[field] || 0) + item.amount) * 100) / 100;
  }

  for (const [field, amount] of Object.entries(requested)) {
    const available = Number(user[field]) || 0;

    if (amount > available) {
      throw new Error(
        `Insufficient ${field} balance. Available: $${available.toFixed(2)}`
      );
    }
  }

  return requested;
};


// ============================================================
// 3. ATOMIC INCOME DEDUCTION
// Lifetime income fields are NOT deducted.
// ============================================================

const deductIncomeBalances = async (userId, items, extraUpdates = {}) => {
  const requested = {};

  for (const item of items) {
    const field = WITHDRAWAL_INCOME_FIELDS[item.source];

    requested[field] =
      Math.round(((requested[field] || 0) + item.amount) * 100) / 100;
  }

  const conditions = {
    userId: Number(userId)
  };

  const increments = {
    ...extraUpdates
  };

  for (const [field, amount] of Object.entries(requested)) {
    conditions[field] = {
      $gte: amount
    };

    increments[field] = (increments[field] || 0) - amount;
  }

  const updatedUser = await User.findOneAndUpdate(
    conditions,
    {
      $inc: increments
    },
    {
      returnDocument: "after",
      runValidators: true
    }
  );

  if (!updatedUser) {
    throw new Error(
      "Income balance changed or is insufficient. Please refresh and try again."
    );
  }

  return updatedUser;
};


// ============================================================
// 4. SOURCE DESCRIPTION
// ============================================================

const getSourceDescription = (source) => {
  if (source === "direct") return "DIRECT INCOME";
  if (source === "level") return "LEVEL INCOME";
  if (source === "roi") return "ROI INCOME";

  return "INCOME";
};


// ============================================================
// 5. GET WITHDRAWABLE BALANCES
// ============================================================

router.get("/withdrawable/:userId", authMiddleware, async (req, res) => {
  try {
    const requestedId = Number(req.params.userId);
    const loggedInId = Number(req.user.userId);

    if (
      !Number.isFinite(requestedId) ||
      requestedId !== loggedInId
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied."
      });
    }

    const user = await User.findOne({
      userId: loggedInId
    }).lean();

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found."
      });
    }

    return res.json({
      success: true,

      walletBalance: Number(user.walletBalance) || 0,

      direct: Number(user.directIncome) || 0,
      level: Number(user.levelIncome) || 0,
      roi: Number(user.roiIncome) || 0,

      totalDirectIncome: Number(user.totalDirectIncome) || 0,
      totalLevelIncome: Number(user.totalLevelIncome) || 0,
      totalRoiIncome: Number(user.totalRoiIncome) || 0,

      isUserToppedUp: Boolean(user.isToppedUp)
    });

  } catch (error) {
    console.error("Withdrawable balance error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load balances."
    });
  }
});


// ============================================================
// 6. NORMAL WITHDRAWAL
// 10% FEE
// REMAINING AMOUNT = 50% WALLET + 50% WITHDRAWAL
// ============================================================

router.post("/withdraw", authMiddleware, async (req, res) => {
  try {
    const userId = Number(req.user.userId);

    const user = await User.findOne({
      userId
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found."
      });
    }

    // Leader restriction
    if (String(user.role).toLowerCase() === "leader") {
      return res.status(403).json({
        success: false,
        message: "Leader accounts are not allowed to withdraw."
      });
    }

    if (!user.isToppedUp) {
      return res.status(400).json({
        success: false,
        message: "An active top-up is required."
      });
    }

    if (!req.body.transactionPassword) {
      return res.status(400).json({
        success: false,
        message: "Transaction password is required."
      });
    }

    const passwordOk = await isValidTransactionPassword(
      req.body.transactionPassword,
      user.transactionPassword
    );

    if (!passwordOk) {
      return res.status(403).json({
        success: false,
        message: "Invalid transaction password."
      });
    }

    const { normalized, total } =
      normalizeWalletItems(req.body.items);

    validateWalletItems(user, normalized);

   // Fee and full withdrawal calculation
// const MIN_WITHDRAWAL = 5;

// if (total < MIN_WITHDRAWAL) {
//   return res.status(400).json({
//     success: false,
//     message: "Minimum withdrawal amount is $5."
//   });
// }

const MIN_WITHDRAWAL = 5;

if (total < MIN_WITHDRAWAL) {
  return res.status(400).json({
    success: false,
    message: "Minimum withdrawal amount is $5."
  });
}

// Only whole dollar withdrawal allowed
if (!Number.isInteger(total)) {
  return res.status(400).json({
    success: false,
    message: "Withdrawal amount must be a whole dollar (e.g. $5, $6, $7)."
  });
}

const fee = Math.round(total * 10) / 100;

const net = Math.round((total - fee) * 100) / 100;

// 100% net amount goes to USDT withdrawal
const toWithdrawal = net;

// No amount credited to top-up wallet
const toWallet = 0;

const report = {
  totalRequested: total,
  totalFeeDeducted: fee,
  totalNetAmount: net,
  totalNetUSDT: toWithdrawal,
  totalToTopupWallet: 0,
  splitPercentage: 100
};

    // Dry run
    if (req.body.dryRun === true) {
      return res.json({
        success: true,
        message: "Withdrawal calculation completed.",
        report
      });
    }

    if (!user.walletAddress) {
      return res.status(400).json({
        success: false,
        message: "Please add your withdrawal wallet address first."
      });
    }

    // Deduct selected income and update wallet atomically.
    const updatedUser = await deductIncomeBalances(
      userId,
      normalized,
      {
        walletBalance: toWallet,
        totalWithdrawn: toWithdrawal
      }
    );

    // Withdrawal request
    if (toWithdrawal > 0) {
      await Withdrawal.create({
        userId,
        source: "income_withdrawal",
        grossAmount: total,
        fee,
        netAmount: toWithdrawal,
        walletAddress: updatedUser.walletAddress,
        status: "pending",
        date: new Date()
      });
    }

    // Transaction ledger
    await Transaction.create({
      userId,
      type: "withdrawal",
      source: "income_withdrawal",
      amount: total,
      grossAmount: total,
      fee,
      netAmount: toWithdrawal,
      description:
        `Withdrawal request: $${toWithdrawal} after 10% fee .`,
      status: "pending",
      date: new Date()
    });

    // Wallet credit ledger
    // if (toWallet > 0) {
    //   await Transaction.create({
    //     userId,
    //     type: "credit",
    //     source: "system",
    //     amount: toWallet,
    //     walletBalance: updatedUser.walletBalance,
    //     description:
    //       `Wallet credit: $${toWallet} (50% of net withdrawal amount).`,
    //     status: "success",
    //     date: new Date()
    //   });
    // }

    return res.json({
      success: true,
      message: "Withdrawal request submitted successfully.",
      report,
      walletBalance: Number(updatedUser.walletBalance) || 0
    });

  } catch (error) {
    console.error("Withdrawal error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Withdrawal failed."
    });
  }
});


// ============================================================
// 7. CREDIT INCOME TO WALLET
// 10% FEE, REMAINING 90% TO WALLET
// ============================================================

router.post("/credit-to-wallet", authMiddleware, async (req, res) => {
  try {
    const userId = Number(req.user.userId);

    const user = await User.findOne({
      userId
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found."
      });
    }

    // Leader restriction
    if (String(user.role).toLowerCase() === "leader") {
      return res.status(403).json({
        success: false,
        message:
          "Leader accounts are not allowed to credit income to wallet."
      });
    }

    if (!user.isToppedUp) {
      return res.status(400).json({
        success: false,
        message: "An active top-up is required."
      });
    }

    if (!req.body.transactionPassword) {
      return res.status(400).json({
        success: false,
        message: "Transaction password is required."
      });
    }

    const passwordOk = await isValidTransactionPassword(
      req.body.transactionPassword,
      user.transactionPassword
    );

    if (!passwordOk) {
      return res.status(403).json({
        success: false,
        message: "Invalid transaction password."
      });
    }

    const { normalized, total } =
      normalizeWalletItems(req.body.items);

    validateWalletItems(user, normalized);

    const fee = Math.round(total * 10) / 100;

    const net = Math.round((total - fee) * 100) / 100;

    // Deduct income and credit wallet atomically.
    const updatedUser = await deductIncomeBalances(
      userId,
      normalized,
      {
        walletBalance: net
      }
    );

    // Individual income transaction records
    for (const item of normalized) {
      const itemFee = Math.round(item.amount * 10) / 100;

      const itemNet =
        Math.round((item.amount - itemFee) * 100) / 100;

      await Transaction.create({
        userId,
        type: "credit_to_wallet",
        source: item.source,
        amount: itemNet,
        grossAmount: item.amount,
        fee: itemFee,
        netAmount: itemNet,
        walletBalance: updatedUser.walletBalance,
        description:
          `Credited $${itemNet} after 10% fee (${getSourceDescription(item.source)}).`,
        status: "success",
        date: new Date()
      });
    }

    return res.json({
      success: true,
      message: `Successfully credited $${net} after 10% fee.`,
      totalRequested: total,
      fee,
      netAmount: net,
      walletBalance: Number(updatedUser.walletBalance) || 0
    });

  } catch (error) {
    console.error("Credit-to-wallet error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Credit to wallet failed."
    });
  }
});

// ============================================================
// END OF NEW WITHDRAWAL SYSTEM
// ============================================================
 
 
router.get("/promo-demo-withdrawals", authMiddleware, async (req, res) => {
  try {
    // Verify logged-in user
    const currentUser = await User.findOne({
      userId: Number(req.user.userId)
    }).select("userId");

    if (!currentUser) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const DummyTransaction = require("../models/DummyTransaction");

    // 15 December 2026, 4:00 PM IST
    const cutoffDate = new Date("2026-12-15T16:00:00+05:30");

    // 1. REAL WITHDRAWAL REQUESTS (cutoff ke baad)
    const realWithdrawals = await Withdrawal.find({
      source: "income_withdrawal",
      $or: [
        { date: { $gte: cutoffDate } },
        { createdAt: { $gte: cutoffDate } }
      ]
    })
      .select("userId grossAmount netAmount status date createdAt source")
      .sort({ createdAt: -1 })
      .limit(500)
      .lean();

    // 2. PROMO DEMO RECORDS (cutoff ke baad)
    const promoWithdrawals = await DummyTransaction.find({
      type: "Withdrawal",
      description: /simulated/i,
      createdAt: { $gte: cutoffDate }
    })
      .sort({ createdAt: -1 })
      .limit(500)
      .lean();

    // Collect real member IDs
    const userIds = [
      ...new Set(realWithdrawals.map(item => Number(item.userId)))
    ];

    const users = await User.find({
      userId: { $in: userIds }
    })
      .select("userId name username")
      .lean();

    const userMap = new Map(
      users.map(user => [
        Number(user.userId),
        user.name || user.username || "Member"
      ])
    );

    // 3. Format REAL withdrawals
    const formattedReal = realWithdrawals.map(item => ({
      _id: `real-${item._id}`,
      userId: item.userId,
      displayName:
        userMap.get(Number(item.userId)) || "Member",
      amount: Number(item.grossAmount || item.netAmount || 0),
      createdAt: item.date || item.createdAt,
      status: item.status || "pending",
      recordType: "Real Withdrawal"
    }));

    // 4. Format PROMO demo withdrawals
    const formattedPromo = promoWithdrawals.map(item => ({
      _id: `promo-${item._id}`,

      // Show generated random ID, not actual promo account ID
      userId: item.generatedId || item.userId,

      displayName: item.displayName || "Member",
      amount: Number(item.amount || 0),
      createdAt: item.createdAt || item.date,
      status: "sample",
      recordType: "Sample Activity",
      isDemo: true
    }));

    // 5. Combine and sort
    const data = [
      ...formattedReal,
      ...formattedPromo
    ]
      .sort(
        (a, b) =>
          new Date(b.createdAt || 0) -
          new Date(a.createdAt || 0)
      )
      .slice(0, 500);

    return res.json({
      success: true,
      data
    });

  } catch (error) {
    console.error("All Withdrawals API Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch withdrawal records"
    });
  }
});


router.post("/promo-withdraw", authMiddleware, async (req, res) => {
  try {
    const {
      items,
      transactionPassword,
      dryRun = false
    } = req.body;

    // ==========================================
    // 1. AUTHENTICATED USER
    // ==========================================

    const currentUser = await User.findOne({
      userId: req.user.userId
    });

    if (!currentUser) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // Only promo users
    if (
      String(currentUser.role || "").toLowerCase() !== "promo"
    ) {
      return res.status(403).json({
        message: "Unauthorized: For promo users only."
      });
    }

    // ==========================================
    // 2. TRANSACTION PASSWORD
    // ==========================================

    if (
      typeof transactionPassword !== "string" ||
      typeof currentUser.transactionPassword !== "string" ||
      transactionPassword.toLowerCase() !==
        currentUser.transactionPassword.toLowerCase()
    ) {
      return res.status(403).json({
        message: "Invalid Transaction Password."
      });
    }

    // ==========================================
    // 3. WITHDRAWAL AMOUNT VALIDATION
    // ==========================================

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Please select a withdrawal amount."
      });
    }

    let totalAmt = 0;

    for (const item of items) {
      const amount = Number(item.amount);

      if (!Number.isFinite(amount) || amount <= 0) {
        return res.status(400).json({
          message: "Invalid withdrawal amount."
        });
      }

      totalAmt += Math.floor(amount);
    }

    if (totalAmt < 10) {
      return res.status(400).json({
        message: "Minimum withdrawal amount is $10."
      });
    }

    if (totalAmt > 1000) {
      return res.status(400).json({
        message: "Maximum withdrawal amount is $1000."
      });
    }

    if (totalAmt % 10 !== 0) {
      return res.status(400).json({
        message: "Withdrawal amount must be in multiples of $10."
      });
    }

    // ==========================================
    // 4. RANDOM DEMO NAME AND 7-DIGIT ID
    // ==========================================

    const demoNames = [
       "Aarav Patil", "Rohan Sharma", "Aditya Singh", "Rahul Verma", "Vikas Yadav", "Amit Kumar", "Ankit Gupta",
      "Sandeep Mishra", "Vivek Tiwari", "Rajesh Patel", "Mohit Sharma", "Ravi Yadav", "Akash Singh", "Deepak Verma",
      "Pankaj Kumar", "Nitin Sharma", "Karan Malhotra", "Saurabh Gupta", "Abhishek Jain", "Manish Patel", "Harsh Mehta",
      "Yash Shah", "Dhruv Patel", "Jay Mehta", "Meet Shah", "Kunal Joshi", "Rakesh Solanki", "Pravin Chauhan",
      "Vimal Desai", "Chirag Modi", "Hardik Patel", "Nilesh Gandhi", "Vijay Parmar", "Sanjay Bhatt", "Rohit Trivedi",
      "Gautam Shah", "Aman Joshi", "Vikas Mehra", "Anurag Singh", "Shubham Yadav", "Ayush Pandey", "Kartik Sharma",
      "Prashant Tiwari", "Ritesh Verma", "Sachin Mishra", "Vinay Kumar", "Akhil Gupta", "Rajat Singh", "Harshit Jain",
      "Sumit Patel", "Arjun Kapoor", "Kabir Khanna", "Vivaan Arora", "Ishaan Malhotra", "Reyansh Sethi", "Ayaan Batra",
      "Dev Sharma", "Aryan Gupta", "Krish Verma", "Laksh Yadav", "Priya Sharma", "Pooja Patel", "Sneha Verma",
      "Neha Gupta", "Riya Singh", "Anjali Yadav", "Kavita Mishra", "Simran Kaur", "Komal Sharma", "Aarti Patel",
      "Megha Verma", "Swati Gupta", "Ritu Singh", "Nisha Sharma", "Divya Patel", "Pallavi Verma", "Shreya Gupta",
      "Anita Singh", "Monika Yadav", "Jyoti Mishra", "Sonia Sharma", "Rashmi Patel", "Preeti Verma", "Sakshi Gupta",
      "Tanya Singh", "Payal Sharma", "Madhuri Patel", "Nandini Verma", "Khushi Gupta", "Isha Singh", "Radhika Sharma",
      "Muskan Patel", "Ananya Verma", "Kiara Gupta", "Myra Singh", "Meher Sharma", "Siya Patel", "Aarohi Verma",
      "Aakash Rao", "Ramesh Gowda", "Suresh Naidu", "Vinod Reddy", "Prakash Rao", "Mahesh Gowda", "Harsha Naik",
      "Lokesh Shetty", "Ganesh Hegde", "Kiran Acharya", "Darshan Rao", "Naveen Gowda", "Tejas Shetty", "Raghav Rao",
      "Anand Murthy", "Pradeep Hegde", "Manjunath Naik", "Srinivas Rao", "Venkatesh Gowda", "Ashwin Shetty",
      "Arvind Menon", "Rahul Nair", "Joseph Mathew", "Bibin George", "Vishnu Pillai", "Akhil Kurup", "Nikhil Menon",
      "Sandeep Nair", "Manu Varghese", "Rakesh Panicker", "Karthik Iyer", "Arjun Subramanian", "Hari Krishnan",
      "Pravin Natarajan", "Ashwin Balaji", "Raghav Raman", "Vivek Chandran", "Naveen Iyer", "Gokul Swamy",
      "Dinesh Pillai", "Sai Reddy", "Praneeth Goud", "Venkatesh Naidu", "Harsha Varma", "Ajay Chowdary", "Ram Charan",
      "Surya Teja", "Nani Krishna", "Bharat Rao", "Kiran Reddy", "Gurpreet Singh", "Harpreet Kaur", "Jaspreet Singh",
      "Maninder Gill", "Hardeep Sandhu", "Kuldeep Brar", "Navjot Sidhu", "Paramveer Singh", "Rupinder Dhillon",
      "Amritpal Grewal", "Rajveer Rathore", "Vikram Sisodia", "Pratap Chauhan", "Gajendra Shekhawat", "Ajit Rajawat",
      "Lokesh Bhati", "Sohan Parihar", "Mahendra Solanki", "Bhawani Jhala", "Dinesh Tanwar", "Amit Dahiya",
      "Rohit Hooda", "Vikas Malik", "Naveen Jakhar", "Deepak Sangwan", "Ajay Kadian", "Karan Punia", "Mukesh Deswal",
      "Yogesh Phogat", "Parveen Mor", "Ankit Yadav", "Shivam Mishra", "Ayush Pandey", "Vivek Dubey", "Rahul Tripathi",
      "Mohit Srivastava", "Abhishek Shukla", "Aman Bajpai", "Kunal Pathak", "Deepak Awasthi", "Nitish Kumar",
      "Chandan Jha", "Pankaj Thakur", "Mukesh Sinha", "Saurabh Rai", "Gautam Anand", "Manish Ojha", "Rahul Narayan",
      "Sunil Paswan", "Abhay Mandal", "Soumik Banerjee", "Arijit Chatterjee", "Sayan Ghosh", "Debashish Bose",
      "Subrata Das", "Prasenjit Roy", "Tapas Sen", "Kaushik Mitra", "Anirban Dutta", "Souvik Pal", "Satyajit Nayak",
      "Debasis Sahoo", "Prakash Mohanty", "Manas Panda", "Santosh Rout", "Rajesh Pati", "Bikash Swain", "Chandan Jena",
      "Rakesh Behera", "Dillip Samal", "Ritam Bora", "Anup Deka", "Pranab Saikia", "Nayan Gogoi", "Dipak Kalita",
      "Rahul Baruah", "Kaushik Talukdar", "Manas Bhuyan", "Bikram Phukan", "Ajit Bordoloi", "Ravi Soren", "Ajay Murmu",
      "Deepak Hembrom", "Vikash Tudu", "Rajesh Kisku", "Pankaj Marandi", "Nitesh Minz", "Santosh Besra", "Akash Purty",
      "Rohit Mahli", "Mohit Rawat", "Rahul Negi", "Deepak Bisht", "Ankit Nautiyal", "Saurabh Gusain", "Lokesh Kunwar",
      "Pankaj Bhandari", "Ashish Uniyal", "Akash Dhami", "Nitin Bartwal", "Aamir Khan", "Bilal Mir", "Tariq Lone",
      "Adil Bhat", "Sameer Zargar", "Junaid Sofi", "Imran Parray", "Faisal Butt", "Arif Andrabi", "Yasin Malik",
      "Kevin Dsouza", "Ryan Fernandes", "Jason Pinto", "Allan Mascarenhas", "Trevor Almeida", "Aaron Menezes",
      "Joel Sequeira", "Edwin Rebello", "Rohan Correia", "Clive Noronha", "Aryan Malhotra", "Kabir Khanna",
      "Vivaan Arora", "Ishaan Kapoor", "Reyansh Mehra", "Ayaan Sethi", "Dev Batra", "Aryan Oberoi", "Krish Talwar",
      "Laksh Juneja", "Priya Malhotra", "Simran Arora", "Riya Kapoor", "Ananya Khanna", "Kiara Batra", "Myra Talwar",
      "Siya Oberoi", "Meher Juneja", "Aarohi Sethi", "Shanaya Mehra", "Aarav Deshmukh"
    ];

    const randomName =
      demoNames[
        Math.floor(Math.random() * demoNames.length)
      ];

    // Exactly 7 digits
    const randomFakeId = Math.floor(
      1000000 + Math.random() * 9000000
    );

    // ==========================================
    // 5. WITHDRAWAL REPORT
    // ==========================================

    const totalFee = Number((totalAmt * 0.10).toFixed(2));

    const netAmountAfterFee = Number(
      (totalAmt - totalFee).toFixed(2)
    );

    const finalReport = {
      totalRequested: totalAmt,
      totalFeeDeducted: totalFee,
      totalNetUSDT: netAmountAfterFee,
      totalToTopupWallet: 0,
      teamSizeTracked: 1000,
      communityPercentage: 100
    };

    // ==========================================
    // 6. DRY RUN - PREVIEW ONLY
    // ==========================================

    if (dryRun === true) {
      return res.json({
        success: true,
        demo: true,
        dryRun: true,

        generatedId: randomFakeId,
        displayName: randomName,

        message: `DEMO withdrawal preview of $${totalAmt}.`,

        report: finalReport
      });
    }

    // ==========================================
    // 7. SAVE DEMO WITHDRAWAL
    // ==========================================

    const DummyTransaction = require(
      "../models/DummyTransaction"
    );

  await DummyTransaction.create({
  userId: currentUser.userId,

  generatedId: randomFakeId,
  displayName: randomName,

  amount: totalAmt,
  type: "Withdrawal",

  description:
    `DEMO ONLY - Simulated withdrawal of $${totalAmt}. ` +
    `Demo ID: ${randomFakeId}. No actual USDT payout.`,

  date: new Date()
});
    // ==========================================
    // 8. SUCCESS RESPONSE
    // ==========================================

    return res.json({
      success: true,
      demo: true,
      dryRun: false,

      generatedId: randomFakeId,
      displayName: randomName,

      message:
        `DEMO withdrawal of $${totalAmt} recorded successfully. No actual payout was made.`,

      report: finalReport
    });

  } catch (err) {
    console.error(
      "Promo Withdraw Simulation Error:",
      err
    );

    return res.status(500).json({
      message: "Server processing error: " + err.message
    });
  }
});



// 🔹 GET specific withdrawal history for a user
router.get('/withdrawals/:userId', authMiddleware, async (req, res) => {
  try {
    const userId = Number(req.params.userId);

    if (!Number.isSafeInteger(userId) || userId <= 0) {
  return res.status(400).json({ message: "Invalid user ID." });
}

if (
  Number(req.user.userId) !== userId &&
  String(req.user.role).toLowerCase() !== "admin"
) {
  return res.status(403).json({ message: "Access denied." });
}
    // Withdrawal model se data fetch karega
    const withdrawals = await Withdrawal.find({ userId }).sort({ date: -1 });
    
    res.json({ success: true, withdrawals });
  } catch (err) {
    console.error("Withdrawal history error:", err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});
 


 
router.get('/history/:userId', authMiddleware, async (req, res) => {
  try {
    const rawUserId = req.params.userId;
    const userIdNum = Number(rawUserId);
    if (!Number.isSafeInteger(userIdNum) || userIdNum <= 0) {
  return res.status(400).json({
    success: false,
    history: [],
    balances: null
  });
}

if (
  Number(req.user.userId) !== userIdNum &&
  String(req.user.role).toLowerCase() !== "admin"
) {
  return res.status(403).json({
    success: false,
    message: "Access denied."
  });
}

    // Agar ID galat hai, toh safe format mein khali array bhejo taaki frontend crash na ho
    if (isNaN(userIdNum)) {
      return res.status(400).json({ success: false, history: [], balances: null });
    }

    // 🌟 NAYA LOGIC: User ka Live Balance seedha DB se nikal lo (Taaki frontend pe $0 na dikhe)
    const userData = await User.findOne({ userId: userIdNum }).select('walletBalance usdtBep20Balance').lean();

    // 🔥 1. YAHAN SABKUCH ADD KAR DIYA (CCT aur USDT transfers dono)
    const allowedTypes = [
      "deposit",
      "credit_to_wallet",
      "credit",        
      "transfer",
      "usdt_bep20_transfer", // ✅ Naya USDT Transfer yahan hai
      "topup",         
      "debit_topup",
      "withdrawal",
      "manual_credit",
      "manual_debit",
      "fast_track",
      "convert_to_cct", 
      "cct_stake_send",  
      "cct_transfer"         // ✅ CCT transfers yahan hai
    ];

    // ✨ 2. FAST DATABASE QUERY 
    let txs = await Transaction.find({
      $and: [
        {
          $or: [
            { userId: userIdNum },       
            { fromUserId: userIdNum },   
            { toUserId: userIdNum }      
          ]
        },
        { type: { $in: allowedTypes } },
        { description: { $not: /PROMOTION/i } },
        { description: { $not: /auto-pool/i } } // Auto-pool ka kachra bhi saaf
      ]
    }).sort({ date: -1, createdAt: -1 }).lean();

    // 🛡️ 3. CLEANUP & DECIMAL128 FIX (SABSE ZAROORI)
    const cleanHistory = txs
      .filter(t => {
        // Fast track sirf asli owner (jisko mila hai) ko dikhe
        if (t.type === 'fast_track') {
            return String(t.userId) === String(rawUserId);
        }
        return true;
      })
      .map(t => {
        // 💰 DECIMAL 128 FIX: Backend se hi amount ko pure Number bana kar bhejo
        // Isse frontend par kabhi Object wala error nahi aayega!
        let safeAmount = 0;
        let safeGross = 0;

        // Extract Amount Safely
        if (t.amount && t.amount.$numberDecimal) {
            safeAmount = parseFloat(t.amount.$numberDecimal);
        } else {
            safeAmount = parseFloat(t.amount) || 0;
        }

        // Extract Gross Amount Safely
        if (t.grossAmount && t.grossAmount.$numberDecimal) {
            safeGross = parseFloat(t.grossAmount.$numberDecimal);
        } else {
            safeGross = parseFloat(t.grossAmount) || 0;
        }

        return {
          ...t,
          amount: safeAmount,
          grossAmount: safeGross
        };
      });

    // 🌟 4. FINAL RESPONSE: History ke sath Live Balances bhi bhejein
    res.json({ 
        success: true, 
        history: cleanHistory,
        balances: {
            walletBalance: userData?.walletBalance || 0,
            usdtBep20Balance: userData?.usdtBep20Balance || 0
        }
    });

  } catch (err) {
    console.error("Wallet history error:", err);
    // Crash hone par bhi khali array bhejo taaki frontend white screen na ho
    res.status(500).json({ success: false, history: [], balances: null });
  }
});


 
// 🟢 NAYA ROUTE YAHAN PASTE KARO 👇
router.get('/my-level-team/:userId', authMiddleware, async (req, res) => {
    try {
const userId = Number(req.params.userId);

if (!Number.isSafeInteger(userId) || userId <= 0) {
  return res.status(400).json({ message: "Invalid user ID." });
}

if (
  Number(req.user.userId) !== userId &&
  String(req.user.role).toLowerCase() !== "admin"
) {
  return res.status(403).json({ message: "Access denied." });
}
        
        
        // Saare users nikal lo sirf zaroori fields ke sath
        const allUsers = await User.find({}, 'userId sponsorId isToppedUp').lean();
        
        // Direct Map (Tree structure) banao
        const directMap = new Map();
        for (let u of allUsers) {
            if (u.sponsorId) {
                if (!directMap.has(u.sponsorId)) directMap.set(u.sponsorId, []);
                directMap.get(u.sponsorId).push(u);
            }
        }

        let levelActiveCounts = {}; 
        let currentLevelUsers = directMap.get(userId) || []; 

        // 12 Levels tak loop chalao
        for (let depth = 1; depth <= 12; depth++) {
            let activeCount = 0;
            let nextLevelUsers = [];
            
            for (let u of currentLevelUsers) {
                if (u.isToppedUp) activeCount++;
                
                const children = directMap.get(u.userId) || [];
                nextLevelUsers.push(...children);
            }
            
            levelActiveCounts[depth] = activeCount; 
            currentLevelUsers = nextLevelUsers; 
        }

        res.json({ 
            success: true, 
            levelActiveCounts: levelActiveCounts 
        });

    } catch (err) {
        console.error("Level Team Error:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

// Ye file ke end me pehle se hoga, iske upar daalna hai
 
// GET /api/wallet/topup-history/:userId
// GET /api/wallet/topup-history/:userId
router.get("/topup-history/:userId", authMiddleware, async (req, res) => {
  try {
    const userId = Number(req.params.userId); // ensure numeric
if (!Number.isSafeInteger(userId) || userId <= 0) {
  return res.status(400).json({ message: "Invalid user ID." });
}

if (
  Number(req.user.userId) !== userId &&
  String(req.user.role).toLowerCase() !== "admin"
) {
  return res.status(403).json({ message: "Access denied." });
}
    // 🔥 SUPER SCANNER: Yeh har top-up transaction ko dhoondh nikalega
    const topups = await Transaction.find({ 
      $and: [
        // 1. User chahe sender ho, receiver ho ya main userId ho
        {
          $or: [
            { userId: userId },
            { fromUserId: userId },
            { toUserId: userId }
          ]
        },
        // 2. Transaction ka type "topup", "debit_topup", "activation" jaisa kuch bhi ho
        {
          $or: [
            { type: { $regex: /topup|activation/i } },
            { source: { $regex: /topup/i } }
          ]
        }
      ]
    }).sort({ createdAt: -1 }); // latest first

    res.json(topups); 
  } catch (err) {
    console.error("Top-up history error:", err);
    res.status(500).json({ message: "Failed to fetch top-up history" });
  }
});



 
router.get("/:userId", authMiddleware, async (req, res) => {
  try {
    const userId = Number(req.params.userId);
    const loggedInUserId = Number(req.user.userId);

    // 1. SECURITY LOCK
    if (req.user.role !== "admin" && userId !== loggedInUserId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized access: You can only view your own profile."
      });
    }

    // 2. USER VALIDATION
    const user = await User.findOne({ userId })
      .select("-password -transactionPassword -txnPassword -resetToken -__v");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // 3. $30 RETOPUP ELIGIBILITY
    // Only ACTIVE $30 subscription required.
    // No Stage 5 or Stage 6 condition.

    let retopupEligible30 = false;
    let retopupSubscriptionId = null;

    const original30Subscription = await PackageSubscription.findOne({
      userId: userId,
      packageAmount: 30,
      status: "ACTIVE"
    })
      .select("_id")
      .sort({ createdAt: -1 })
      .lean();

    if (original30Subscription) {
      retopupEligible30 = true;
      retopupSubscriptionId = original30Subscription._id;
    }

    // 4. OLD DATA: REWARD INCOME UPDATE
    if (!user.totalRewardIncome && user.rewardIncome > 0) {
      user.totalRewardIncome = user.rewardIncome;
      await user.save();
    }

    // 5. LIFETIME INCOMES
    const life = await getLifetimeIncomes(userId);

    // 6. EXISTING PLAN CALCULATION
    const planKeys = [
      "plan1",
      "plan2",
      "plan3",
      "plan4",
      "plan5",
      "plan6"
    ];

    let currentTotalPlanIncome = 0;

    planKeys.forEach(key => {
      currentTotalPlanIncome += calculatePackageEarnings(
        user.packages,
        key
      );
    });

    // 7. HELPING POOL / PACKAGE STAGE INCOME
    // Actual credited package-stage income takes priority.
    const helpingPoolIncome =
      Number(life.plan) ||
      Number(user.totalPlanIncome) ||
      Number(user.planIncome) ||
      Number(currentTotalPlanIncome) ||
      0;

    // 8. USER DATA
    const userDataToSend = user.toObject();

    // Add retopup information to user response
    userDataToSend.retopupEligible30 = retopupEligible30;
    userDataToSend.retopupSubscriptionId = retopupSubscriptionId;

    // 9. FINAL RESPONSE
    res.json({
      success: true,

      user: userDataToSend,

      walletBalance: user.walletBalance || 0,

      // DASHBOARD LIFETIME TOTALS
      income: {
        totalDirectIncome:
          life.direct ||
          user.totalDirectIncome ||
          user.directIncome ||
          0,

        totalRewardIncome:
          life.reward ||
          user.totalRewardIncome ||
          user.rewardIncome ||
          0,

        totalSpinIncome:
          life.spin ||
          user.totalSpinIncome ||
          user.spinIncome ||
          0,

        totalFastTrackIncome:
          user.totalFastTrackIncome ||
          user.fastTrackIncome ||
          0,

        // HELPING POOL INCOME
        helpingPoolIncome: helpingPoolIncome,
        totalPlanIncome: helpingPoolIncome,

        // Existing plan field preserved
        planIncome: currentTotalPlanIncome || 0
      },

      // CURRENT WITHDRAWABLE BALANCES
      directIncome: user.directIncome || 0,
      spinIncome: user.spinIncome || 0,
      rewardIncome: user.rewardIncome || 0,
      fastTrackIncome: user.fastTrackIncome || 0,

      // TOTAL LIFETIME INCOME
      totalLifetimeIncome: (
        (Number(life.direct) || Number(user.totalDirectIncome) || Number(user.directIncome) || 0) +
        (Number(life.plan) || Number(user.totalPlanIncome) || Number(user.planIncome) || Number(currentTotalPlanIncome) || 0) +
        (Number(life.spin) || Number(user.totalSpinIncome) || Number(user.spinIncome) || 0) +
        (Number(life.reward) || Number(user.totalRewardIncome) || Number(user.rewardIncome) || 0) +
        (Number(user.totalFastTrackIncome) || Number(user.fastTrackIncome) || 0)
      )
    });

  } catch (err) {
    console.error("Fetch Wallet Error:", err);

    res.status(500).json({
      success: false,
      message: "Server error while fetching wallet"
    });
  }
});


module.exports = router;