
// "use strict";

// // ============================================
// // INTERNATIONAL TEAM PACKAGE CONFIG
// // ============================================

// const PACKAGES = Object.freeze({
//   15: {
//     name: "Silver",
//     amount: 15,
//     minLevel: 1,
//     maxLevel: 7
//   },

//   35: {
//     name: "Gold",
//     amount: 35,
//     minLevel: 8,
//     maxLevel: 12
//   },

//   75: {
//     name: "Ruby",
//     amount: 75,
//     minLevel: 13,
//     maxLevel: 17
//   },

//   200: {
//     name: "Diamond",
//     amount: 200,
//     minLevel: 18,
//     maxLevel: 25
//   }
// });
// // ============================================
// // 25 LEVEL CONFIGURATION
// // ============================================

// const LEVELS = Object.freeze([

//   // SILVER: LEVEL 1-7

//   { level: 1, packageAmount: 15, requiredDirects: 0, directPackageAmount: null, requiredTeam: 8, income: 10, payoutDays: 20 },
//   { level: 2, packageAmount: 15, requiredDirects: 0, directPackageAmount: null, requiredTeam: 15, income: 18, payoutDays: 20 },
//   { level: 3, packageAmount: 15, requiredDirects: 1, directPackageAmount: 15, requiredTeam: 30, income: 36, payoutDays: 30 },
//   { level: 4, packageAmount: 15, requiredDirects: 1, directPackageAmount: 15, requiredTeam: 70, income: 60, payoutDays: 40 },
//   { level: 5, packageAmount: 15, requiredDirects: 2, directPackageAmount: 15, requiredTeam: 150, income: 125, payoutDays: 50 },
//   { level: 6, packageAmount: 15, requiredDirects: 2, directPackageAmount: 15, requiredTeam: 350, income: 260, payoutDays: 52 },
//   { level: 7, packageAmount: 15, requiredDirects: 3, directPackageAmount: 15, requiredTeam: 800, income: 560, payoutDays: 70 },

//   // GOLD: LEVEL 8-12

//   { level: 8, packageAmount: 35, requiredDirects: 2, directPackageAmount: 35, requiredTeam: 1500, income: 1000, payoutDays: 80 },
//   { level: 9, packageAmount: 35, requiredDirects: 3, directPackageAmount: 35, requiredTeam: 2500, income: 1500, payoutDays: 90 },
//   { level: 10, packageAmount: 35, requiredDirects: 3, directPackageAmount: 35, requiredTeam: 3000, income: 2000, payoutDays: 100 },
//   { level: 11, packageAmount: 35, requiredDirects: 4, directPackageAmount: 35, requiredTeam: 4000, income: 2500, payoutDays: 100 },
//   { level: 12, packageAmount: 35, requiredDirects: 4, directPackageAmount: 35, requiredTeam: 5000, income: 3000, payoutDays: 100 },

//   // RUBY: LEVEL 13-17

//   { level: 13, packageAmount: 75, requiredDirects: 2, directPackageAmount: 75, requiredTeam: 6000, income: 4000, payoutDays: 120 },
//   { level: 14, packageAmount: 75, requiredDirects: 3, directPackageAmount: 75, requiredTeam: 7000, income: 4500, payoutDays: 120 },
//   { level: 15, packageAmount: 75, requiredDirects: 3, directPackageAmount: 75, requiredTeam: 8000, income: 5000, payoutDays: 120 },
//   { level: 16, packageAmount: 75, requiredDirects: 4, directPackageAmount: 75, requiredTeam: 9000, income: 5500, payoutDays: 120 },
//   { level: 17, packageAmount: 75, requiredDirects: 4, directPackageAmount: 75, requiredTeam: 10000, income: 6000, payoutDays: 120 },

//   // DIAMOND: LEVEL 18-25

