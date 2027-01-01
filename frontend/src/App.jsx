 
 


// // import React, { useEffect, useState } from 'react';
// // import {
// //   BrowserRouter as Router,
// //   Routes,
// //   Route,
// //   Navigate,
// //   useLocation,
// // } from 'react-router-dom';
// // import { ToastContainer } from 'react-toastify';
// // import 'react-toastify/dist/ReactToastify.css';
// // import api from './api/axios.js'; 
// // import { AuthProvider, useAuth } from './context/AuthContext.jsx';
// // import RequireUserAuth from './components/RequireUserAuth.jsx';
// // import RequireAdminAuth from './components/RequireAdminAuth.jsx';

// // // 🔹 Public Pages
// // import Home from './pages/auth/Home.jsx';
// // import Login from './pages/auth/Login.jsx';
// // import About from "./pages/auth/About";

// // import Register from './pages/auth/Register.jsx';
// // import MaintenancePage from './pages/error/MaintenancePage.jsx';
// // import ForgotPassword from './pages/auth/ForgotPassword.jsx';
// // import ResetPassword from './pages/auth/ResetPassword.jsx'; 

// // // 🔹 User Pages
// // import Dashboard from './pages/user/Dashboard.jsx';
// // import UserProfile from './pages/user/UserProfile.jsx';
// // import FAQPage from './pages/user/FAQPage.jsx';
// // // import EditProfile from './pages/user/EditProfile';
// // import UserWithdrawalHistory from './pages/user/UserWithdrawalHistory.jsx';
// // import WalletHistory from './pages/user/WalletHistory.jsx';
// // import AllTeamPage from './pages/user/AllTeamPage.jsx';
// // import DirectTeamPage from './pages/user/DirectTeamPage.jsx';
// // import DirectIncome from './pages/user/DirectIncome.jsx';
// //  import LevelIncome from './pages/user/LevelIncome.jsx';
// // import FastTrackIncome from './pages/user/FastTrackIncome.jsx';
// //  import DailyROIIncome from './components/dashboard/DailyROI.jsx';
// // import MyTransfers from './pages/user/MyTransfers.jsx';
// // import DepositHistory from "./pages/user/DepositHistory.jsx";
// // import TopupDetails from "./pages/user/TopupDetails.jsx";
// // import CommunityEarning from './pages/user/CommunityEarning';
// // import Support from "./pages/user/Support.jsx";
// // import TransactionDetails from './pages/user/TransactionDetails.jsx';
// // import DownlineBusiness from './pages/user/DownlineBusiness.jsx';
// // import CreditToWallet from './pages/user/CreditToWallet.jsx';
// // import Notifications from "./pages/user/Notifications.jsx";
 
// // import AllWithdrawals from './pages/user/AllWithdrawals.jsx';
// // import UserLayout from "./components/layout/UserLayout.jsx";
 
// //  import GlobalTeam from './pages/user/GlobalTeam';
// // // 🔹 Admin Pages
// // import AdminLogin from './pages/admin/AdminLogin.jsx';
// // import AdminLayout from './pages/admin/AdminLayout.jsx';
// // import AdminDashboard from './pages/admin/Admin.jsx';
// // import UserListTable from './pages/admin/UserListTable.jsx';
// // import DepositTable from './pages/admin/DepositTable.jsx';
// // import AdminTransactions from './pages/admin/AdminTransactions.jsx';
// // import TotalTopUpPage from './pages/admin/TotalTopUpPage.jsx';
// // import AdminSettingsPage from './pages/admin/AdminSettingsPage.jsx';
// // import RequestWithdrawalPage from './pages/admin/RequestWithdrawalPage.jsx';
// // import AllWithdrawalsPage from './pages/admin/AllWithdrawalsPage.jsx';
// // import DirectIncomePage from './pages/admin/DirectIncomePage.jsx';
// // import LevelIncomePage from './pages/admin/LevelIncomePage.jsx';
// // import WalletSummaryPage from './pages/admin/WalletSummaryPage.jsx';
// // import FastTrackReport from './pages/admin/FastTrackReport.jsx';
// // import UserFundOverview from './pages/admin/UserFundOverview.jsx';
// // import CreditToWalletPage from './pages/admin/CreditToWallet.jsx';
// // import BlockedUsers from "./pages/admin/BlockedUsers.jsx";
// // import ReverseTransaction from './pages/admin/ReverseTransaction.jsx';
// // import AddUser from './pages/admin/AddUser.jsx';
// // import AdminNotifications from './pages/admin/AdminCreateNotification.jsx';
// // import AdminSupport from "./pages/admin/AdminSupport.jsx";
// // import ManualDeposit from './pages/admin/ManualDeposit.jsx';
// // import AdminPromoVideo from './pages/admin/AdminPromoVideo.jsx';
// // import AdminLoginStats from './pages/admin/AdminLoginStats.jsx'; 
// // import AdminSecurity from './pages/admin/AdminSecurity.jsx'; 
// // import DeviceManager from './pages/admin/DeviceManager.jsx';
// // import BoosterOfferPage from './pages/admin/BoosterOfferPage.jsx';
// // import AdminManageUsers from './pages/admin/AdminManageUsers.jsx';
// // import AdminLeaderPackage from './pages/admin/AdminLeaderPackage.jsx';
// // import MonthlyRewardReport from './pages/admin/MonthlyRewardReport.jsx';
// // import WalletDirectStats from './pages/admin/WalletDirectStats'; 
// //   import UserDirectsReport from './pages/admin/UserDirectsReport';
// // import UserLifetimeTxReport from './pages/admin/UserLifetimeTxReport';
// // import LeaderAutoWithdraw from './pages/admin/LeaderAutoWithdraw';
// // import DepositAddressMonitor from './pages/admin/DepositAddressMonitor';
// // import IndiaBoostControl from './pages/admin/IndiaBoostControl';
// // import FastTrackProgress from './pages/admin/FastTrackProgress.jsx';
// // import UserLevelReport from './pages/admin/UserLevelReport';
// // import ChangeSponsor from './pages/admin/ChangeSponsor';
// // import WalletUpdateHistory from './pages/admin/WalletUpdateHistory'; // Path apne hisaab se adjust kar lena
// // import YearEndingFastTrackProgress from './pages/admin/YearEndingFastTrackProgress.jsx';
// // // 📜 Scroll Restoration
// // // const ScrollToTop = () => {
// // //   const { pathname } = useLocation();
// // //   useEffect(() => window.scrollTo(0, 0), [pathname]);
// // //   return null;
// // // };

// // // 📜 Scroll Restoration
// // const ScrollToTop = () => {
// //   const { pathname } = useLocation();
// //   useEffect(() => {
// //       window.scrollTo(0, 0); // ✅ Curly braces ke andar daal diya
// //   }, [pathname]);
// //   return null;
// // };

// // function AppContent() {
// //   const location = useLocation();
// //   const path = location.pathname;
// //   const [maintenance, setMaintenance] = useState(false);
// //   const [checked, setChecked] = useState(false);
// //   const [whitelist, setWhitelist] = useState([]);

// //   const isAdmin = !!localStorage.getItem('adminToken');
// //   const hostname = window.location.hostname;
// //   const isGoodSubdomain = hostname.startsWith('good.');

// //   useEffect(() => {
// //     // 🔥 MAINTENANCE BYPASS: Network Errors se bachne ke liye 🔥
// //     setMaintenance(false);
// //     setWhitelist([]);
// //     setChecked(true);
// //   }, []);

// //   const currentUserId = JSON.parse(localStorage.getItem('user'))?.userId;
// //   const isAllowed = !maintenance || whitelist.includes(currentUserId) || isAdmin;

// //   // Premium HelpingPools initial loader
// //   if (!checked) return (
// //     <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f5faf7] px-5 text-slate-800">
// //       <div className="pointer-events-none absolute inset-0">
// //         <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl" />
// //         <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-green-200/50 blur-3xl" />
// //         <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: "linear-gradient(#14532d 1px, transparent 1px), linear-gradient(90deg, #14532d 1px, transparent 1px)", backgroundSize: "34px 34px" }} />
// //       </div>
// //       <div className="relative z-10 w-full max-w-sm rounded-3xl border border-white/80 bg-white/85 p-8 text-center shadow-[0_24px_80px_rgba(15,80,45,0.12)] backdrop-blur-xl sm:p-10">
// //         <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center">
// //           <div className="absolute inset-0 rounded-[26px] border-2 border-emerald-100" />
// //           <div className="absolute inset-0 animate-spin rounded-[26px] border-2 border-transparent border-t-emerald-500 border-r-green-400" />
// //           <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 text-2xl font-black text-white shadow-lg shadow-emerald-600/25">H</div>
// //         </div>
// //         <p className="text-xs font-bold uppercase tracking-[0.28em] text-emerald-700">Welcome to</p>
// //         <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">HelpingPools</h1>
// //         <p className="mt-2 text-sm text-slate-500">Smart Digital Ecosystem</p>
// //         <div className="mt-8">
// //           <div className="mb-3 flex items-center justify-between text-xs font-semibold">
// //             <span className="text-slate-700">Preparing your experience</span>
// //             <span className="text-emerald-700">Please wait</span>
// //           </div>
// //           <div className="h-1.5 overflow-hidden rounded-full bg-emerald-50">
// //             <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-emerald-400 via-green-500 to-emerald-600" />
// //           </div>
// //         </div>
// //         <div className="mt-7 flex items-center justify-center gap-2 text-xs text-slate-400">
// //           <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
// //           Secure connection initialization
// //         </div>
// //       </div>
// //       <p className="absolute bottom-5 text-[11px] tracking-wide text-slate-400">© {new Date().getFullYear()} HelpingPools. All rights reserved.</p>
// //     </div>
// //   );

// //   if (!isAllowed) return <MaintenancePage />;

