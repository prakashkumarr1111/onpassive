 

const sanitizeUser = (user) => {
  if (!user) return null;

  const data = user.toObject
    ? user.toObject()
    : { ...user };

  return {
    ...data,

    // Wallet balances
    walletBalance: Number(data.walletBalance) || 0,
    usdtBep20Balance: Number(data.usdtBep20Balance) || 0,

    // Income balances
 // Income balances
directIncome: Number(data.directIncome) || 0,
levelIncome: Number(data.levelIncome) || 0,
totalLevelIncome: Number(data.totalLevelIncome) || 0,

// ROI Income
roiIncome: Number(data.roiIncome) || 0,
totalRoiIncome: Number(data.totalRoiIncome) || 0,

planIncome: Number(data.planIncome) || 0,
totalPlanIncome: Number(data.totalPlanIncome) || 0,

rewardIncome: Number(data.rewardIncome) || 0,
poolIncome: Number(data.poolIncome) || 0,
totalWithdrawn: Number(data.totalWithdrawn) || 0,

    // CCT staking income
    cctStakingIncome: Number(data.cctStakingIncome) || 0,
    cctStakingDirectIncome:
      Number(data.cctStakingDirectIncome) || 0,
    cctStakingLevelIncome:
      Number(data.cctStakingLevelIncome) || 0
  };
};

module.exports = sanitizeUser;