//   { level: 18, packageAmount: 200, requiredDirects: 2, directPackageAmount: 200, requiredTeam: 11000, income: 7000, payoutDays: 120 },
//   { level: 19, packageAmount: 200, requiredDirects: 4, directPackageAmount: 200, requiredTeam: 12000, income: 8000, payoutDays: 120 },
//   { level: 20, packageAmount: 200, requiredDirects: 5, directPackageAmount: 200, requiredTeam: 13000, income: 9000, payoutDays: 120 },
//   { level: 21, packageAmount: 200, requiredDirects: 5, directPackageAmount: 200, requiredTeam: 14000, income: 10000, payoutDays: 120 },
//   { level: 22, packageAmount: 200, requiredDirects: 5, directPackageAmount: 200, requiredTeam: 15000, income: 11000, payoutDays: 120 },
//   { level: 23, packageAmount: 200, requiredDirects: 6, directPackageAmount: 200, requiredTeam: 16000, income: 12000, payoutDays: 120 },
//   { level: 24, packageAmount: 200, requiredDirects: 6, directPackageAmount: 200, requiredTeam: 17000, income: 13000, payoutDays: 120 },
//   { level: 25, packageAmount: 200, requiredDirects: 6, directPackageAmount: 200, requiredTeam: 20000, income: 15000, payoutDays: 120 }

// ]);

// // ============================================
// // PACKAGE AMOUNTS
// // ============================================

// const PACKAGE_AMOUNTS = Object.freeze(
//   Object.keys(PACKAGES).map(Number)
// );

// // ============================================
// // VALIDATION
// // ============================================

// if (LEVELS.length !== 25) {
//   throw new Error("Package configuration must contain 25 levels.");
// }

// for (let i = 0; i < LEVELS.length; i++) {
//   const level = LEVELS[i];

//   if (level.level !== i + 1) {
//     throw new Error(`Invalid level sequence at level ${i + 1}.`);
//   }

//   if (
//     !Number.isFinite(level.income) ||
//     level.income < 0 ||
//     !Number.isInteger(level.payoutDays) ||
//     level.payoutDays <= 0 ||
//     !Number.isInteger(level.requiredTeam) ||
//     level.requiredTeam < 0 ||
//     !Number.isInteger(level.requiredDirects) ||
//     level.requiredDirects < 0
//   ) {
//     throw new Error(`Invalid configuration for level ${level.level}.`);
//   }
// }

// // ============================================
// // HELPER FUNCTIONS
// // ============================================

// function getPackageConfig(amount) {
//   return PACKAGES[Number(amount)] || null;
// }

// function getLevelConfig(level) {
//   return LEVELS.find(
//     item => item.level === Number(level)
//   ) || null;
// }

// function getMaximumLevel(packageAmount) {
//   const pkg = getPackageConfig(packageAmount);
//   return pkg ? pkg.maxLevel : 0;
// }

// function getDailyPayout(level) {
//   const config = getLevelConfig(level);

//   if (!config) return 0;

//   return config.income / config.payoutDays;
// }

// function getPackageTotalIncome(packageAmount) {
//   const pkg = getPackageConfig(packageAmount);

//   if (!pkg) return 0;

//   return LEVELS
//     .filter(level =>
//       level.level >= pkg.minLevel &&
//       level.level <= pkg.maxLevel
//     )
//     .reduce((total, level) => total + level.income, 0);
// }

// function getPackageLevels(packageAmount) {
//   const pkg = getPackageConfig(packageAmount);

//   if (!pkg) return [];

//   return LEVELS.filter(level =>
//     level.level >= pkg.minLevel &&
//     level.level <= pkg.maxLevel
//   );
// }

// // ============================================
// // EXPORTS
// // ============================================

// module.exports = {
//   PACKAGES,
//   PACKAGE_AMOUNTS,
//   LEVELS,
//   getPackageConfig,
//   getLevelConfig,
//   getMaximumLevel,
//   getDailyPayout,
//   getPackageTotalIncome,
//   getPackageLevels
// };



"use strict";