// //   return (
// //     // 🔥 Main Wrapper Updated to Light/Green Theme
// //     <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-green-500/30 selection:text-green-900 relative">
      
// //       {/* 🔥 GLOBAL BACKGROUND EFFECTS (Light Theme Grid & Glow) */}
// //       <div className="fixed inset-0 pointer-events-none z-0" style={{
// //           backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 0, 0.04) 1px, transparent 1px)',
// //           backgroundSize: '50px 50px'
// //       }}></div>
// //       <div className="fixed inset-0 pointer-events-none z-0">
// //         <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-green-400/10 blur-[120px] rounded-full"></div>
// //         <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-emerald-600/10 blur-[120px] rounded-full"></div>
// //       </div>

// //       <div className="min-h-screen relative z-10">
// //         <ScrollToTop />
        
// //         {isGoodSubdomain ? (
// //           /* ================= ADMIN ================= */
// //           <Routes>
// //             <Route path="/" element={<Navigate to="/community-access" />} />
// //             <Route path="/community-access" element={<AdminLogin />} />
// //             <Route path="/super-panal" element={<RequireAdminAuth><AdminLayout /></RequireAdminAuth>}>
// //               <Route index element={<AdminDashboard />} />
// //               <Route path="users" element={<UserListTable />} />
// //               <Route path="topups" element={<TotalTopUpPage />} />
// //               <Route path="deposits" element={<DepositTable />} />
// //               <Route path="address-monitor" element={<DepositAddressMonitor />} />
// //               <Route path="india-boost" element={<IndiaBoostControl />} />
// //               <Route path="booster-offer" element={<BoosterOfferPage />} />
// //               <Route path="change-sponsor" element={<ChangeSponsor />} />
// //               <Route path="wallet-history" element={<WalletUpdateHistory />} />
// //               <Route path="security" element={<AdminSecurity />} />
// //               <Route path="withdrawals/request" element={<RequestWithdrawalPage />} />
// //               <Route path="withdrawals/all" element={<AllWithdrawalsPage />} />
// //               <Route path="direct-income" element={<DirectIncomePage />} />
// //               <Route path="notifications" element={<AdminNotifications />} />
// //               <Route path="level-income" element={<LevelIncomePage />} />
// //               <Route path="wallet-summary" element={<WalletSummaryPage />} />
// //               <Route path="fast-track-report" element={<FastTrackReport />} />
// //               <Route path="fast-track-progress" element={<FastTrackProgress />} />
// //               <Route
// //   path="year-ending-fast-track"
// //   element={<YearEndingFastTrackProgress />}
// // />
// //               <Route path="user-fund-overview" element={<UserFundOverview />} />
// //               <Route path="credit-to-wallet" element={<CreditToWalletPage />} />
// //               <Route path="blocked-users" element={<BlockedUsers />} />
// //               <Route path="transactions" element={<AdminTransactions />} />
// //               <Route path="user-level-report" element={<UserLevelReport />} />
// //               <Route path="wallet-direct-stats" element={<WalletDirectStats />} />
// //                <Route path="user-directs" element={<UserDirectsReport />} />
// //               <Route path="user-lifetime-tx" element={<UserLifetimeTxReport />} />
// //               <Route path="leader-auto-withdraw" element={<LeaderAutoWithdraw />} />
// //               <Route path="reward-progress" element={<MonthlyRewardReport />} />
// //               <Route path="settings" element={<AdminSettingsPage />} />
// //               <Route path="transactions/reverse" element={<ReverseTransaction />} />
// //               <Route path="login-stats" element={<AdminLoginStats />} />
// //               <Route path="add-user" element={<AddUser />} />
// //               <Route path="manual-deposit" element={<ManualDeposit />} />
// //               <Route path="promo-video" element={<AdminPromoVideo />} />
// //               <Route path="device-manager" element={<DeviceManager />} />
// //               <Route path="manage-users" element={<AdminManageUsers />} />
// //               <Route
// //   path="leader-package"
// //   element={<AdminLeaderPackage />}
// // />
// //               <Route path="support" element={<AdminSupport />} />
// //             </Route>
// //             <Route path="*" element={<Navigate to="/community-access" />} />
// //           </Routes>
// //         ) : (
// //           /* ================= USER / PUBLIC ================= */
// //           <Routes>
// //             <Route path="/" element={<Home />} />
// //             <Route path="/login" element={<Login />} />
// //             <Route path="/about" element={<About />} />
// //             <Route path="/register" element={<Register />} />
// //             <Route path="/maintenance" element={<MaintenancePage />} />
// //             <Route path="/forgot-password" element={<ForgotPassword />} />
// //             <Route path="/reset-password/:token" element={<ResetPassword />} />

// // <Route
// //   path="/reset-transaction-password/:token"
// //   element={<ResetPassword />}
// // />

// //             <Route path="/dashboard" element={<RequireUserAuth><UserLayout><Dashboard /></UserLayout></RequireUserAuth>} />
// //             <Route path="/dashboard/:userId" element={<RequireUserAuth><UserLayout><Dashboard /></UserLayout></RequireUserAuth>} />
// //            <Route 
// //     path="/profile" 
// //     element={<RequireUserAuth><UserLayout><UserProfile /></UserLayout></RequireUserAuth>} 
// // />

// // {/* <Route 
// //     path="/edit-profile" 
// //     element={<RequireUserAuth><UserLayout><EditProfile /></UserLayout></RequireUserAuth>} 
// // /> */}
// // <Route 
// //     path="/faq" 
// //     element={<RequireUserAuth><UserLayout><FAQPage /></UserLayout></RequireUserAuth>} 
// //   />
// //  <Route path="/withdrawals" element={<RequireUserAuth><UserLayout><UserWithdrawalHistory /></UserLayout></RequireUserAuth>} />
// //             <Route
// //   path="/all-withdrawals"
// //   element={
// //     <RequireUserAuth>
// //       <UserLayout>
// //         <AllWithdrawals />
// //       </UserLayout>
// //     </RequireUserAuth>
// //   }
// // />
// //             <Route path="/notifications" element={<RequireUserAuth><UserLayout><Notifications/></UserLayout></RequireUserAuth>} />
// //             <Route path="/wallet-history" element={<RequireUserAuth><UserLayout><WalletHistory /></UserLayout></RequireUserAuth>} />
// //             <Route path="/direct-team" element={<RequireUserAuth><UserLayout><DirectTeamPage /></UserLayout></RequireUserAuth>} />
// //             <Route path="/all-team" element={<RequireUserAuth><UserLayout><AllTeamPage /></UserLayout></RequireUserAuth>} />
// //             <Route 
// //     path="/global-community" 
// //     element={
// //         <RequireUserAuth>
// //             <UserLayout>
// //                 <GlobalTeam />
// //             </UserLayout>
// //         </RequireUserAuth>
// //     } 
// // />
 
// // <Route path="/community-income" element={<RequireUserAuth><UserLayout><CommunityEarning /></UserLayout></RequireUserAuth>} />
// //              <Route path="/direct-income" element={<RequireUserAuth><UserLayout><DirectIncome /></UserLayout></RequireUserAuth>} />
// // <Route path="/level-income" element={<RequireUserAuth><UserLayout><LevelIncome /></UserLayout></RequireUserAuth>} />
// //  <Route path="/fast-track-income" element={<RequireUserAuth><UserLayout><FastTrackIncome /></UserLayout></RequireUserAuth>} />            <Route path="/daily-roi" element={<RequireUserAuth><UserLayout><DailyROIIncome /></UserLayout></RequireUserAuth>} />
// //              <Route path="/my-transfers" element={<RequireUserAuth><UserLayout><MyTransfers /></UserLayout></RequireUserAuth>} />
// //             <Route path="/deposit-history" element={<RequireUserAuth><UserLayout><DepositHistory /></UserLayout></RequireUserAuth>} />
// //             <Route path="/topup-details" element={<RequireUserAuth><UserLayout><TopupDetails /></UserLayout></RequireUserAuth>} />
// //             <Route path="/support" element={<RequireUserAuth><UserLayout><Support /></UserLayout></RequireUserAuth>} />
// //             <Route path="/transaction-details" element={<RequireUserAuth><UserLayout><TransactionDetails /></UserLayout></RequireUserAuth>} />
// //             <Route path="/downline-business" element={<RequireUserAuth><UserLayout><DownlineBusiness /></UserLayout></RequireUserAuth>} />
// //             <Route path="/credit-to-wallet" element={<RequireUserAuth><UserLayout><CreditToWallet /></UserLayout></RequireUserAuth>} />
// //             <Route path="*" element={<Navigate to="/" />} />
// //           </Routes>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// // function AppWithAuthReady() {
// //   const { ready } = useAuth();
  
// //   // Premium HelpingPools authentication loader
// //   if (!ready) return (
// //     <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f5faf7] px-5 text-slate-800">
// //       <div className="pointer-events-none absolute inset-0">
// //         <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl" />
// //         <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-green-200/50 blur-3xl" />
// //       </div>
// //       <div className="relative z-10 w-full max-w-sm rounded-3xl border border-white/80 bg-white/90 p-8 text-center shadow-[0_24px_80px_rgba(15,80,45,0.12)] backdrop-blur-xl sm:p-10">
// //         <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 text-2xl font-black text-white shadow-lg shadow-emerald-600/25">H</div>
// //         <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">HelpingPools</h2>
// //         <p className="mt-2 text-sm text-slate-500">Verifying your secure session</p>
// //         <div className="mt-7 flex items-center justify-center gap-2">
// //           <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-600" />
// //           <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-600 [animation-delay:150ms]" />
// //           <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-600 [animation-delay:300ms]" />
// //         </div>
// //         <p className="mt-5 text-xs text-slate-400">Please wait while we securely prepare your account.</p>
// //       </div>
// //     </div>
// //   );
// //   return <AppContent />;
// // }

// // export default function App() {
// //   return (
// //     <AuthProvider>
// //       <Router>
// //         <AppWithAuthReady />
        
