const UsdtLiveTransaction = require("../models/UsdtLiveTransaction");

const getUsdtLiveTransactions = async (req, res) => {
  try {
    const transactions = await UsdtLiveTransaction.find()
      .sort({ blockNumber: -1, logIndex: -1 })
      .limit(100)
      .lean();

    res.json({
      success: true,
      data: transactions
    });
  } catch (error) {
    console.error("USDT Feed Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to load USDT transactions"
    });
  }
};

module.exports = { getUsdtLiveTransactions };