// ============================================
// INTERNATIONAL TEAM PACKAGE CONFIG
// ============================================

const PACKAGES = Object.freeze({
  15: {
    name: "Silver",
    amount: 15,
    minLevel: 1,
    maxLevel: 7
  },

  35: {
    name: "Gold",
    amount: 35,
    minLevel: 8,
    maxLevel: 12
  },

  75: {
    name: "Ruby",
    amount: 75,
    minLevel: 13,
    maxLevel: 17
  },

  200: {
    name: "Diamond",
    amount: 200,
    minLevel: 18,
    maxLevel: 25
  }
});

// ============================================
// 25 LEVEL CONFIGURATION
// CUMULATIVE TEAM REQUIREMENTS
// ============================================

// const LEVELS = Object.freeze([

//   // SILVER: LEVEL 1-7

//   { level: 1, packageAmount: 15, requiredDirects: 0, directPackageAmount: null, requiredTeam: 8, income: 10, payoutDays: 20 },
//   { level: 2, packageAmount: 15, requiredDirects: 0, directPackageAmount: null, requiredTeam: 23, income: 18, payoutDays: 20 },
//   { level: 3, packageAmount: 15, requiredDirects: 1, directPackageAmount: 15, requiredTeam: 53, income: 36, payoutDays: 30 },
//   { level: 4, packageAmount: 15, requiredDirects: 1, directPackageAmount: 15, requiredTeam: 123, income: 60, payoutDays: 40 },
//   { level: 5, packageAmount: 15, requiredDirects: 2, directPackageAmount: 15, requiredTeam: 273, income: 125, payoutDays: 50 },
//   { level: 6, packageAmount: 15, requiredDirects: 2, directPackageAmount: 15, requiredTeam: 623, income: 260, payoutDays: 52 },
//   { level: 7, packageAmount: 15, requiredDirects: 3, directPackageAmount: 15, requiredTeam: 1423, income: 560, payoutDays: 70 },

//   // GOLD: LEVEL 8-12

//   { level: 8, packageAmount: 35, requiredDirects: 2, directPackageAmount: 35, requiredTeam: 2923, income: 1000, payoutDays: 80 },
//   { level: 9, packageAmount: 35, requiredDirects: 3, directPackageAmount: 35, requiredTeam: 5423, income: 1500, payoutDays: 90 },
//   { level: 10, packageAmount: 35, requiredDirects: 3, directPackageAmount: 35, requiredTeam: 8423, income: 2000, payoutDays: 100 },
//   { level: 11, packageAmount: 35, requiredDirects: 4, directPackageAmount: 35, requiredTeam: 12423, income: 2500, payoutDays: 100 },
//   { level: 12, packageAmount: 35, requiredDirects: 4, directPackageAmount: 35, requiredTeam: 17423, income: 3000, payoutDays: 100 },

//   // RUBY: LEVEL 13-17

//   { level: 13, packageAmount: 75, requiredDirects: 2, directPackageAmount: 75, requiredTeam: 23423, income: 4000, payoutDays: 120 },
//   { level: 14, packageAmount: 75, requiredDirects: 3, directPackageAmount: 75, requiredTeam: 30423, income: 4500, payoutDays: 120 },
//   { level: 15, packageAmount: 75, requiredDirects: 3, directPackageAmount: 75, requiredTeam: 38423, income: 5000, payoutDays: 120 },
//   { level: 16, packageAmount: 75, requiredDirects: 4, directPackageAmount: 75, requiredTeam: 47423, income: 5500, payoutDays: 120 },
//   { level: 17, packageAmount: 75, requiredDirects: 4, directPackageAmount: 75, requiredTeam: 57423, income: 6000, payoutDays: 120 },

//   // DIAMOND: LEVEL 18-25