// //         {/* 👇 TOAST THEME UPDATED TO LIGHT 👇 */}
// //         <ToastContainer theme="light" position="top-right" autoClose={3000} />
        
// //       </Router>
// //     </AuthProvider>
// //   );
// // }
 

 
 


// import React, { useEffect, useState } from 'react';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
//   useLocation,
// } from 'react-router-dom';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import api from './api/axios.js'; 
// import { AuthProvider, useAuth } from './context/AuthContext.jsx';
// import RequireUserAuth from './components/RequireUserAuth.jsx';
// import RequireAdminAuth from './components/RequireAdminAuth.jsx';

// // 🔹 Public Pages
// import Home from './pages/auth/Home.jsx';
// import Login from './pages/auth/Login.jsx';
// import About from "./pages/auth/About";

// import Register from './pages/auth/Register.jsx';
// import MaintenancePage from './pages/error/MaintenancePage.jsx';
// import ForgotPassword from './pages/auth/ForgotPassword.jsx';
// import ResetPassword from './pages/auth/ResetPassword.jsx'; 

// // 🔹 User Pages
// import Dashboard from './pages/user/Dashboard.jsx';
// import UserProfile from './pages/user/UserProfile.jsx';
// import FAQPage from './pages/user/FAQPage.jsx';
// // import EditProfile from './pages/user/EditProfile';
// import UserWithdrawalHistory from './pages/user/UserWithdrawalHistory.jsx';
// import WalletHistory from './pages/user/WalletHistory.jsx';
// import AllTeamPage from './pages/user/AllTeamPage.jsx';
// import DirectTeamPage from './pages/user/DirectTeamPage.jsx';
// import DirectIncome from './pages/user/DirectIncome.jsx';
//  import LevelIncome from './pages/user/LevelIncome.jsx';
// import FastTrackIncome from './pages/user/FastTrackIncome.jsx';
//  import DailyROIIncome from './components/dashboard/DailyROI.jsx';
// import MyTransfers from './pages/user/MyTransfers.jsx';
// import DepositHistory from "./pages/user/DepositHistory.jsx";
// import TopupDetails from "./pages/user/TopupDetails.jsx";
// import CommunityEarning from './pages/user/CommunityEarning';
// import Support from "./pages/user/Support.jsx";
// import TransactionDetails from './pages/user/TransactionDetails.jsx';
// import DownlineBusiness from './pages/user/DownlineBusiness.jsx';
// import CreditToWallet from './pages/user/CreditToWallet.jsx';
// import Notifications from "./pages/user/Notifications.jsx";
 
// import AllWithdrawals from './pages/user/AllWithdrawals.jsx';
// import UserLayout from "./components/layout/UserLayout.jsx";
 
//  import GlobalTeam from './pages/user/GlobalTeam';
// // 🔹 Admin Pages
// import AdminLogin from './pages/admin/AdminLogin.jsx';
// import AdminLayout from './pages/admin/AdminLayout.jsx';
// import AdminDashboard from './pages/admin/Admin.jsx';
// import UserListTable from './pages/admin/UserListTable.jsx';
// import DepositTable from './pages/admin/DepositTable.jsx';
// import AdminTransactions from './pages/admin/AdminTransactions.jsx';
// import TotalTopUpPage from './pages/admin/TotalTopUpPage.jsx';
// import AdminSettingsPage from './pages/admin/AdminSettingsPage.jsx';
// import RequestWithdrawalPage from './pages/admin/RequestWithdrawalPage.jsx';
// import AllWithdrawalsPage from './pages/admin/AllWithdrawalsPage.jsx';
// import DirectIncomePage from './pages/admin/DirectIncomePage.jsx';
// import LevelIncomePage from './pages/admin/LevelIncomePage.jsx';
// import WalletSummaryPage from './pages/admin/WalletSummaryPage.jsx';
// import FastTrackReport from './pages/admin/FastTrackReport.jsx';
// import UserFundOverview from './pages/admin/UserFundOverview.jsx';
// import CreditToWalletPage from './pages/admin/CreditToWallet.jsx';
// import BlockedUsers from "./pages/admin/BlockedUsers.jsx";
// import ReverseTransaction from './pages/admin/ReverseTransaction.jsx';
// import AddUser from './pages/admin/AddUser.jsx';
// import AdminNotifications from './pages/admin/AdminCreateNotification.jsx';
// import AdminSupport from "./pages/admin/AdminSupport.jsx";
// import ManualDeposit from './pages/admin/ManualDeposit.jsx';
// import AdminPromoVideo from './pages/admin/AdminPromoVideo.jsx';
// import AdminLoginStats from './pages/admin/AdminLoginStats.jsx'; 
// import AdminSecurity from './pages/admin/AdminSecurity.jsx'; 
// import DeviceManager from './pages/admin/DeviceManager.jsx';
// import BoosterOfferPage from './pages/admin/BoosterOfferPage.jsx';
// import AdminManageUsers from './pages/admin/AdminManageUsers.jsx';
// import AdminLeaderPackage from './pages/admin/AdminLeaderPackage.jsx';
// import MonthlyRewardReport from './pages/admin/MonthlyRewardReport.jsx';
// import WalletDirectStats from './pages/admin/WalletDirectStats'; 
//   import UserDirectsReport from './pages/admin/UserDirectsReport';
// import UserLifetimeTxReport from './pages/admin/UserLifetimeTxReport';
// import LeaderAutoWithdraw from './pages/admin/LeaderAutoWithdraw';
// import DepositAddressMonitor from './pages/admin/DepositAddressMonitor';
// import IndiaBoostControl from './pages/admin/IndiaBoostControl';
// import FastTrackProgress from './pages/admin/FastTrackProgress.jsx';
// import UserLevelReport from './pages/admin/UserLevelReport';
// import ChangeSponsor from './pages/admin/ChangeSponsor';
// import WalletUpdateHistory from './pages/admin/WalletUpdateHistory'; // Path apne hisaab se adjust kar lena
// import YearEndingFastTrackProgress from './pages/admin/YearEndingFastTrackProgress.jsx';
// // 📜 Scroll Restoration
// // const ScrollToTop = () => {
// //   const { pathname } = useLocation();
// //   useEffect(() => window.scrollTo(0, 0), [pathname]);
// //   return null;
// // };

// // 📜 Scroll Restoration
// const ScrollToTop = () => {
//   const { pathname } = useLocation();
//   useEffect(() => {
//       window.scrollTo(0, 0); // ✅ Curly braces ke andar daal diya
//   }, [pathname]);
//   return null;
// };

// function PremiumLoader({ label = "Preparing your workspace" }) {
//   return (
//     <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#191614] px-5 text-[#F2E9DF]">
//       <style>{`
//         @keyframes espresso-orbit { to { transform: rotate(360deg); } }
//         @keyframes espresso-sheen { 0% { transform: translateX(-120%); } 100% { transform: translateX(220%); } }
//         @keyframes espresso-pulse { 0%,100% { opacity:.45; transform:scale(.92); } 50% { opacity:1; transform:scale(1); } }
//         .espresso-orbit { animation: espresso-orbit 2.8s linear infinite; }
//         .espresso-sheen { animation: espresso-sheen 2.1s ease-in-out infinite; }
//         .espresso-pulse { animation: espresso-pulse 1.6s ease-in-out infinite; }
//         @media (prefers-reduced-motion: reduce) {
//           .espresso-orbit,.espresso-sheen,.espresso-pulse { animation:none !important; }
//         }
//       `}</style>
//       <div className="pointer-events-none absolute inset-0" aria-hidden="true">
//         <div className="absolute -left-28 -top-28 h-80 w-80 rounded-full bg-[#A88768]/10 blur-[100px]" />
//         <div className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-[#C2A98F]/[0.08] blur-[110px]" />
//         <div className="absolute inset-0 opacity-[0.045]" style={{
//           backgroundImage: 'linear-gradient(#C2A98F 1px, transparent 1px), linear-gradient(90deg, #C2A98F 1px, transparent 1px)',
//           backgroundSize: '42px 42px'
//         }} />
//       </div>
//       <div className="relative z-10 w-full max-w-[390px] overflow-hidden rounded-[30px] border border-[#C2A98F]/20 bg-[#241E19]/95 px-7 py-9 text-center shadow-[0_30px_100px_rgba(0,0,0,0.48)] backdrop-blur-2xl sm:px-10">
//         <div className="relative mx-auto mb-7 flex h-24 w-24 items-center justify-center">
//           <div className="absolute inset-0 rounded-[30px] border border-[#C2A98F]/15" />
//           <div className="espresso-orbit absolute inset-0 rounded-[30px] border-2 border-transparent border-t-[#D8C2AA] border-r-[#8D7057]/70" />
//           <div className="flex h-[68px] w-[68px] items-center justify-center rounded-[22px] border border-[#D8C2AA]/25 bg-gradient-to-br from-[#5A4636] via-[#35291F] to-[#211B17] text-[27px] font-black tracking-[-0.08em] text-[#E6D2BD] shadow-[0_12px_35px_rgba(0,0,0,0.35)]">
//             H<span className="text-[#B69A7E]">P</span>
//           </div>
//           <span className="espresso-pulse absolute -right-1 top-2 h-2.5 w-2.5 rounded-full bg-[#D8C2AA] shadow-[0_0_16px_#C2A98F]" />
//         </div>
//         <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#B69A7E]">Welcome to</p>
//         <h1 className="mt-2 text-[26px] font-semibold tracking-[-0.04em] text-[#F3E9DE]">HelpingPools</h1>
//         <p className="mt-2 text-[13px] text-[#A99A8C]">A smoother, more secure experience</p>
//         <div className="mt-8">
//           <div className="mb-3 flex items-center justify-between gap-3 text-[11px] font-medium">
//             <span className="text-[#C9B9A9]">{label}</span>
//             <span className="text-[#B69A7E]">Please wait</span>
//           </div>
//           <div className="relative h-[3px] overflow-hidden rounded-full bg-[#49382B]">
//             <div className="espresso-sheen absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#E2CBB2] to-transparent" />
//           </div>
//         </div>
//         <div className="mt-7 flex items-center justify-center gap-2 text-[10px] tracking-[0.12em] text-[#87786B]">
//           <span className="espresso-pulse h-1.5 w-1.5 rounded-full bg-[#C2A98F]" />
//           SECURE SESSION INITIALIZATION
//         </div>
//       </div>
//       <p className="absolute bottom-5 px-4 text-center text-[10px] tracking-[0.12em] text-[#74675C]">
//         © {new Date().getFullYear()} HelpingPools · All rights reserved
//       </p>
//     </div>
//   );
// }

