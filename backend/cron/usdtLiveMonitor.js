
const { ethers } = require("ethers");
const UsdtLiveTransaction = require("../models/UsdtLiveTransaction");
const UsdtMonitorState = require("../models/UsdtMonitorState");

require("dotenv").config();

const RPC_URL = process.env.RPC_URL_PRIMARY;
const USDT_ADDRESS = process.env.USDT_CONTRACT_ADDRESS;
const CENTRAL_WALLET = process.env.CENTRAL_WALLET_ADDRESS;

const INTERVAL = 5 * 60 * 1000;
const BLOCK_CHUNK = 500;
const CONFIRMATIONS = 3;

// Maximum NEW transactions saved in one scan.
const MAX_NEW_ENTRIES = 3;

const RETRY_DELAYS = [10000, 30000, 60000];
const STATE_NAME = "usdt_live_monitor";

const TRANSFER_ABI = [
  "event Transfer(address indexed from, address indexed to, uint256 value)"
];

const iface = new ethers.Interface(TRANSFER_ABI);
const TRANSFER_TOPIC = ethers.id("Transfer(address,address,uint256)");

const provider = new ethers.JsonRpcProvider(RPC_URL);

let lastScannedBlock = null;
let running = false;
let timer = null;

const normalizeAddress = (address) =>
  String(address || "").toLowerCase();

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// RPC retry. Cursor is not advanced if RPC requests fail.
async function withRetry(operation, label) {
  let lastError;

  for (let attempt = 0; attempt <= RETRY_DELAYS.length; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;

      if (attempt === RETRY_DELAYS.length) {
        break;
      }

      const delay = RETRY_DELAYS[attempt];

      console.error(
        `[USDT MONITOR] ${label} failed. Retry ${attempt + 1} in ${delay / 1000}s:`,
        error.message
      );

      await sleep(delay);
    }
  }

  throw lastError;
}

// Save only matching transactions.
async function saveTransfer(log, blockTimestamp) {
  const parsed = iface.parseLog(log);

  if (!parsed) return false;

  const from = normalizeAddress(parsed.args.from);
  const to = normalizeAddress(parsed.args.to);
  const value = parsed.args.value;

  const amount = Number(ethers.formatUnits(value, 18));

  const isCentralWallet =
    to === normalizeAddress(CENTRAL_WALLET);

  const is15or35 =
    value === ethers.parseUnits("15", 18) ||
    value === ethers.parseUnits("35", 18);

  if (!isCentralWallet && !is15or35) {
    return false;
  }

  const categories = [];

  if (isCentralWallet) {
    categories.push("CENTRAL_WALLET");
  }

  if (is15or35) {
    categories.push("USDT_15_35");
  }

  const txHash = log.transactionHash.toLowerCase();
  const logIndex = log.index ?? log.logIndex;

  try {
    const result = await UsdtLiveTransaction.updateOne(
      { txHash, logIndex },
      {
        $setOnInsert: {
          txHash,
          logIndex,
          from,
          to,
          amount,
          blockNumber: log.blockNumber,
          transactionUrl: `https://bscscan.com/tx/${txHash}`,
          transactionDate: new Date(blockTimestamp * 1000)
        },
        $addToSet: {
          categories: { $each: categories }
        }
      },
      { upsert: true }
    );

    if (result.upsertedCount > 0) {
      console.log(
        `[USDT MONITOR] SAVED ${amount} USDT | Block ${log.blockNumber} | ${txHash}`
      );

      return true;
    }

    return false;

  } catch (error) {
    if (error.code === 11000) {
      return false;
    }

    throw error;
  }
}

// Save completed scan position.
async function saveCursor(blockNumber) {
  await UsdtMonitorState.updateOne(
    { name: STATE_NAME },
    {
      $set: {
        lastScannedBlock: blockNumber
      }
    },
    { upsert: true }
  );

  lastScannedBlock = blockNumber;
}