//   { level: 18, packageAmount: 200, requiredDirects: 2, directPackageAmount: 200, requiredTeam: 68423, income: 7000, payoutDays: 120 },
//   { level: 19, packageAmount: 200, requiredDirects: 4, directPackageAmount: 200, requiredTeam: 80423, income: 8000, payoutDays: 120 },
//   { level: 20, packageAmount: 200, requiredDirects: 5, directPackageAmount: 200, requiredTeam: 93423, income: 9000, payoutDays: 120 },
//   { level: 21, packageAmount: 200, requiredDirects: 5, directPackageAmount: 200, requiredTeam: 107423, income: 10000, payoutDays: 120 },
//   { level: 22, packageAmount: 200, requiredDirects: 5, directPackageAmount: 200, requiredTeam: 122423, income: 11000, payoutDays: 120 },
//   { level: 23, packageAmount: 200, requiredDirects: 6, directPackageAmount: 200, requiredTeam: 138423, income: 12000, payoutDays: 120 },
//   { level: 24, packageAmount: 200, requiredDirects: 6, directPackageAmount: 200, requiredTeam: 155423, income: 13000, payoutDays: 120 },
//   { level: 25, packageAmount: 200, requiredDirects: 6, directPackageAmount: 200, requiredTeam: 175423, income: 15000, payoutDays: 120 }

// ]);


const LEVELS = Object.freeze([

  // SILVER: LEVEL 1-7

  { level: 1, packageAmount: 15, requiredDirects: 0, directPackageAmount: null, requiredTeam: 8, income: 10, payoutDays: 20 },
  { level: 2, packageAmount: 15, requiredDirects: 0, directPackageAmount: null, requiredTeam: 23, income: 18, payoutDays: 20 },
  { level: 3, packageAmount: 15, requiredDirects: 1, directPackageAmount: 15, requiredTeam: 53, income: 36, payoutDays: 30 },
  { level: 4, packageAmount: 15, requiredDirects: 2, directPackageAmount: 15, requiredTeam: 123, income: 60, payoutDays: 40 },
  { level: 5, packageAmount: 15, requiredDirects: 4, directPackageAmount: 15, requiredTeam: 273, income: 125, payoutDays: 50 },
  { level: 6, packageAmount: 15, requiredDirects: 6, directPackageAmount: 15, requiredTeam: 623, income: 260, payoutDays: 52 },
  { level: 7, packageAmount: 15, requiredDirects: 9, directPackageAmount: 15, requiredTeam: 1423, income: 560, payoutDays: 70 },

  // GOLD: LEVEL 8-12

  { level: 8, packageAmount: 35, requiredDirects: 2, directPackageAmount: 35, requiredTeam: 2923, income: 1000, payoutDays: 80 },
  { level: 9, packageAmount: 35, requiredDirects: 3, directPackageAmount: 35, requiredTeam: 5423, income: 1500, payoutDays: 90 },
  { level: 10, packageAmount: 35, requiredDirects: 3, directPackageAmount: 35, requiredTeam: 8423, income: 2000, payoutDays: 100 },
  { level: 11, packageAmount: 35, requiredDirects: 4, directPackageAmount: 35, requiredTeam: 12423, income: 2500, payoutDays: 100 },
  { level: 12, packageAmount: 35, requiredDirects: 4, directPackageAmount: 35, requiredTeam: 17423, income: 3000, payoutDays: 100 },

  // RUBY: LEVEL 13-17

  { level: 13, packageAmount: 75, requiredDirects: 2, directPackageAmount: 75, requiredTeam: 23423, income: 4000, payoutDays: 120 },
  { level: 14, packageAmount: 75, requiredDirects: 3, directPackageAmount: 75, requiredTeam: 30423, income: 4500, payoutDays: 120 },
  { level: 15, packageAmount: 75, requiredDirects: 3, directPackageAmount: 75, requiredTeam: 38423, income: 5000, payoutDays: 120 },
  { level: 16, packageAmount: 75, requiredDirects: 4, directPackageAmount: 75, requiredTeam: 47423, income: 5500, payoutDays: 120 },
  { level: 17, packageAmount: 75, requiredDirects: 4, directPackageAmount: 75, requiredTeam: 57423, income: 6000, payoutDays: 120 },

  // DIAMOND: LEVEL 18-25

  { level: 18, packageAmount: 200, requiredDirects: 2, directPackageAmount: 200, requiredTeam: 68423, income: 7000, payoutDays: 120 },
  { level: 19, packageAmount: 200, requiredDirects: 4, directPackageAmount: 200, requiredTeam: 80423, income: 8000, payoutDays: 120 },
  { level: 20, packageAmount: 200, requiredDirects: 5, directPackageAmount: 200, requiredTeam: 93423, income: 9000, payoutDays: 120 },
  { level: 21, packageAmount: 200, requiredDirects: 5, directPackageAmount: 200, requiredTeam: 107423, income: 10000, payoutDays: 120 },
  { level: 22, packageAmount: 200, requiredDirects: 5, directPackageAmount: 200, requiredTeam: 122423, income: 11000, payoutDays: 120 },
  { level: 23, packageAmount: 200, requiredDirects: 6, directPackageAmount: 200, requiredTeam: 138423, income: 12000, payoutDays: 120 },
  { level: 24, packageAmount: 200, requiredDirects: 6, directPackageAmount: 200, requiredTeam: 155423, income: 13000, payoutDays: 120 },
  { level: 25, packageAmount: 200, requiredDirects: 6, directPackageAmount: 200, requiredTeam: 175423, income: 15000, payoutDays: 120 }

]);