// function AppContent() {
//   const location = useLocation();
//   const path = location.pathname;
//   const [maintenance, setMaintenance] = useState(false);
//   const [checked, setChecked] = useState(false);
//   const [whitelist, setWhitelist] = useState([]);

//   const isAdmin = !!localStorage.getItem('adminToken');
//   const hostname = window.location.hostname;
//   const isGoodSubdomain = hostname.startsWith('good.');

//   useEffect(() => {
//     // 🔥 MAINTENANCE BYPASS: Network Errors se bachne ke liye 🔥
//     setMaintenance(false);
//     setWhitelist([]);
//     setChecked(true);
//   }, []);

//   const currentUserId = JSON.parse(localStorage.getItem('user'))?.userId;
//   const isAllowed = !maintenance || whitelist.includes(currentUserId) || isAdmin;

//   // Premium Espresso bootstrap loader
//   if (!checked) return <PremiumLoader label="Preparing your workspace" />;

//   if (!isAllowed) return <MaintenancePage />;

//   return (
//     <div className="relative min-h-screen overflow-x-hidden bg-[#191614] font-sans text-[#F2E9DF] selection:bg-[#C2A98F]/30 selection:text-white">
//       <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
//         <div className="absolute inset-0 opacity-[0.035]" style={{
//           backgroundImage: 'linear-gradient(#C2A98F 1px, transparent 1px), linear-gradient(90deg, #C2A98F 1px, transparent 1px)',
//           backgroundSize: '48px 48px'
//         }} />
//         <div className="absolute -right-32 -top-40 h-[26rem] w-[26rem] rounded-full bg-[#9B7658]/10 blur-[110px]" />
//         <div className="absolute -bottom-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#C2A98F]/[0.07] blur-[120px]" />
//       </div>

//       <div className="min-h-screen relative z-10">
//         <ScrollToTop />
        
//         {isGoodSubdomain ? (
//           /* ================= ADMIN ================= */
//           <Routes>
//             <Route path="/" element={<Navigate to="/community-access" />} />
//             <Route path="/community-access" element={<AdminLogin />} />
//             <Route path="/super-panal" element={<RequireAdminAuth><AdminLayout /></RequireAdminAuth>}>
//               <Route index element={<AdminDashboard />} />
//               <Route path="users" element={<UserListTable />} />
//               <Route path="topups" element={<TotalTopUpPage />} />
//               <Route path="deposits" element={<DepositTable />} />
//               <Route path="address-monitor" element={<DepositAddressMonitor />} />
//               <Route path="india-boost" element={<IndiaBoostControl />} />
//               <Route path="booster-offer" element={<BoosterOfferPage />} />
//               <Route path="change-sponsor" element={<ChangeSponsor />} />
//               <Route path="wallet-history" element={<WalletUpdateHistory />} />
//               <Route path="security" element={<AdminSecurity />} />
//               <Route path="withdrawals/request" element={<RequestWithdrawalPage />} />
//               <Route path="withdrawals/all" element={<AllWithdrawalsPage />} />
//               <Route path="direct-income" element={<DirectIncomePage />} />
//               <Route path="notifications" element={<AdminNotifications />} />
//               <Route path="level-income" element={<LevelIncomePage />} />
//               <Route path="wallet-summary" element={<WalletSummaryPage />} />
//               <Route path="fast-track-report" element={<FastTrackReport />} />
//               <Route path="fast-track-progress" element={<FastTrackProgress />} />
//               <Route
//   path="year-ending-fast-track"
//   element={<YearEndingFastTrackProgress />}
// />
//               <Route path="user-fund-overview" element={<UserFundOverview />} />
//               <Route path="credit-to-wallet" element={<CreditToWalletPage />} />
//               <Route path="blocked-users" element={<BlockedUsers />} />
//               <Route path="transactions" element={<AdminTransactions />} />
//               <Route path="user-level-report" element={<UserLevelReport />} />
//               <Route path="wallet-direct-stats" element={<WalletDirectStats />} />
//                <Route path="user-directs" element={<UserDirectsReport />} />
//               <Route path="user-lifetime-tx" element={<UserLifetimeTxReport />} />
//               <Route path="leader-auto-withdraw" element={<LeaderAutoWithdraw />} />
//               <Route path="reward-progress" element={<MonthlyRewardReport />} />
//               <Route path="settings" element={<AdminSettingsPage />} />
//               <Route path="transactions/reverse" element={<ReverseTransaction />} />
//               <Route path="login-stats" element={<AdminLoginStats />} />
//               <Route path="add-user" element={<AddUser />} />
//               <Route path="manual-deposit" element={<ManualDeposit />} />
//               <Route path="promo-video" element={<AdminPromoVideo />} />
//               <Route path="device-manager" element={<DeviceManager />} />
//               <Route path="manage-users" element={<AdminManageUsers />} />
//               <Route
//   path="leader-package"
//   element={<AdminLeaderPackage />}
// />
//               <Route path="support" element={<AdminSupport />} />
//             </Route>
//             <Route path="*" element={<Navigate to="/community-access" />} />
//           </Routes>
//         ) : (
//           /* ================= USER / PUBLIC ================= */
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/register" element={<Register />} />
//             <Route path="/maintenance" element={<MaintenancePage />} />
//             <Route path="/forgot-password" element={<ForgotPassword />} />
//             <Route path="/reset-password/:token" element={<ResetPassword />} />

// <Route
//   path="/reset-transaction-password/:token"
//   element={<ResetPassword />}
// />

//             <Route path="/dashboard" element={<RequireUserAuth><UserLayout><Dashboard /></UserLayout></RequireUserAuth>} />
//             <Route path="/dashboard/:userId" element={<RequireUserAuth><UserLayout><Dashboard /></UserLayout></RequireUserAuth>} />
//            <Route 
//     path="/profile" 
//     element={<RequireUserAuth><UserLayout><UserProfile /></UserLayout></RequireUserAuth>} 
// />

// {/* <Route 
//     path="/edit-profile" 
//     element={<RequireUserAuth><UserLayout><EditProfile /></UserLayout></RequireUserAuth>} 
// /> */}
// <Route 
//     path="/faq" 
//     element={<RequireUserAuth><UserLayout><FAQPage /></UserLayout></RequireUserAuth>} 
//   />
//  <Route path="/withdrawals" element={<RequireUserAuth><UserLayout><UserWithdrawalHistory /></UserLayout></RequireUserAuth>} />
//             <Route
//   path="/all-withdrawals"
//   element={
//     <RequireUserAuth>
//       <UserLayout>
//         <AllWithdrawals />
//       </UserLayout>
//     </RequireUserAuth>
//   }
// />
//             <Route path="/notifications" element={<RequireUserAuth><UserLayout><Notifications/></UserLayout></RequireUserAuth>} />
//             <Route path="/wallet-history" element={<RequireUserAuth><UserLayout><WalletHistory /></UserLayout></RequireUserAuth>} />
//             <Route path="/direct-team" element={<RequireUserAuth><UserLayout><DirectTeamPage /></UserLayout></RequireUserAuth>} />
//             <Route path="/all-team" element={<RequireUserAuth><UserLayout><AllTeamPage /></UserLayout></RequireUserAuth>} />
//             <Route 
//     path="/global-community" 
//     element={
//         <RequireUserAuth>
//             <UserLayout>
//                 <GlobalTeam />
//             </UserLayout>
//         </RequireUserAuth>
//     } 
// />
 
// <Route path="/community-income" element={<RequireUserAuth><UserLayout><CommunityEarning /></UserLayout></RequireUserAuth>} />
//              <Route path="/direct-income" element={<RequireUserAuth><UserLayout><DirectIncome /></UserLayout></RequireUserAuth>} />
// <Route path="/level-income" element={<RequireUserAuth><UserLayout><LevelIncome /></UserLayout></RequireUserAuth>} />
//  <Route path="/fast-track-income" element={<RequireUserAuth><UserLayout><FastTrackIncome /></UserLayout></RequireUserAuth>} />            <Route path="/daily-roi" element={<RequireUserAuth><UserLayout><DailyROIIncome /></UserLayout></RequireUserAuth>} />
//              <Route path="/my-transfers" element={<RequireUserAuth><UserLayout><MyTransfers /></UserLayout></RequireUserAuth>} />
//             <Route path="/deposit-history" element={<RequireUserAuth><UserLayout><DepositHistory /></UserLayout></RequireUserAuth>} />
//             <Route path="/topup-details" element={<RequireUserAuth><UserLayout><TopupDetails /></UserLayout></RequireUserAuth>} />
//             <Route path="/support" element={<RequireUserAuth><UserLayout><Support /></UserLayout></RequireUserAuth>} />
//             <Route path="/transaction-details" element={<RequireUserAuth><UserLayout><TransactionDetails /></UserLayout></RequireUserAuth>} />
//             <Route path="/downline-business" element={<RequireUserAuth><UserLayout><DownlineBusiness /></UserLayout></RequireUserAuth>} />
//             <Route path="/credit-to-wallet" element={<RequireUserAuth><UserLayout><CreditToWallet /></UserLayout></RequireUserAuth>} />
//             <Route path="*" element={<Navigate to="/" />} />
//           </Routes>
//         )}
//       </div>
//     </div>
//   );
// }

