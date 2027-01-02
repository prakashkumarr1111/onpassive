 

const express = require('express');
const router = express.Router();

router.use('/setting', require('./setting'));

// 🔐 Auth routes
router.use('/auth', require('./auth'));

// 👤 User routes
router.use('/user', require('./user'));

// 🔐 Admin Auth
router.use('/admin', require('./adminAuth'));

// 🔥 Admin Manual Transaction
router.use('/admin', require('./adminManualTransaction'));

// 🎥 Admin Promo Video Route
 
router.use('/admin', require('./adminReports'));

// 👇 Generic admin routes
router.use('/admin', require('./admin'));

// 📢 Notifications
router.use('/admin/notifications', require('./adminNotification'));

// 🔗 Other modules
router.use('/referral', require('./referral'));
router.use('/transaction', require('./transaction'));
router.use('/wallet', require('./wallet'));
router.use('/income', require('./incomeRoutes'));

router.use('/deposit', require('./depositRoutes'));

router.use('/live-transactions', require('./usdtLiveRoutes'));

router.use('/packages', require('./packages'));

// 📦 Package Progress Route
router.use('/package-progress', require('./packageProgress'));

router.use('/support', require('./support'));
router.use('/dashboard', require('./dashboard'));
// router.use('/community', require('./community'));
 router.use('/community', require('./communityRoutes'));
 router.use("/royalty", require("./royaltyRoutes"));
// 🎥 User Promo Video Route

// NEW YEAR ENDING FAST TRACK ADMIN ROUTE
router.use(
  "/admin/year-ending-fast-track",
  require("./yearEndingFastTrack")
);
 
// 🌐 Root test
router.get('/', (req, res) => {
  res.send('API is running');
});

module.exports = router;