// ============================================
// PACKAGE AMOUNTS
// ============================================

const PACKAGE_AMOUNTS = Object.freeze(
  Object.keys(PACKAGES).map(Number)
);

// ============================================
// VALIDATION
// ============================================

if (LEVELS.length !== 25) {
  throw new Error("Package configuration must contain 25 levels.");
}

for (let i = 0; i < LEVELS.length; i++) {
  const level = LEVELS[i];

  if (level.level !== i + 1) {
    throw new Error(`Invalid level sequence at level ${i + 1}.`);
  }

  if (
    !Number.isFinite(level.income) ||
    level.income < 0 ||
    !Number.isInteger(level.payoutDays) ||
    level.payoutDays <= 0 ||
    !Number.isInteger(level.requiredTeam) ||
    level.requiredTeam < 0 ||
    !Number.isInteger(level.requiredDirects) ||
    level.requiredDirects < 0
  ) {
    throw new Error(`Invalid configuration for level ${level.level}.`);
  }
}

// ============================================
// HELPER FUNCTIONS
// ============================================

function getPackageConfig(amount) {
  return PACKAGES[Number(amount)] || null;
}

function getLevelConfig(level) {
  return LEVELS.find(
    item => item.level === Number(level)
  ) || null;
}

function getMaximumLevel(packageAmount) {
  const pkg = getPackageConfig(packageAmount);
  return pkg ? pkg.maxLevel : 0;
}

function getDailyPayout(level) {
  const config = getLevelConfig(level);

  if (!config) return 0;

  return config.income / config.payoutDays;
}

function getPackageTotalIncome(packageAmount) {
  const pkg = getPackageConfig(packageAmount);

  if (!pkg) return 0;

  return LEVELS
    .filter(level =>
      level.level >= pkg.minLevel &&
      level.level <= pkg.maxLevel
    )
    .reduce((total, level) => total + level.income, 0);
}

function getPackageLevels(packageAmount) {
  const pkg = getPackageConfig(packageAmount);

  if (!pkg) return [];

  return LEVELS.filter(level =>
    level.level >= pkg.minLevel &&
    level.level <= pkg.maxLevel
  );
}

// ============================================
// EXPORTS
// ============================================

module.exports = {
  PACKAGES,
  PACKAGE_AMOUNTS,
  LEVELS,
  getPackageConfig,
  getLevelConfig,
  getMaximumLevel,
  getDailyPayout,
  getPackageTotalIncome,
  getPackageLevels
};