// function AppWithAuthReady() {
//   const { ready } = useAuth();
  
//   // Shared branded loader while the auth context restores the session
//   if (!ready) return <PremiumLoader label="Verifying your secure session" />;
//   return <AppContent />;
// }

// export default function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <AppWithAuthReady />
        
//         {/* 👇 TOAST THEME UPDATED TO LIGHT 👇 */}
//         <ToastContainer
//           theme="dark"
//           position="top-right"
//           autoClose={3200}
//           newestOnTop
//           closeOnClick
//           pauseOnFocusLoss
//           draggable
//           pauseOnHover
//           toastStyle={{ background: '#2A211B', color: '#F2E9DF', border: '1px solid rgba(194,169,143,0.22)', borderRadius: '14px', boxShadow: '0 14px 40px rgba(0,0,0,0.28)' }}
//           progressStyle={{ background: '#C2A98F' }}
//         />
        
//       </Router>
//     </AuthProvider>
//   );
// }
 

 
 


// import React, { useEffect, useState } from 'react';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
//   useLocation,
// } from 'react-router-dom';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import api from './api/axios.js'; 
// import { AuthProvider, useAuth } from './context/AuthContext.jsx';
// import RequireUserAuth from './components/RequireUserAuth.jsx';
// import RequireAdminAuth from './components/RequireAdminAuth.jsx';

// // 🔹 Public Pages
// import Home from './pages/auth/Home.jsx';
// import Login from './pages/auth/Login.jsx';
// import About from "./pages/auth/About";

// import Register from './pages/auth/Register.jsx';
// import MaintenancePage from './pages/error/MaintenancePage.jsx';
// import ForgotPassword from './pages/auth/ForgotPassword.jsx';
// import ResetPassword from './pages/auth/ResetPassword.jsx'; 

// // 🔹 User Pages
// import Dashboard from './pages/user/Dashboard.jsx';
// import UserProfile from './pages/user/UserProfile.jsx';
// import FAQPage from './pages/user/FAQPage.jsx';
// // import EditProfile from './pages/user/EditProfile';
// import UserWithdrawalHistory from './pages/user/UserWithdrawalHistory.jsx';
// import WalletHistory from './pages/user/WalletHistory.jsx';
// import AllTeamPage from './pages/user/AllTeamPage.jsx';
// import DirectTeamPage from './pages/user/DirectTeamPage.jsx';
// import DirectIncome from './pages/user/DirectIncome.jsx';
//  import LevelIncome from './pages/user/LevelIncome.jsx';
// import FastTrackIncome from './pages/user/FastTrackIncome.jsx';
//  import DailyROIIncome from './components/dashboard/DailyROI.jsx';
// import MyTransfers from './pages/user/MyTransfers.jsx';
// import DepositHistory from "./pages/user/DepositHistory.jsx";
// import TopupDetails from "./pages/user/TopupDetails.jsx";
// import CommunityEarning from './pages/user/CommunityEarning';
// import Support from "./pages/user/Support.jsx";
// import TransactionDetails from './pages/user/TransactionDetails.jsx';
// import DownlineBusiness from './pages/user/DownlineBusiness.jsx';
// import CreditToWallet from './pages/user/CreditToWallet.jsx';
// import Notifications from "./pages/user/Notifications.jsx";
 
// import AllWithdrawals from './pages/user/AllWithdrawals.jsx';
// import UserLayout from "./components/layout/UserLayout.jsx";
 
//  import GlobalTeam from './pages/user/GlobalTeam';
// // 🔹 Admin Pages
// import AdminLogin from './pages/admin/AdminLogin.jsx';
// import AdminLayout from './pages/admin/AdminLayout.jsx';
// import AdminDashboard from './pages/admin/Admin.jsx';
// import UserListTable from './pages/admin/UserListTable.jsx';
// import DepositTable from './pages/admin/DepositTable.jsx';
// import AdminTransactions from './pages/admin/AdminTransactions.jsx';
// import TotalTopUpPage from './pages/admin/TotalTopUpPage.jsx';
// import AdminSettingsPage from './pages/admin/AdminSettingsPage.jsx';
// import RequestWithdrawalPage from './pages/admin/RequestWithdrawalPage.jsx';
// import AllWithdrawalsPage from './pages/admin/AllWithdrawalsPage.jsx';
// import DirectIncomePage from './pages/admin/DirectIncomePage.jsx';
// import LevelIncomePage from './pages/admin/LevelIncomePage.jsx';
// import WalletSummaryPage from './pages/admin/WalletSummaryPage.jsx';
// import FastTrackReport from './pages/admin/FastTrackReport.jsx';
// import UserFundOverview from './pages/admin/UserFundOverview.jsx';
// import CreditToWalletPage from './pages/admin/CreditToWallet.jsx';
// import BlockedUsers from "./pages/admin/BlockedUsers.jsx";
// import ReverseTransaction from './pages/admin/ReverseTransaction.jsx';
// import AddUser from './pages/admin/AddUser.jsx';
// import AdminNotifications from './pages/admin/AdminCreateNotification.jsx';
// import AdminSupport from "./pages/admin/AdminSupport.jsx";
// import ManualDeposit from './pages/admin/ManualDeposit.jsx';
// import AdminPromoVideo from './pages/admin/AdminPromoVideo.jsx';
// import AdminLoginStats from './pages/admin/AdminLoginStats.jsx'; 
// import AdminSecurity from './pages/admin/AdminSecurity.jsx'; 
// import DeviceManager from './pages/admin/DeviceManager.jsx';
// import BoosterOfferPage from './pages/admin/BoosterOfferPage.jsx';
// import AdminManageUsers from './pages/admin/AdminManageUsers.jsx';
// import AdminLeaderPackage from './pages/admin/AdminLeaderPackage.jsx';
// import MonthlyRewardReport from './pages/admin/MonthlyRewardReport.jsx';
// import WalletDirectStats from './pages/admin/WalletDirectStats'; 
//   import UserDirectsReport from './pages/admin/UserDirectsReport';
// import UserLifetimeTxReport from './pages/admin/UserLifetimeTxReport';
// import LeaderAutoWithdraw from './pages/admin/LeaderAutoWithdraw';
// import DepositAddressMonitor from './pages/admin/DepositAddressMonitor';
// import IndiaBoostControl from './pages/admin/IndiaBoostControl';
// import FastTrackProgress from './pages/admin/FastTrackProgress.jsx';
// import UserLevelReport from './pages/admin/UserLevelReport';
// import ChangeSponsor from './pages/admin/ChangeSponsor';
// import WalletUpdateHistory from './pages/admin/WalletUpdateHistory'; // Path apne hisaab se adjust kar lena
// import YearEndingFastTrackProgress from './pages/admin/YearEndingFastTrackProgress.jsx';
// // 📜 Scroll Restoration
// // const ScrollToTop = () => {
// //   const { pathname } = useLocation();
// //   useEffect(() => window.scrollTo(0, 0), [pathname]);
// //   return null;
// // };

// // 📜 Scroll Restoration
// const ScrollToTop = () => {
//   const { pathname } = useLocation();
//   useEffect(() => {
//       window.scrollTo(0, 0); // ✅ Curly braces ke andar daal diya
//   }, [pathname]);
//   return null;
// };

// function AppContent() {
//   const location = useLocation();
//   const path = location.pathname;
//   const [maintenance, setMaintenance] = useState(false);
//   const [checked, setChecked] = useState(false);
//   const [whitelist, setWhitelist] = useState([]);

//   const isAdmin = !!localStorage.getItem('adminToken');
//   const hostname = window.location.hostname;
//   const isGoodSubdomain = hostname.startsWith('good.');

//   useEffect(() => {
//     // 🔥 MAINTENANCE BYPASS: Network Errors se bachne ke liye 🔥
//     setMaintenance(false);
//     setWhitelist([]);
//     setChecked(true);
//   }, []);

//   const currentUserId = JSON.parse(localStorage.getItem('user'))?.userId;
//   const isAllowed = !maintenance || whitelist.includes(currentUserId) || isAdmin;

//   // Premium HelpingPools initial loader
//   if (!checked) return (
//     <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f5faf7] px-5 text-slate-800">
//       <div className="pointer-events-none absolute inset-0">
//         <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl" />
//         <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-green-200/50 blur-3xl" />
//         <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: "linear-gradient(#14532d 1px, transparent 1px), linear-gradient(90deg, #14532d 1px, transparent 1px)", backgroundSize: "34px 34px" }} />
//       </div>
//       <div className="relative z-10 w-full max-w-sm rounded-3xl border border-white/80 bg-white/85 p-8 text-center shadow-[0_24px_80px_rgba(15,80,45,0.12)] backdrop-blur-xl sm:p-10">
//         <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center">
//           <div className="absolute inset-0 rounded-[26px] border-2 border-emerald-100" />
//           <div className="absolute inset-0 animate-spin rounded-[26px] border-2 border-transparent border-t-emerald-500 border-r-green-400" />
//           <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 text-2xl font-black text-white shadow-lg shadow-emerald-600/25">H</div>
//         </div>
//         <p className="text-xs font-bold uppercase tracking-[0.28em] text-emerald-700">Welcome to</p>
//         <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">HelpingPools</h1>
//         <p className="mt-2 text-sm text-slate-500">Smart Digital Ecosystem</p>
//         <div className="mt-8">
//           <div className="mb-3 flex items-center justify-between text-xs font-semibold">
//             <span className="text-slate-700">Preparing your experience</span>
//             <span className="text-emerald-700">Please wait</span>
//           </div>
//           <div className="h-1.5 overflow-hidden rounded-full bg-emerald-50">
//             <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-emerald-400 via-green-500 to-emerald-600" />
//           </div>
//         </div>
//         <div className="mt-7 flex items-center justify-center gap-2 text-xs text-slate-400">
//           <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
//           Secure connection initialization
//         </div>
//       </div>
//       <p className="absolute bottom-5 text-[11px] tracking-wide text-slate-400">© {new Date().getFullYear()} HelpingPools. All rights reserved.</p>
//     </div>
//   );