async function scanBlocks() {
  if (running) return;

  running = true;

  let newEntriesSaved = 0;

  try {
    const latestBlock = await withRetry(
      () => provider.getBlockNumber(),
      "Get latest block"
    );

    const safeBlock = latestBlock - CONFIRMATIONS;

    // Load existing cursor. Never reset an existing cursor.
    if (lastScannedBlock === null) {
      const state = await UsdtMonitorState.findOne({
        name: STATE_NAME
      }).lean();

      if (state) {
        lastScannedBlock = state.lastScannedBlock;

        console.log(
          `[USDT MONITOR] Resumed from block ${lastScannedBlock}`
        );
      } else {
        lastScannedBlock = safeBlock;

        await saveCursor(safeBlock);

        console.log(
          `[USDT MONITOR] Initial position set to ${safeBlock}. New blocks only.`
        );

        return;
      }
    }

    console.log(
      `[USDT MONITOR] Scan started | Cursor: ${lastScannedBlock} | Limit: ${MAX_NEW_ENTRIES}`
    );

    while (lastScannedBlock < safeBlock) {
      const fromBlock = lastScannedBlock + 1;

      const toBlock = Math.min(
        fromBlock + BLOCK_CHUNK - 1,
        safeBlock
      );

      console.log(
        `[USDT MONITOR] Fetching blocks ${fromBlock} - ${toBlock}`
      );

      const logs = await withRetry(
        () => provider.getLogs({
          address: USDT_ADDRESS,
          fromBlock,
          toBlock,
          topics: [TRANSFER_TOPIC]
        }),
        `Get logs ${fromBlock}-${toBlock}`
      );

      logs.sort((a, b) => {
        if (a.blockNumber !== b.blockNumber) {
          return a.blockNumber - b.blockNumber;
        }

        return (
          (a.index ?? a.logIndex) -
          (b.index ?? b.logIndex)
        );
      });

      const timestamps = new Map();

      for (const log of logs) {
        let timestamp = timestamps.get(log.blockNumber);

        if (timestamp === undefined) {
          const block = await withRetry(
            () => provider.getBlock(log.blockNumber),
            `Get block ${log.blockNumber}`
          );

          if (!block) {
            throw new Error(
              `Block ${log.blockNumber} unavailable`
            );
          }

          timestamp = block.timestamp;
          timestamps.set(log.blockNumber, timestamp);
        }

        // Only genuinely new database records count.
        const saved = await saveTransfer(log, timestamp);

        if (saved) {
          newEntriesSaved++;

          console.log(
            `[USDT MONITOR] Entry ${newEntriesSaved}/${MAX_NEW_ENTRIES} saved`
          );
        }

        // Stop after 3 new entries.
        if (newEntriesSaved >= MAX_NEW_ENTRIES) {
          // Keep this block pending.
          // Next scan will recheck it and skip already saved logs
          // using txHash + logIndex duplicate protection.
         // Skip remaining transactions in the current scan range.
// Next scan will start from the latest confirmed block.
await saveCursor(safeBlock);

console.log(
  `[USDT MONITOR] LIMIT REACHED: ${newEntriesSaved} new entries saved.`
);

console.log(
  `[USDT MONITOR] Remaining old transactions skipped. Next scan will start fresh.`
);

return;
        }
      }

      // Move cursor only after every log in this batch is processed.
      await saveCursor(toBlock);

      console.log(
        `[USDT MONITOR] Batch complete: ${fromBlock}-${toBlock} | Logs: ${logs.length} | Cursor: ${lastScannedBlock}`
      );
    }

    console.log(
      `[USDT MONITOR] Scan complete. New entries saved: ${newEntriesSaved}`
    );

  } catch (error) {
    console.error(
      "[USDT MONITOR ERROR] Cursor preserved for retry:",
      error.message
    );

  } finally {
    running = false;
  }
}

function startUsdtLiveMonitor() {
  if (!RPC_URL || !USDT_ADDRESS || !CENTRAL_WALLET) {
    console.error(
      "[USDT MONITOR] Required environment variables missing"
    );
    return;
  }

  if (
    !ethers.isAddress(USDT_ADDRESS) ||
    !ethers.isAddress(CENTRAL_WALLET)
  ) {
    console.error("[USDT MONITOR] Invalid wallet address");
    return;
  }

  if (timer) {
    console.log("[USDT MONITOR] Already started.");
    return;
  }

  console.log(
    `[USDT MONITOR] Started. Maximum ${MAX_NEW_ENTRIES} new entries per 5-minute scan.`
  );

  scanBlocks();

  timer = setInterval(() => {
    scanBlocks();
  }, INTERVAL);
}

module.exports = startUsdtLiveMonitor;