//   if (!isAllowed) return <MaintenancePage />;

//   return (
//     // 🔥 Main Wrapper Updated to Light/Green Theme
//     <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-green-500/30 selection:text-green-900 relative">
      
//       {/* 🔥 GLOBAL BACKGROUND EFFECTS (Light Theme Grid & Glow) */}
//       <div className="fixed inset-0 pointer-events-none z-0" style={{
//           backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 0, 0.04) 1px, transparent 1px)',
//           backgroundSize: '50px 50px'
//       }}></div>
//       <div className="fixed inset-0 pointer-events-none z-0">
//         <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-green-400/10 blur-[120px] rounded-full"></div>
//         <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-emerald-600/10 blur-[120px] rounded-full"></div>
//       </div>

//       <div className="min-h-screen relative z-10">
//         <ScrollToTop />
        
//         {isGoodSubdomain ? (
//           /* ================= ADMIN ================= */
//           <Routes>
//             <Route path="/" element={<Navigate to="/community-access" />} />
//             <Route path="/community-access" element={<AdminLogin />} />
//             <Route path="/super-panal" element={<RequireAdminAuth><AdminLayout /></RequireAdminAuth>}>
//               <Route index element={<AdminDashboard />} />
//               <Route path="users" element={<UserListTable />} />
//               <Route path="topups" element={<TotalTopUpPage />} />
//               <Route path="deposits" element={<DepositTable />} />
//               <Route path="address-monitor" element={<DepositAddressMonitor />} />
//               <Route path="india-boost" element={<IndiaBoostControl />} />
//               <Route path="booster-offer" element={<BoosterOfferPage />} />
//               <Route path="change-sponsor" element={<ChangeSponsor />} />
//               <Route path="wallet-history" element={<WalletUpdateHistory />} />
//               <Route path="security" element={<AdminSecurity />} />
//               <Route path="withdrawals/request" element={<RequestWithdrawalPage />} />
//               <Route path="withdrawals/all" element={<AllWithdrawalsPage />} />
//               <Route path="direct-income" element={<DirectIncomePage />} />
//               <Route path="notifications" element={<AdminNotifications />} />
//               <Route path="level-income" element={<LevelIncomePage />} />
//               <Route path="wallet-summary" element={<WalletSummaryPage />} />
//               <Route path="fast-track-report" element={<FastTrackReport />} />
//               <Route path="fast-track-progress" element={<FastTrackProgress />} />
//               <Route
//   path="year-ending-fast-track"
//   element={<YearEndingFastTrackProgress />}
// />
//               <Route path="user-fund-overview" element={<UserFundOverview />} />
//               <Route path="credit-to-wallet" element={<CreditToWalletPage />} />
//               <Route path="blocked-users" element={<BlockedUsers />} />
//               <Route path="transactions" element={<AdminTransactions />} />
//               <Route path="user-level-report" element={<UserLevelReport />} />
//               <Route path="wallet-direct-stats" element={<WalletDirectStats />} />
//                <Route path="user-directs" element={<UserDirectsReport />} />
//               <Route path="user-lifetime-tx" element={<UserLifetimeTxReport />} />
//               <Route path="leader-auto-withdraw" element={<LeaderAutoWithdraw />} />
//               <Route path="reward-progress" element={<MonthlyRewardReport />} />
//               <Route path="settings" element={<AdminSettingsPage />} />
//               <Route path="transactions/reverse" element={<ReverseTransaction />} />
//               <Route path="login-stats" element={<AdminLoginStats />} />
//               <Route path="add-user" element={<AddUser />} />
//               <Route path="manual-deposit" element={<ManualDeposit />} />
//               <Route path="promo-video" element={<AdminPromoVideo />} />
//               <Route path="device-manager" element={<DeviceManager />} />
//               <Route path="manage-users" element={<AdminManageUsers />} />
//               <Route
//   path="leader-package"
//   element={<AdminLeaderPackage />}
// />
//               <Route path="support" element={<AdminSupport />} />
//             </Route>
//             <Route path="*" element={<Navigate to="/community-access" />} />
//           </Routes>
//         ) : (
//           /* ================= USER / PUBLIC ================= */
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/register" element={<Register />} />
//             <Route path="/maintenance" element={<MaintenancePage />} />
//             <Route path="/forgot-password" element={<ForgotPassword />} />
//             <Route path="/reset-password/:token" element={<ResetPassword />} />

// <Route
//   path="/reset-transaction-password/:token"
//   element={<ResetPassword />}
// />

//             <Route path="/dashboard" element={<RequireUserAuth><UserLayout><Dashboard /></UserLayout></RequireUserAuth>} />
//             <Route path="/dashboard/:userId" element={<RequireUserAuth><UserLayout><Dashboard /></UserLayout></RequireUserAuth>} />
//            <Route 
//     path="/profile" 
//     element={<RequireUserAuth><UserLayout><UserProfile /></UserLayout></RequireUserAuth>} 
// />

// {/* <Route 
//     path="/edit-profile" 
//     element={<RequireUserAuth><UserLayout><EditProfile /></UserLayout></RequireUserAuth>} 
// /> */}
// <Route 
//     path="/faq" 
//     element={<RequireUserAuth><UserLayout><FAQPage /></UserLayout></RequireUserAuth>} 
//   />
//  <Route path="/withdrawals" element={<RequireUserAuth><UserLayout><UserWithdrawalHistory /></UserLayout></RequireUserAuth>} />
//             <Route
//   path="/all-withdrawals"
//   element={
//     <RequireUserAuth>
//       <UserLayout>
//         <AllWithdrawals />
//       </UserLayout>
//     </RequireUserAuth>
//   }
// />
//             <Route path="/notifications" element={<RequireUserAuth><UserLayout><Notifications/></UserLayout></RequireUserAuth>} />
//             <Route path="/wallet-history" element={<RequireUserAuth><UserLayout><WalletHistory /></UserLayout></RequireUserAuth>} />
//             <Route path="/direct-team" element={<RequireUserAuth><UserLayout><DirectTeamPage /></UserLayout></RequireUserAuth>} />
//             <Route path="/all-team" element={<RequireUserAuth><UserLayout><AllTeamPage /></UserLayout></RequireUserAuth>} />
//             <Route 
//     path="/global-community" 
//     element={
//         <RequireUserAuth>
//             <UserLayout>
//                 <GlobalTeam />
//             </UserLayout>
//         </RequireUserAuth>
//     } 
// />
 
// <Route path="/community-income" element={<RequireUserAuth><UserLayout><CommunityEarning /></UserLayout></RequireUserAuth>} />
//              <Route path="/direct-income" element={<RequireUserAuth><UserLayout><DirectIncome /></UserLayout></RequireUserAuth>} />
// <Route path="/level-income" element={<RequireUserAuth><UserLayout><LevelIncome /></UserLayout></RequireUserAuth>} />
//  <Route path="/fast-track-income" element={<RequireUserAuth><UserLayout><FastTrackIncome /></UserLayout></RequireUserAuth>} />            <Route path="/daily-roi" element={<RequireUserAuth><UserLayout><DailyROIIncome /></UserLayout></RequireUserAuth>} />
//              <Route path="/my-transfers" element={<RequireUserAuth><UserLayout><MyTransfers /></UserLayout></RequireUserAuth>} />
//             <Route path="/deposit-history" element={<RequireUserAuth><UserLayout><DepositHistory /></UserLayout></RequireUserAuth>} />
//             <Route path="/topup-details" element={<RequireUserAuth><UserLayout><TopupDetails /></UserLayout></RequireUserAuth>} />
//             <Route path="/support" element={<RequireUserAuth><UserLayout><Support /></UserLayout></RequireUserAuth>} />
//             <Route path="/transaction-details" element={<RequireUserAuth><UserLayout><TransactionDetails /></UserLayout></RequireUserAuth>} />
//             <Route path="/downline-business" element={<RequireUserAuth><UserLayout><DownlineBusiness /></UserLayout></RequireUserAuth>} />
//             <Route path="/credit-to-wallet" element={<RequireUserAuth><UserLayout><CreditToWallet /></UserLayout></RequireUserAuth>} />
//             <Route path="*" element={<Navigate to="/" />} />
//           </Routes>
//         )}
//       </div>
//     </div>
//   );
// }

// function AppWithAuthReady() {
//   const { ready } = useAuth();
  
//   // Premium HelpingPools authentication loader
//   if (!ready) return (
//     <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f5faf7] px-5 text-slate-800">
//       <div className="pointer-events-none absolute inset-0">
//         <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl" />
//         <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-green-200/50 blur-3xl" />
//       </div>
//       <div className="relative z-10 w-full max-w-sm rounded-3xl border border-white/80 bg-white/90 p-8 text-center shadow-[0_24px_80px_rgba(15,80,45,0.12)] backdrop-blur-xl sm:p-10">
//         <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 text-2xl font-black text-white shadow-lg shadow-emerald-600/25">H</div>
//         <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">HelpingPools</h2>
//         <p className="mt-2 text-sm text-slate-500">Verifying your secure session</p>
//         <div className="mt-7 flex items-center justify-center gap-2">
//           <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-600" />
//           <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-600 [animation-delay:150ms]" />
//           <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-600 [animation-delay:300ms]" />
//         </div>
//         <p className="mt-5 text-xs text-slate-400">Please wait while we securely prepare your account.</p>
//       </div>
//     </div>
//   );
//   return <AppContent />;
// }

// export default function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <AppWithAuthReady />
        
//         {/* 👇 TOAST THEME UPDATED TO LIGHT 👇 */}
//         <ToastContainer theme="light" position="top-right" autoClose={3000} />
        
//       </Router>
//     </AuthProvider>
//   );
// }
 

 
 


import React, { useEffect, useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import api from './api/axios.js'; 
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import RequireUserAuth from './components/RequireUserAuth.jsx';
import RequireAdminAuth from './components/RequireAdminAuth.jsx';

// 🔹 Public Pages
import Home from './pages/auth/Home.jsx';
import Login from './pages/auth/Login.jsx';
import About from "./pages/auth/About";

import Register from './pages/auth/Register.jsx';
import MaintenancePage from './pages/error/MaintenancePage.jsx';
import ForgotPassword from './pages/auth/ForgotPassword.jsx';
import ResetPassword from './pages/auth/ResetPassword.jsx'; 

// 🔹 User Pages
import Dashboard from './pages/user/Dashboard.jsx';
import UserProfile from './pages/user/UserProfile.jsx';
import FAQPage from './pages/user/FAQPage.jsx';
// import EditProfile from './pages/user/EditProfile';
import UserWithdrawalHistory from './pages/user/UserWithdrawalHistory.jsx';
import WalletHistory from './pages/user/WalletHistory.jsx';
import AllTeamPage from './pages/user/AllTeamPage.jsx';
import DirectTeamPage from './pages/user/DirectTeamPage.jsx';
import DirectIncome from './pages/user/DirectIncome.jsx';
 import LevelIncome from './pages/user/LevelIncome.jsx';
import FastTrackIncome from './pages/user/FastTrackIncome.jsx';
 import DailyROIIncome from './components/dashboard/DailyROI.jsx';
import MyTransfers from './pages/user/MyTransfers.jsx';
import DepositHistory from "./pages/user/DepositHistory.jsx";
import TopupDetails from "./pages/user/TopupDetails.jsx";
import CommunityEarning from './pages/user/CommunityEarning';
import Support from "./pages/user/Support.jsx";
import TransactionDetails from './pages/user/TransactionDetails.jsx';
import DownlineBusiness from './pages/user/DownlineBusiness.jsx';
import CreditToWallet from './pages/user/CreditToWallet.jsx';
import Notifications from "./pages/user/Notifications.jsx";
 
import AllWithdrawals from './pages/user/AllWithdrawals.jsx';
import UserLayout from "./components/layout/UserLayout.jsx";
 import SystemDepositHistory from "./pages/user/SystemDepositHistory.jsx";
 import GlobalTeam from './pages/user/GlobalTeam';
// 🔹 Admin Pages
import AdminLogin from './pages/admin/AdminLogin.jsx';
import AdminLayout from './pages/admin/AdminLayout.jsx';
import AdminDashboard from './pages/admin/Admin.jsx';
import UserListTable from './pages/admin/UserListTable.jsx';
import DepositTable from './pages/admin/DepositTable.jsx';
import AdminTransactions from './pages/admin/AdminTransactions.jsx';
import TotalTopUpPage from './pages/admin/TotalTopUpPage.jsx';
import AdminSettingsPage from './pages/admin/AdminSettingsPage.jsx';
import RequestWithdrawalPage from './pages/admin/RequestWithdrawalPage.jsx';
import AllWithdrawalsPage from './pages/admin/AllWithdrawalsPage.jsx';
import DirectIncomePage from './pages/admin/DirectIncomePage.jsx';
import LevelIncomePage from './pages/admin/LevelIncomePage.jsx';
import WalletSummaryPage from './pages/admin/WalletSummaryPage.jsx';
import FastTrackReport from './pages/admin/FastTrackReport.jsx';
import UserFundOverview from './pages/admin/UserFundOverview.jsx';
import CreditToWalletPage from './pages/admin/CreditToWallet.jsx';
import BlockedUsers from "./pages/admin/BlockedUsers.jsx";
import ReverseTransaction from './pages/admin/ReverseTransaction.jsx';
import AddUser from './pages/admin/AddUser.jsx';
import AdminNotifications from './pages/admin/AdminCreateNotification.jsx';
import AdminSupport from "./pages/admin/AdminSupport.jsx";
import ManualDeposit from './pages/admin/ManualDeposit.jsx';
import AdminPromoVideo from './pages/admin/AdminPromoVideo.jsx';
import AdminLoginStats from './pages/admin/AdminLoginStats.jsx'; 
import AdminSecurity from './pages/admin/AdminSecurity.jsx'; 
import DeviceManager from './pages/admin/DeviceManager.jsx';
import BoosterOfferPage from './pages/admin/BoosterOfferPage.jsx';
import AdminManageUsers from './pages/admin/AdminManageUsers.jsx';
import AdminLeaderPackage from './pages/admin/AdminLeaderPackage.jsx';
import MonthlyRewardReport from './pages/admin/MonthlyRewardReport.jsx';
import WalletDirectStats from './pages/admin/WalletDirectStats'; 
  import UserDirectsReport from './pages/admin/UserDirectsReport';
import UserLifetimeTxReport from './pages/admin/UserLifetimeTxReport';
import LeaderAutoWithdraw from './pages/admin/LeaderAutoWithdraw';
import DepositAddressMonitor from './pages/admin/DepositAddressMonitor';
import IndiaBoostControl from './pages/admin/IndiaBoostControl';
import FastTrackProgress from './pages/admin/FastTrackProgress.jsx';
import UserLevelReport from './pages/admin/UserLevelReport';
import ChangeSponsor from './pages/admin/ChangeSponsor';
import WalletUpdateHistory from './pages/admin/WalletUpdateHistory'; // Path apne hisaab se adjust kar lena
import YearEndingFastTrackProgress from './pages/admin/YearEndingFastTrackProgress.jsx';
// 📜 Scroll Restoration
// const ScrollToTop = () => {
//   const { pathname } = useLocation();
//   useEffect(() => window.scrollTo(0, 0), [pathname]);
//   return null;
// };

// 📜 Scroll Restoration
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
      window.scrollTo(0, 0); // ✅ Curly braces ke andar daal diya
  }, [pathname]);
  return null;
};

function PremiumLoader({ label = "Preparing your workspace" }) {
  return (
    <div className="onpassive-loader relative flex min-h-screen items-center justify-center overflow-hidden px-5">
      <style>{`
        @keyframes op-orbit { to { transform: rotate(360deg); } }
        @keyframes op-shimmer { 0% { transform: translateX(-130%); } 100% { transform: translateX(230%); } }
        @keyframes op-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
        @keyframes op-pulse { 0%,100% { opacity:.55; transform:scale(.92); } 50% { opacity:1; transform:scale(1); } }
        .op-orbit{animation:op-orbit 3s linear infinite}
        .op-shimmer{animation:op-shimmer 1.8s ease-in-out infinite}
        .op-float{animation:op-float 3s ease-in-out infinite}
        .op-pulse{animation:op-pulse 1.5s ease-in-out infinite}
        @media(prefers-reduced-motion:reduce){.op-orbit,.op-shimmer,.op-float,.op-pulse{animation:none!important}}
      `}</style>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-28 -top-32 h-96 w-96 rounded-full bg-[#D6A51D]/10 blur-[100px]" />
        <div className="absolute -bottom-36 -right-28 h-[28rem] w-[28rem] rounded-full bg-[#1454A6]/15 blur-[110px]" />
        <div className="absolute inset-0 opacity-[0.045]" style={{
          backgroundImage: "linear-gradient(#0D4A9B 1px, transparent 1px), linear-gradient(90deg, #0D4A9B 1px, transparent 1px)",
          backgroundSize: "42px 42px"
        }} />
      </div>
      <div className="relative z-10 w-full max-w-[410px] overflow-hidden rounded-[30px] border border-[#D6A51D]/70 bg-white/95 px-7 py-9 text-center shadow-[0_28px_90px_rgba(8,46,112,0.16)] backdrop-blur-xl sm:px-10">
        <div className="op-float relative mx-auto mb-7 flex h-24 w-24 items-center justify-center">
          <div className="absolute inset-0 rounded-[30px] border border-[#D6A51D]/35" />
          <div className="op-orbit absolute inset-0 rounded-[30px] border-[3px] border-transparent border-t-[#0D4A9B] border-r-[#D6A51D]" />
          <div className="flex h-[68px] w-[68px] items-center justify-center rounded-[22px] border border-[#F4D46A] bg-gradient-to-br from-[#1454A6] via-[#0D4A9B] to-[#082E70] text-[23px] font-black tracking-[-0.08em] text-white shadow-[0_12px_30px_rgba(13,74,155,0.25)]">
            ON<span className="text-[#F4D46A]">G</span>
          </div>
          <span className="op-pulse absolute -right-1 top-2 h-2.5 w-2.5 rounded-full bg-[#D6A51D] shadow-[0_0_15px_#D6A51D]" />
        </div>
        <p className="text-[10px] font-extrabold uppercase tracking-[0.32em] text-[#9A7100]">Welcome to</p>
        <h1 className="mt-2 text-[25px] font-black tracking-[-0.04em] text-[#082E70]">ONPASSIVE <span className="text-[#D6A51D]">GLOBAL</span></h1>
        <p className="mt-2 text-[13px] font-medium text-[#607493]">Your global member experience</p>
        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between gap-3 text-[11px] font-bold">
            <span className="text-[#334D73]">{label}</span>
            <span className="text-[#0D4A9B]">Please wait</span>
          </div>
          <div className="relative h-[5px] overflow-hidden rounded-full bg-[#EAF1FC]">
            <div className="op-shimmer absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#D6A51D] to-[#0D4A9B]" />
          </div>
        </div>
        <div className="mt-7 flex items-center justify-center gap-2 text-[10px] font-bold tracking-[0.12em] text-[#71839D]">
          <span className="op-pulse h-1.5 w-1.5 rounded-full bg-[#16845B]" />
          SECURE SESSION INITIALIZATION
        </div>
      </div>
      <p className="absolute bottom-5 px-4 text-center text-[10px] font-semibold tracking-[0.1em] text-[#71839D]">
        © {new Date().getFullYear()} ONPASSIVE GLOBAL · All rights reserved
      </p>
    </div>
  );
}
function AppContent() {
  const location = useLocation();
  const path = location.pathname;
  const [maintenance, setMaintenance] = useState(false);
  const [checked, setChecked] = useState(false);
  const [whitelist, setWhitelist] = useState([]);

  const isAdmin = !!localStorage.getItem('adminToken');
  const hostname = window.location.hostname;
  const isGoodSubdomain = hostname.startsWith('good.');

  useEffect(() => {
    // 🔥 MAINTENANCE BYPASS: Network Errors se bachne ke liye 🔥
    setMaintenance(false);
    setWhitelist([]);
    setChecked(true);
  }, []);

  const currentUserId = JSON.parse(localStorage.getItem('user'))?.userId;
  const isAllowed = !maintenance || whitelist.includes(currentUserId) || isAdmin;

  // Premium Espresso bootstrap loader
  if (!checked) return <PremiumLoader label="Preparing your workspace" />;

  if (!isAllowed) return <MaintenancePage />;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F4F8FF] font-sans text-[#102A56] selection:bg-[#D6A51D]/25 selection:text-[#082E70]">
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div className="absolute inset-0 opacity-[0.035]" style={{
          backgroundImage: 'linear-gradient(#0D4A9B 1px, transparent 1px), linear-gradient(90deg, #0D4A9B 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }} />
        <div className="absolute -right-32 -top-40 h-[26rem] w-[26rem] rounded-full bg-[#D6A51D]/10 blur-[110px]" />
        <div className="absolute -bottom-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#1454A6]/[0.08] blur-[120px]" />
      </div>

      <div className="min-h-screen relative z-10">
        <ScrollToTop />
        
        {isGoodSubdomain ? (
          /* ================= ADMIN ================= */
          <Routes>
            <Route path="/" element={<Navigate to="/community-access" />} />
            <Route path="/community-access" element={<AdminLogin />} />
            <Route path="/super-panal" element={<RequireAdminAuth><AdminLayout /></RequireAdminAuth>}>
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<UserListTable />} />
              <Route path="topups" element={<TotalTopUpPage />} />
              <Route path="deposits" element={<DepositTable />} />
              <Route path="address-monitor" element={<DepositAddressMonitor />} />
              <Route path="india-boost" element={<IndiaBoostControl />} />
              <Route path="booster-offer" element={<BoosterOfferPage />} />
              <Route path="change-sponsor" element={<ChangeSponsor />} />
              <Route path="wallet-history" element={<WalletUpdateHistory />} />
              <Route path="security" element={<AdminSecurity />} />
              <Route path="withdrawals/request" element={<RequestWithdrawalPage />} />
              <Route path="withdrawals/all" element={<AllWithdrawalsPage />} />
              <Route path="direct-income" element={<DirectIncomePage />} />
              <Route path="notifications" element={<AdminNotifications />} />
              <Route path="level-income" element={<LevelIncomePage />} />
              <Route path="wallet-summary" element={<WalletSummaryPage />} />
              <Route path="fast-track-report" element={<FastTrackReport />} />
              <Route path="fast-track-progress" element={<FastTrackProgress />} />
              <Route
  path="year-ending-fast-track"
  element={<YearEndingFastTrackProgress />}
/>
              <Route path="user-fund-overview" element={<UserFundOverview />} />
              <Route path="credit-to-wallet" element={<CreditToWalletPage />} />
              <Route path="blocked-users" element={<BlockedUsers />} />
              <Route path="transactions" element={<AdminTransactions />} />
              <Route path="user-level-report" element={<UserLevelReport />} />
              <Route path="wallet-direct-stats" element={<WalletDirectStats />} />
               <Route path="user-directs" element={<UserDirectsReport />} />
              <Route path="user-lifetime-tx" element={<UserLifetimeTxReport />} />
              <Route path="leader-auto-withdraw" element={<LeaderAutoWithdraw />} />
              <Route path="reward-progress" element={<MonthlyRewardReport />} />
              <Route path="settings" element={<AdminSettingsPage />} />
              <Route path="transactions/reverse" element={<ReverseTransaction />} />
              <Route path="login-stats" element={<AdminLoginStats />} />
              <Route path="add-user" element={<AddUser />} />
              <Route path="manual-deposit" element={<ManualDeposit />} />
              <Route path="promo-video" element={<AdminPromoVideo />} />
              <Route path="device-manager" element={<DeviceManager />} />
              <Route path="manage-users" element={<AdminManageUsers />} />
              <Route
  path="leader-package"
  element={<AdminLeaderPackage />}
/>
              <Route path="support" element={<AdminSupport />} />
            </Route>
            <Route path="*" element={<Navigate to="/community-access" />} />
          </Routes>
        ) : (
          /* ================= USER / PUBLIC ================= */
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/about" element={<About />} />
            <Route path="/register" element={<Register />} />
            <Route path="/maintenance" element={<MaintenancePage />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />

<Route
  path="/reset-transaction-password/:token"
  element={<ResetPassword />}
/>

            <Route path="/dashboard" element={<RequireUserAuth><UserLayout><Dashboard /></UserLayout></RequireUserAuth>} />
            <Route path="/dashboard/:userId" element={<RequireUserAuth><UserLayout><Dashboard /></UserLayout></RequireUserAuth>} />
           <Route 
    path="/profile" 
    element={<RequireUserAuth><UserLayout><UserProfile /></UserLayout></RequireUserAuth>} 
/>

{/* <Route 
    path="/edit-profile" 
    element={<RequireUserAuth><UserLayout><EditProfile /></UserLayout></RequireUserAuth>} 
/> */}
<Route 
    path="/faq" 
    element={<RequireUserAuth><UserLayout><FAQPage /></UserLayout></RequireUserAuth>} 
  />
 <Route path="/withdrawals" element={<RequireUserAuth><UserLayout><UserWithdrawalHistory /></UserLayout></RequireUserAuth>} />
            <Route
  path="/all-withdrawals"
  element={
    <RequireUserAuth>
      <UserLayout>
        <AllWithdrawals />
      </UserLayout>
    </RequireUserAuth>
  }
/>
            <Route path="/notifications" element={<RequireUserAuth><UserLayout><Notifications/></UserLayout></RequireUserAuth>} />
            <Route path="/wallet-history" element={<RequireUserAuth><UserLayout><WalletHistory /></UserLayout></RequireUserAuth>} />
            <Route path="/direct-team" element={<RequireUserAuth><UserLayout><DirectTeamPage /></UserLayout></RequireUserAuth>} />
            <Route path="/all-team" element={<RequireUserAuth><UserLayout><AllTeamPage /></UserLayout></RequireUserAuth>} />
            <Route 
    path="/global-community" 
    element={
        <RequireUserAuth>
            <UserLayout>
                <GlobalTeam />
            </UserLayout>
        </RequireUserAuth>
    } 
/>
<Route
  path="/system-deposit-history"
  element={
    <RequireUserAuth>
      <UserLayout>
        <SystemDepositHistory />
      </UserLayout>
    </RequireUserAuth>
  }
/>
 
<Route path="/community-income" element={<RequireUserAuth><UserLayout><CommunityEarning /></UserLayout></RequireUserAuth>} />
             <Route path="/direct-income" element={<RequireUserAuth><UserLayout><DirectIncome /></UserLayout></RequireUserAuth>} />
<Route path="/level-income" element={<RequireUserAuth><UserLayout><LevelIncome /></UserLayout></RequireUserAuth>} />
 <Route path="/fast-track-income" element={<RequireUserAuth><UserLayout><FastTrackIncome /></UserLayout></RequireUserAuth>} />            <Route path="/daily-roi" element={<RequireUserAuth><UserLayout><DailyROIIncome /></UserLayout></RequireUserAuth>} />
             <Route path="/my-transfers" element={<RequireUserAuth><UserLayout><MyTransfers /></UserLayout></RequireUserAuth>} />
            <Route path="/deposit-history" element={<RequireUserAuth><UserLayout><DepositHistory /></UserLayout></RequireUserAuth>} />
            <Route path="/topup-details" element={<RequireUserAuth><UserLayout><TopupDetails /></UserLayout></RequireUserAuth>} />
            <Route path="/support" element={<RequireUserAuth><UserLayout><Support /></UserLayout></RequireUserAuth>} />
            <Route path="/transaction-details" element={<RequireUserAuth><UserLayout><TransactionDetails /></UserLayout></RequireUserAuth>} />
            <Route path="/downline-business" element={<RequireUserAuth><UserLayout><DownlineBusiness /></UserLayout></RequireUserAuth>} />
            <Route path="/credit-to-wallet" element={<RequireUserAuth><UserLayout><CreditToWallet /></UserLayout></RequireUserAuth>} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        )}
      </div>
    </div>
  );
}

function AppWithAuthReady() {
  const { ready } = useAuth();
  
  // Shared branded loader while the auth context restores the session
  if (!ready) return <PremiumLoader label="Verifying your secure session" />;
  return <AppContent />;
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppWithAuthReady />
        
        {/* 👇 TOAST THEME UPDATED TO LIGHT 👇 */}
        <ToastContainer
          theme="light"
          position="top-right"
          autoClose={3200}
          newestOnTop
          closeOnClick
          pauseOnFocusLoss
          draggable
          pauseOnHover
          toastStyle={{ background: '#FFFFFF', color: '#102A56', border: '1px solid rgba(214,165,29,0.55)', borderRadius: '14px', boxShadow: '0 14px 40px rgba(8,46,112,0.14)' }}
          progressStyle={{ background: 'linear-gradient(90deg,#0D4A9B,#D6A51D)' }}
        />
        
      </Router>
    </AuthProvider>
  );
}
 