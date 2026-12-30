 


// // import React, { useState, useEffect } from "react";
// // import api from "../../api/axios";
// // import SuccessModal from "./SuccessModal";
// // import MessageModal from "./MessageModal";
// // import { useAuth } from "../../context/AuthContext";
// // import {
// //   CheckCircle,
// //   ShieldCheck,
// //   Zap,
// //   X,
// //   Wallet,
// //   Lock,
// //   User,
// //   Package,
// //   Sparkles,
// //   ArrowRight,
// //   LoaderCircle,
// //   AlertCircle,
// // } from "lucide-react";

// // // Must match backend PACKAGE_STEPS in /topup and /leader-topup routes.
// // const PACKAGES = [
// //   { amount: 15, name: "Silver", levels: "Up to 7 Levels" },
// //   { amount: 35, name: "Gold", levels: "Up to 12 Levels" },
// //   { amount: 75, name: "Ruby", levels: "Up to 17 Levels" },
// //   { amount: 200, name: "Diamond", levels: "Up to 25 Levels" },
// // ];

// // const PACKAGE_AMOUNTS = PACKAGES.map((pkg) => pkg.amount);

// // const TopUpModal = ({ onClose, onTopUpSuccess }) => {
// //   const { user: loggedInUser, token, login } = useAuth();

// //   const [userId, setUserId] = useState("");
// //   const [userInfo, setUserInfo] = useState(null);
// //   const [walletBalance, setWalletBalance] = useState(null);
// //   const [transactionPassword, setTransactionPassword] = useState("");
// //   const [selectedAmount, setSelectedAmount] = useState(15);
// //   const [loading, setLoading] = useState(false);

// //   const isPromoUser = loggedInUser?.role === "promo";
// //   const isLeaderUser = loggedInUser?.role === "leader";

// //   const [successModalOpen, setSuccessModalOpen] = useState(false);
// //   const [successData, setSuccessData] = useState({
// //     userId: "",
// //     name: "",
// //     amount: 0,
// //   });

// //   const [messageModal, setMessageModal] = useState({
// //     open: false,
// //     title: "",
// //     message: "",
// //     type: "info",
// //   });

// //   const showMessage = (title, message, type = "info") => {
// //     setMessageModal({ open: true, title, message, type });
// //   };

// //   // Fetch wallet balance
// //   useEffect(() => {
// //     let mounted = true;

// //     const fetchBalance = async () => {
// //       if (!loggedInUser?.userId || !token) return;

// //       try {
// //         const res = await api.get(`/user/${loggedInUser.userId}`, {
// //           headers: { Authorization: `Bearer ${token}` },
// //         });

// //         if (mounted) {
// //           setWalletBalance(res.data.user.walletBalance || 0);
// //         }
// //       } catch (err) {
// //         console.error(err);
// //         if (mounted) setWalletBalance(0);
// //       }
// //     };

// //     fetchBalance();

// //     return () => {
// //       mounted = false;
// //     };
// //   }, [loggedInUser?.userId, token]);

// //   // Match the backend's strict package upgrade sequence:
// //   // $15 -> $35 -> $75 -> $200. Retopup is not supported by these routes.
// //   const purchasedAmounts = [
// //     ...(Array.isArray(userInfo?.packages)
// //       ? userInfo.packages.map((pkg) => Number(pkg.amount || 0))
// //       : []),
// //     Number(userInfo?.topUpAmount || 0),
// //   ].filter((amount) => PACKAGE_AMOUNTS.includes(amount));

// //   const highestPackage = purchasedAmounts.length
// //     ? Math.max(...purchasedAmounts)
// //     : 0;

// //   const currentPackageIndex = PACKAGE_AMOUNTS.indexOf(highestPackage);
// //   const nextPackageAmount =
// //     highestPackage === 0
// //       ? PACKAGE_AMOUNTS[0]
// //       : PACKAGE_AMOUNTS[currentPackageIndex + 1] || null;

// //   const isPackageCompleted = !nextPackageAmount;
// //   const isCorrectPackage =
// //     Number(selectedAmount) === Number(nextPackageAmount);
// //   const selectedPackage = PACKAGES.find(
// //     (pkg) => pkg.amount === Number(selectedAmount)
// //   );



// //   // Fetch target user
// //   const fetchUser = async (idToFetch, showManualError = false) => {
// //     if (isPromoUser) return;

// //     const targetId = String(idToFetch || "").trim();

// //     if (!targetId) {
// //       setUserInfo(null);

// //       if (showManualError) {
// //         showMessage(
// //           "Missing User ID",
// //           "Please enter a valid  ID.",
// //           "warning"
// //         );
// //       }
// //       return;
// //     }

// //     try {
// //       const res = await api.get(`/user/${targetId}`, {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });

// //       if (res.data?.user) {
// //         setUserInfo(res.data.user);
// //       } else {
// //         setUserInfo(null);

// //         if (showManualError) {
// //           showMessage(
// //             "User Not Found",
// //             "User details could not be found.",
// //             "error"
// //           );
// //         }
// //       }
// //     } catch (err) {
// //       setUserInfo(null);

// //       if (showManualError) {
// //         showMessage(
// //           "User Not Found",
// //           err.response?.data?.message || "Please check the  ID.",
// //           "error"
// //         );
// //       }
// //     }
// //   };

// //   // Debounced user lookup
// //   useEffect(() => {
// //     if (isPromoUser) return;

// //     const delay = setTimeout(() => {
// //       if (userId.trim()) {
// //         fetchUser(userId, false);
// //       } else {
// //         setUserInfo(null);
// //       }
// //     }, 500);

// //     return () => clearTimeout(delay);
// //   }, [userId, token, isPromoUser]);

// //   // Activate selected package
// //   const handleTopUp = async () => {
// //     if (loading) return;

// //     if (!transactionPassword.trim()) {
// //       return showMessage(
// //         "Password Required",
// //         "Please enter your transaction password.",
// //         "warning"
// //       );
// //     }

// //     if (!isPromoUser) {
// //       if (!userInfo) {
// //         return showMessage(
// //           "User Required",
// //           "Please enter and verify a valid User ID first.",
// //           "error"
// //         );
// //       }

// //       if (Number(walletBalance) < selectedAmount) {
// //         return showMessage(
// //           "Insufficient Balance",
// //           `You need $${selectedAmount}. Available balance: $${Number(
// //             walletBalance || 0
// //           ).toFixed(2)}.`,
// //           "error"
// //         );
// //       }

// //       if (isPackageCompleted) {
// //         return showMessage(
// //           "Packages Completed",
// //           "This user has already completed all available packages.",
// //           "warning"
// //         );
// //       }

// //       if (!isCorrectPackage) {
// //         const nextPackage = PACKAGES.find(
// //           (pkg) => pkg.amount === nextPackageAmount
// //         );
// //         return showMessage(
// //           "Next Package Required",
// //           `Please select the $${nextPackageAmount} ${nextPackage?.name || "next"} package.`,
// //           "warning"
// //         );
// //       }
// //     }

// //     setLoading(true);

// //     try {
// //       if (isPromoUser) {
// //         const res = await api.post(
// //           `/user/promo-dummy-topup`,
// //           {
// //             amount: selectedAmount,
// //             transactionPassword,
// //           },
// //           {
// //             headers: { Authorization: `Bearer ${token}` },
// //           }
// //         );

// //         setSuccessData({
// //           userId: res.data.generatedId,
// //           name: res.data.name,
// //           amount: selectedAmount,
// //         });

// //         setSuccessModalOpen(true);

// //         if (onTopUpSuccess) onTopUpSuccess();

// //         setTransactionPassword("");
// //       } else {
// //         const endpoint = isLeaderUser
// //           ? `/user/leader-topup/${Number(userId)}`
// //           : `/user/topup/${Number(userId)}`;

// //         await api.put(
// //   endpoint,
// //   {
// //     amount: selectedAmount,
// //     transactionPassword,
// //   },
// //   {
// //     headers: { Authorization: `Bearer ${token}` },
// //   }
// // );

// //         setSuccessData({
// //           userId: userInfo.userId,
// //           name: userInfo.name,
// //           amount: selectedAmount,
// //         });

// //         setSuccessModalOpen(true);

// //         const refreshedRes = await api.get(`/user/${userId}`, {
// //           headers: { Authorization: `Bearer ${token}` },
// //         });

// //         const refreshedUser = refreshedRes.data.user;

// //         if (Number(userId) === Number(loggedInUser.userId)) {
// //           login(refreshedUser, token);
// //           setWalletBalance(refreshedUser.walletBalance);
// //         } else {
// //           setUserInfo(refreshedUser);
// //         }

// //         if (onTopUpSuccess) onTopUpSuccess();

// //         setTransactionPassword("");
// //       }
// //     } catch (err) {
// //       const msg =
// //         err.response?.data?.message || "Top-up failed. Please try again.";

// //       showMessage("Transaction Failed", msg, "error");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const balanceText =
// //     walletBalance !== null
// //       ? `$${(Math.floor(Number(walletBalance) * 100) / 100).toFixed(2)}`
// //       : "...";

// //   const closeSuccess = () => {
// //     setSuccessModalOpen(false);
// //     onClose();
// //   };

// //   return (
// //     <>
// //       {!successModalOpen && (
// //         <div className="hp-topup-overlay">
// //           <style>{`
// //             .hp-topup-overlay {
// //               --green: #08783f;
// //               --dark: #07552e;
// //               --gold: #e3bd50;
// //               position: fixed;
// //               inset: 0;
// //               z-index: 1000;
// //               display: flex;
// //               align-items: center;
// //               justify-content: center;
// //               padding: 12px;
// //               overflow-y: auto;
// //               background: rgba(5, 25, 15, .72);
// //               backdrop-filter: blur(5px);
// //               font-family: Inter, Arial, sans-serif;
// //               animation: topFade .2s ease-out;
// //             }

// //             .hp-topup-overlay * {
// //               box-sizing: border-box;
// //             }

// //             .hp-topup-modal {
// //               width: 100%;
// //               max-width: 440px;
// //               max-height: 94vh;
// //               display: flex;
// //               flex-direction: column;
// //               overflow: hidden;
// //               border: 1px solid #dce9dc;
// //               border-radius: 18px;
// //               background: #fff;
// //               box-shadow: 0 22px 65px #0004;
// //               animation: topPop .25s ease-out;
// //             }

// //             .hp-topup-header {
// //               display: flex;
// //               align-items: center;
// //               justify-content: space-between;
// //               gap: 10px;
// //               padding: 13px 16px;
// //               border-bottom: 3px solid var(--gold);
// //               background: linear-gradient(110deg, #07552e, #087b43);
// //               flex-shrink: 0;
// //             }

// //             .hp-topup-heading {
// //               display: flex;
// //               align-items: center;
// //               gap: 10px;
// //               min-width: 0;
// //             }

// //             .hp-topup-heading-icon {
// //               display: grid;
// //               place-items: center;
// //               width: 39px;
// //               height: 39px;
// //               flex-shrink: 0;
// //               border: 1px solid #ffffff40;
// //               border-radius: 11px;
// //               background: #ffffff15;
// //               color: #ffdf78;
// //             }

// //             .hp-topup-title {
// //               margin: 0;
// //               color: #fff;
// //               font-size: 15px;
// //               font-weight: 950;
// //             }

// //             .hp-topup-subtitle {
// //               margin-top: 3px;
// //               color: #d5ead9;
// //               font-size: 9px;
// //               font-weight: 750;
// //               letter-spacing: .8px;
// //               text-transform: uppercase;
// //             }

// //             .hp-topup-close {
// //               display: grid;
// //               place-items: center;
// //               width: 32px;
// //               height: 32px;
// //               flex-shrink: 0;
// //               border: 1px solid #ffffff35;
// //               border-radius: 9px;
// //               background: #ffffff12;
// //               color: white;
// //               cursor: pointer;
// //             }

// //             .hp-topup-close:hover {
// //               background: #ffffff28;
// //             }

// //             .hp-topup-body {
// //               padding: 15px;
// //               overflow-y: auto;
// //               background: #fff;
// //               scrollbar-width: thin;
// //             }

// //             .hp-topup-balance {
// //               display: flex;
// //               align-items: center;
// //               justify-content: space-between;
// //               gap: 10px;
// //               padding: 11px 13px;
// //               border: 1px solid #e4ebe1;
// //               border-radius: 11px;
// //               background: #fbfdf9;
// //             }

// //             .hp-topup-balance-label {
// //               display: flex;
// //               align-items: center;
// //               gap: 7px;
// //               color: #637c68;
// //               font-size: 10px;
// //               font-weight: 900;
// //             }

// //             .hp-topup-balance-value {
// //               color: #16472a;
// //               font-family: monospace;
// //               font-size: 18px;
// //               font-weight: 950;
// //             }

// //             .hp-topup-section-title {
// //               display: flex;
// //               align-items: center;
// //               gap: 7px;
// //               margin: 17px 0 10px;
// //               color: #244a31;
// //               font-size: 11px;
// //               font-weight: 950;
// //               letter-spacing: .6px;
// //               text-transform: uppercase;
// //             }

// //             .hp-package-grid {
// //               display: grid;
// //               grid-template-columns: repeat(3, minmax(0, 1fr));
// //               gap: 9px;
// //             }

// //             .hp-package-option {
// //               position: relative;
// //               min-width: 0;
// //               min-height: 75px;
// //               display: flex;
// //               flex-direction: column;
// //               align-items: center;
// //               justify-content: center;
// //               gap: 5px;
// //               padding: 9px 4px;
// //               border: 1px solid #dce9dc;
// //               border-radius: 12px;
// //               background: linear-gradient(145deg, #fff, #f5faf3);
// //               color: #31543a;
// //               cursor: pointer;
// //               transition: .18s ease;
// //             }

// //             .hp-package-option:hover {
// //               border-color: #8fbd91;
// //               transform: translateY(-2px);
// //             }

// //             .hp-package-option.selected {
// //               border: 2px solid #08783f;
// //               background: linear-gradient(145deg, #e9f8e9, #fff9e5);
// //               box-shadow: 0 4px 13px #08783f18;
// //               color: #07552e;
// //             }

// //             .hp-package-option.selected::after {
// //               content: "✓";
// //               position: absolute;
// //               top: 5px;
// //               right: 7px;
// //               color: #08783f;
// //               font-size: 11px;
// //               font-weight: 950;
// //             }

// //             .hp-package-amount {
// //               font-size: 19px;
// //               font-weight: 950;
// //               letter-spacing: -.5px;
// //             }

// //             .hp-package-label {
// //               color: #7a907d;
// //               font-size: 9px;
// //               font-weight: 850;
// //               text-transform: uppercase;
// //             }

// //             .hp-selected-package {
// //               display: flex;
// //               align-items: center;
// //               justify-content: space-between;
// //               gap: 10px;
// //               margin-top: 11px;
// //               padding: 11px 13px;
// //               border: 1px solid #ead9a6;
// //               border-radius: 11px;
// //               background: #fff9e9;
// //             }

// //             .hp-selected-label {
// //               color: #8a6b26;
// //               font-size: 9px;
// //               font-weight: 900;
// //               text-transform: uppercase;
// //             }

// //             .hp-selected-value {
// //               margin-top: 3px;
// //               color: #175c32;
// //               font-size: 17px;
// //               font-weight: 950;
// //             }

// //             .hp-topup-label {
// //               display: block;
// //               margin: 0 0 6px 2px;
// //               color: #526b59;
// //               font-size: 10px;
// //               font-weight: 900;
// //               text-transform: uppercase;
// //             }

// //             .hp-topup-input-wrap {
// //               position: relative;
// //               display: flex;
// //               align-items: center;
// //             }

// //             .hp-topup-input-icon {
// //               position: absolute;
// //               left: 12px;
// //               display: flex;
// //               align-items: center;
// //               color: #8b9d8f;
// //               pointer-events: none;
// //             }

// //             .hp-topup-input {
// //               width: 100%;
// //               height: 43px;
// //               padding: 0 38px;
// //               border: 1px solid #dce8dc;
// //               border-radius: 10px;
// //               outline: none;
// //               background: white;
// //               color: #21482f;
// //               font-size: 12px;
// //               font-weight: 750;
// //               transition: .2s;
// //             }

// //             .hp-topup-input:focus {
// //               border-color: #0b8748;
// //               box-shadow: 0 0 0 3px #08783f12;
// //             }

// //             .hp-topup-check {
// //               position: absolute;
// //               right: 12px;
// //               color: #0b8748;
// //             }

// //             .hp-topup-promo {
// //               display: flex;
// //               align-items: center;
// //               justify-content: center;
// //               gap: 8px;
// //               min-height: 43px;
// //               padding: 10px;
// //               border: 1px solid #ead9a6;
// //               border-radius: 10px;
// //               background: #fff9e9;
// //               color: #936e1d;
// //               font-size: 10px;
// //               font-weight: 850;
// //               text-align: center;
// //             }

// //             .hp-topup-user-card {
// //               display: flex;
// //               align-items: center;
// //               justify-content: space-between;
// //               gap: 10px;
// //               margin-top: 9px;
// //               padding: 10px 11px;
// //               border: 1px solid #cfe7d1;
// //               border-radius: 10px;
// //               background: #eff9ef;
// //             }

// //             .hp-topup-user-name {
// //               color: #17472a;
// //               font-size: 11px;
// //               font-weight: 950;
// //             }

// //             .hp-topup-user-id {
// //               margin-top: 3px;
// //               color: #78917d;
// //               font-family: monospace;
// //               font-size: 9px;
// //             }

// //             .hp-topup-status {
// //               display: inline-flex;
// //               align-items: center;
// //               gap: 4px;
// //               padding: 5px 8px;
// //               border-radius: 20px;
// //               font-size: 8px;
// //               font-weight: 950;
// //               text-transform: uppercase;
// //             }

// //             .hp-topup-status.active {
// //               background: #dff2df;
// //               color: #08783f;
// //             }

// //             .hp-topup-status.inactive {
// //               background: #fff4d8;
// //               color: #9a741d;
// //             }

// //             .hp-topup-check-btn {
// //               height: 43px;
// //               padding: 0 12px;
// //               border: 1px solid #d6e5d4;
// //               border-radius: 10px;
// //               background: #eff8ed;
// //               color: #08783f;
// //               font-size: 10px;
// //               font-weight: 950;
// //               cursor: pointer;
// //             }

// //             .hp-topup-footer {
// //               padding: 13px 15px;
// //               border-top: 1px solid #e5eee4;
// //               background: #f8fbf7;
// //               flex-shrink: 0;
// //             }

// //             .hp-topup-password {
// //               margin-bottom: 10px;
// //             }

// //             .hp-topup-submit {
// //               display: flex;
// //               align-items: center;
// //               justify-content: center;
// //               gap: 8px;
// //               width: 100%;
// //               min-height: 45px;
// //               border: 1px solid #d7b84e;
// //               border-radius: 10px;
// //               background: linear-gradient(105deg, #087b43, #07552e);
// //               color: white;
// //               box-shadow: 0 4px 12px #08783f22;
// //               font-size: 11px;
// //               font-weight: 950;
// //               letter-spacing: .5px;
// //               cursor: pointer;
// //               transition: .2s;
// //             }

// //             .hp-topup-submit:hover:not(:disabled) {
// //               transform: translateY(-1px);
// //               box-shadow: 0 6px 16px #08783f35;
// //             }

// //             .hp-topup-submit:disabled {
// //               border-color: #dce5dc;
// //               background: #e8eee8;
// //               color: #92a095;
// //               box-shadow: none;
// //               cursor: not-allowed;
// //             }

// //             .hp-topup-cancel {
// //               display: block;
// //               width: 100%;
// //               margin-top: 7px;
// //               padding: 8px;
// //               border: 0;
// //               background: transparent;
// //               color: #718276;
// //               font-size: 10px;
// //               font-weight: 850;
// //               cursor: pointer;
// //             }

// //             .hp-topup-cancel:hover {
// //               color: #b23e3e;
// //             }

// //             @keyframes topFade {
// //               from { opacity: 0; }
// //               to { opacity: 1; }
// //             }

// //             @keyframes topPop {
// //               from { opacity: 0; transform: translateY(12px) scale(.97); }
// //               to { opacity: 1; transform: translateY(0) scale(1); }
// //             }

// //             @media (max-width: 380px) {
// //               .hp-topup-overlay { padding: 7px; }
// //               .hp-topup-body { padding: 12px; }
// //               .hp-package-grid { gap: 6px; }
// //               .hp-package-amount { font-size: 17px; }
// //               .hp-package-option { min-height: 68px; }
// //             }

// //             @media (prefers-reduced-motion: reduce) {
// //               .hp-topup-overlay,
// //               .hp-topup-modal { animation: none; }
// //             }
// //           `}</style>

// //           <div className="hp-topup-modal">
// //             <div className="hp-topup-header">
// //               <div className="hp-topup-heading">
// //                 <div className="hp-topup-heading-icon">
// //                   <Zap size={20} />
// //                 </div>

// //                 <div>
// //                   <h2 className="hp-topup-title">Activate Package</h2>
// //                   <div className="hp-topup-subtitle">
// //                     Select your activation package
// //                   </div>
// //                 </div>
// //               </div>

// //               <button
// //                 type="button"
// //                 onClick={onClose}
// //                 className="hp-topup-close"
// //                 aria-label="Close"
// //               >
// //                 <X size={17} />
// //               </button>
// //             </div>

// //             <div className="hp-topup-body">
// //               <div className="hp-topup-balance">
// //                 <div className="hp-topup-balance-label">
// //                   <Wallet size={15} />
// //                   Available Wallet Balance
// //                 </div>

// //                 <div className="hp-topup-balance-value">
// //                   {balanceText}
// //                 </div>
// //               </div>

// //               <div className="hp-topup-section-title">
// //                 <Package size={15} />
// //                 Select Package
// //               </div>

// //               <div className="hp-package-grid">
// //                 {PACKAGES.map((pkg) => {
// //                   const isNext = isPromoUser || pkg.amount === nextPackageAmount;
// //                   const isPast = !isPromoUser && highestPackage >= pkg.amount;

// //                   return (
// //                     <button
// //                       type="button"
// //                       key={pkg.amount}
// //                       onClick={() => setSelectedAmount(pkg.amount)}
// //                       className={`hp-package-option ${
// //                         selectedAmount === pkg.amount ? "selected" : ""
// //                       }`}
// //                       aria-pressed={selectedAmount === pkg.amount}
// //                     >
// //                       <span className="hp-package-label">{pkg.name}</span>
// //                       <span className="hp-package-amount">
// //                         ${pkg.amount.toLocaleString("en-US")}
// //                       </span>
// //                       <span className="hp-package-label">{pkg.levels}</span>
// //                       {!isPromoUser && isNext && (
// //                         <span className="hp-package-label">NEXT PACKAGE</span>
// //                       )}
// //                       {!isPromoUser && isPast && (
// //                         <span className="hp-package-label">COMPLETED</span>
// //                       )}
// //                     </button>
// //                   );
// //                 })}
// //               </div>

// //               <div className="hp-selected-package">
// //                 <div>
// //                   <div className="hp-selected-label">
// //                     <Sparkles size={11} style={{ display: "inline" }} /> Selected
// //                     Package
// //                   </div>
// //                   <div className="hp-selected-value">
// //                     {selectedPackage?.name || "Package"} - ${selectedAmount.toLocaleString("en-US")} USD
// //                   </div>
// //                 </div>
// //                 <ShieldCheck size={25} color="#08783f" />
// //               </div>

// //               <div className="hp-topup-section-title">
// //                 Activation Details
// //               </div>

// //               <div>
// //                 <label className="hp-topup-label">User ID</label>

// //                 {isPromoUser ? (
// //                   <div className="hp-topup-promo">
// //                     <ShieldCheck size={17} />
// //                     System will automatically select an inactive ID
// //                   </div>
// //                 ) : (
// //                   <div className="hp-topup-input-wrap">
// //                     <span className="hp-topup-input-icon">
// //                       <User size={16} />
// //                     </span>

// //                     <input
// //                       type="number"
// //                       placeholder="Enter User ID"
// //                       value={userId}
// //                       onChange={(e) => setUserId(e.target.value)}
// //                       className="hp-topup-input"
// //                     />

// //                     {!userInfo && userId.length > 0 && (
// //                       <button
// //                         type="button"
// //                         onClick={() => fetchUser(userId, true)}
// //                         className="hp-topup-check-btn"
// //                       >
// //                         Check ID
// //                       </button>
// //                     )}

// //                     {userInfo && (
// //                       <CheckCircle
// //                         size={17}
// //                         className="hp-topup-check"
// //                       />
// //                     )}
// //                   </div>
// //                 )}
// //               </div>

// //               {!isPromoUser && userInfo && (
// //                 <div className="hp-topup-user-card">
// //                   <div>
// //                     <div className="hp-topup-user-name">
// //                       {userInfo.name}
// //                     </div>
// //                     <div className="hp-topup-user-id">
// //                       ID: {userInfo.userId}
// //                     </div>
// //                   </div>

// //                   {isPackageCompleted ? (
// //                     <span className="hp-topup-status active">
// //                       <CheckCircle size={12} />
// //                       All Packages Completed
// //                     </span>
// //                   ) : (
// //                     <span className="hp-topup-status inactive">
// //                       <AlertCircle size={12} />
// //                       Next: ${nextPackageAmount} {PACKAGES.find((pkg) => pkg.amount === nextPackageAmount)?.name}
// //                     </span>
// //                   )}
// //                 </div>
// //               )}

// //               {!isPromoUser && !userInfo && userId.length > 0 && (
// //                 <div
// //                   style={{
// //                     marginTop: 7,
// //                     color: "#8b9d8f",
// //                     fontSize: 9,
// //                     fontWeight: 700,
// //                   }}
// //                 >
// //                   Checking ID details...
// //                 </div>
// //               )}
// //             </div>

// //             <div className="hp-topup-footer">
// //               <div className="hp-topup-password">
// //                 <label className="hp-topup-label">
// //                   Transaction Password
// //                 </label>

// //                 <div className="hp-topup-input-wrap">
// //                   <span className="hp-topup-input-icon">
// //                     <Lock size={16} />
// //                   </span>

// //                   <input
// //                     type="password"
// //                     placeholder="Enter transaction password"
// //                     value={transactionPassword}
// //                     onChange={(e) =>
// //                       setTransactionPassword(e.target.value)
// //                     }
// //                     autoComplete="new-password"
// //                     className="hp-topup-input"
// //                   />
// //                 </div>
// //               </div>

// //               <button
// //                 type="button"
// //                 onClick={handleTopUp}
// //                 disabled={
// //                   loading ||
// //                   (!isPromoUser && !userInfo) ||
// //                   (!isPromoUser && (isPackageCompleted || !isCorrectPackage))
// //                 }
// //                 className="hp-topup-submit"
// //               >
// //                 {loading ? (
// //                   <>
// //                     <LoaderCircle size={16} className="animate-spin" />
// //                     PROCESSING...
// //                   </>
// //                 ) : (
// //                   <>
// //                     <Zap size={16} />
// //                     ACTIVATE {selectedPackage?.name?.toUpperCase() || "PACKAGE"} · $
// //                     {selectedAmount.toLocaleString("en-US")}
// //                     <ArrowRight size={16} />
// //                   </>
// //                 )}
// //               </button>

// //               <button
// //                 type="button"
// //                 onClick={onClose}
// //                 className="hp-topup-cancel"
// //               >
// //                 Cancel
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       <SuccessModal
// //         isOpen={successModalOpen}
// //         onClose={closeSuccess}
// //         type="topup"
// //         userId={successData.userId}
// //         userName={successData.name}
// //         amount={successData.amount}
// //         reward={0}
// //       />

// //       <MessageModal
// //         isOpen={messageModal.open}
// //         onClose={() =>
// //           setMessageModal({ ...messageModal, open: false })
// //         }
// //         title={messageModal.title}
// //         message={messageModal.message}
// //         type={messageModal.type}
// //       />
// //     </>
// //   );
// // };

// // export default TopUpModal;



// import React, { useState, useEffect } from "react";
// import api from "../../api/axios";
// import SuccessModal from "./SuccessModal";
// import MessageModal from "./MessageModal";
// import { useAuth } from "../../context/AuthContext";
// import {
//   CheckCircle,
//   ShieldCheck,
//   Zap,
//   X,
//   Wallet,
//   Lock,
//   User,
//    Package,
//   Sparkles,
//   ArrowRight,
//   LoaderCircle,
//   AlertCircle,
// } from "lucide-react";

// // Must match backend PACKAGE_STEPS in /topup and /leader-topup routes.
// const PACKAGES = [
//   { amount: 15, name: "Silver", levels: "Up to 7 Levels" },
//   { amount: 35, name: "Gold", levels: "Up to 12 Levels" },
//   { amount: 75, name: "Ruby", levels: "Up to 17 Levels" },
//   { amount: 200, name: "Diamond", levels: "Up to 25 Levels" },
// ];

// const PACKAGE_AMOUNTS = PACKAGES.map((pkg) => pkg.amount);

// const TopUpModal = ({ onClose, onTopUpSuccess }) => {
//   const { user: loggedInUser, token, login } = useAuth();

//   const [userId, setUserId] = useState("");
//   const [userInfo, setUserInfo] = useState(null);
//   const [walletBalance, setWalletBalance] = useState(null);
//   const [transactionPassword, setTransactionPassword] = useState("");
//   const [selectedAmount, setSelectedAmount] = useState(15);
//   const [loading, setLoading] = useState(false);

//   const isPromoUser = loggedInUser?.role === "promo";
//   const isLeaderUser = loggedInUser?.role === "leader";

//   const [successModalOpen, setSuccessModalOpen] = useState(false);
//   const [successData, setSuccessData] = useState({
//     userId: "",
//     name: "",
//     amount: 0,
//   });

//   const [messageModal, setMessageModal] = useState({
//     open: false,
//     title: "",
//     message: "",
//     type: "info",
//   });

//   const showMessage = (title, message, type = "info") => {
//     setMessageModal({ open: true, title, message, type });
//   };

//   // Fetch wallet balance
//   useEffect(() => {
//     let mounted = true;

//     const fetchBalance = async () => {
//       if (!loggedInUser?.userId || !token) return;

//       try {
//         const res = await api.get(`/user/${loggedInUser.userId}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         if (mounted) {
//           setWalletBalance(res.data.user.walletBalance || 0);
//         }
//       } catch (err) {
//         console.error(err);
//         if (mounted) setWalletBalance(0);
//       }
//     };

//     fetchBalance();

//     return () => {
//       mounted = false;
//     };
//   }, [loggedInUser?.userId, token]);

//   // Match the backend's strict package upgrade sequence:
//   // $15 -> $35 -> $75 -> $200. Retopup is not supported by these routes.
//   const purchasedAmounts = [
//     ...(Array.isArray(userInfo?.packages)
//       ? userInfo.packages.map((pkg) => Number(pkg.amount || 0))
//       : []),
//     Number(userInfo?.topUpAmount || 0),
//   ].filter((amount) => PACKAGE_AMOUNTS.includes(amount));

//   const highestPackage = purchasedAmounts.length
//     ? Math.max(...purchasedAmounts)
//     : 0;

//   const currentPackageIndex = PACKAGE_AMOUNTS.indexOf(highestPackage);
//   const nextPackageAmount =
//     highestPackage === 0
//       ? PACKAGE_AMOUNTS[0]
//       : PACKAGE_AMOUNTS[currentPackageIndex + 1] || null;

//   const isPackageCompleted = !nextPackageAmount;
//   const isCorrectPackage =
//     Number(selectedAmount) === Number(nextPackageAmount);
//   const selectedPackage = PACKAGES.find(
//     (pkg) => pkg.amount === Number(selectedAmount)
//   );



//   // Fetch target user
//   const fetchUser = async (idToFetch, showManualError = false) => {
//     if (isPromoUser) return;

//     const targetId = String(idToFetch || "").trim();

//     if (!targetId) {
//       setUserInfo(null);

//       if (showManualError) {
//         showMessage(
//           "Missing User ID",
//           "Please enter a valid  ID.",
//           "warning"
//         );
//       }
//       return;
//     }

//     try {
//       const res = await api.get(`/user/${targetId}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (res.data?.user) {
//         setUserInfo(res.data.user);
//       } else {
//         setUserInfo(null);

//         if (showManualError) {
//           showMessage(
//             "User Not Found",
//             "User details could not be found.",
//             "error"
//           );
//         }
//       }
//     } catch (err) {
//       setUserInfo(null);

//       if (showManualError) {
//         showMessage(
//           "User Not Found",
//           err.response?.data?.message || "Please check the  ID.",
//           "error"
//         );
//       }
//     }
//   };

//   // Debounced user lookup
//   useEffect(() => {
//     if (isPromoUser) return;

//     const delay = setTimeout(() => {
//       if (userId.trim()) {
//         fetchUser(userId, false);
//       } else {
//         setUserInfo(null);
//       }
//     }, 500);

//     return () => clearTimeout(delay);
//   }, [userId, token, isPromoUser]);

//   // Activate selected package
//   const handleTopUp = async () => {
//     if (loading) return;

//     if (!transactionPassword.trim()) {
//       return showMessage(
//         "Password Required",
//         "Please enter your transaction password.",
//         "warning"
//       );
//     }

//     if (!isPromoUser) {
//       if (!userInfo) {
//         return showMessage(
//           "User Required",
//           "Please enter and verify a valid User ID first.",
//           "error"
//         );
//       }

//       if (Number(walletBalance) < selectedAmount) {
//         return showMessage(
//           "Insufficient Balance",
//           `You need $${selectedAmount}. Available balance: $${Number(
//             walletBalance || 0
//           ).toFixed(2)}.`,
//           "error"
//         );
//       }

//       if (isPackageCompleted) {
//         return showMessage(
//           "Packages Completed",
//           "This user has already completed all available packages.",
//           "warning"
//         );
//       }

//       if (!isCorrectPackage) {
//         const nextPackage = PACKAGES.find(
//           (pkg) => pkg.amount === nextPackageAmount
//         );
//         return showMessage(
//           "Next Package Required",
//           `Please select the $${nextPackageAmount} ${nextPackage?.name || "next"} package.`,
//           "warning"
//         );
//       }
//     }

//     setLoading(true);

//     try {
//       if (isPromoUser) {
//         const res = await api.post(
//           `/user/promo-dummy-topup`,
//           {
//             amount: selectedAmount,
//             transactionPassword,
//           },
//           {
//             headers: { Authorization: `Bearer ${token}` },
//           }
//         );

//         setSuccessData({
//           userId: res.data.generatedId,
//           name: res.data.name,
//           amount: selectedAmount,
//         });

//         setSuccessModalOpen(true);

//         if (onTopUpSuccess) onTopUpSuccess();

//         setTransactionPassword("");
//       } else {
//         const endpoint = isLeaderUser
//           ? `/user/leader-topup/${Number(userId)}`
//           : `/user/topup/${Number(userId)}`;

//         await api.put(
//   endpoint,
//   {
//     amount: selectedAmount,
//     transactionPassword,
//   },
//   {
//     headers: { Authorization: `Bearer ${token}` },
//   }
// );

//         setSuccessData({
//           userId: userInfo.userId,
//           name: userInfo.name,
//           amount: selectedAmount,
//         });

//         setSuccessModalOpen(true);

//         const refreshedRes = await api.get(`/user/${userId}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         const refreshedUser = refreshedRes.data.user;

//         if (Number(userId) === Number(loggedInUser.userId)) {
//           login(refreshedUser, token);
//           setWalletBalance(refreshedUser.walletBalance);
//         } else {
//           setUserInfo(refreshedUser);
//         }

//         if (onTopUpSuccess) onTopUpSuccess();

//         setTransactionPassword("");
//       }
//     } catch (err) {
//       const msg =
//         err.response?.data?.message || "Top-up failed. Please try again.";

//       showMessage("Transaction Failed", msg, "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const balanceText =
//     walletBalance !== null
//       ? `$${(Math.floor(Number(walletBalance) * 100) / 100).toFixed(2)}`
//       : "...";

//   // Currency formatter used by the redesigned package summary.
//   const money = (value) => {
//     const numericValue = Number(value);
//     return (Number.isFinite(numericValue) ? numericValue : 0).toFixed(2);
//   };

//   const closeSuccess = () => {
//     setSuccessModalOpen(false);
//     onClose();
//   };

//   return (
//     <>
//       <style>{`
//         .tp-overlay{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(8,7,6,.88);backdrop-filter:blur(13px);font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#f2e9df}
//         .tp-overlay *{box-sizing:border-box}
//         .tp-modal{width:min(100%,850px);max-height:95vh;overflow:auto;border:1px solid rgba(194,169,143,.35);border-radius:23px;background:#191614;box-shadow:0 30px 100px #000a}
//         .tp-header{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:22px 26px;border-bottom:1px solid #44352c;background:linear-gradient(110deg,#30251f,#211b17)}
//         .tp-heading{display:flex;align-items:center;gap:13px;min-width:0}
//         .tp-logo{width:43px;height:43px;display:grid;place-items:center;flex-shrink:0;border-radius:13px;background:linear-gradient(145deg,#c2a98f,#987b61);color:#191614}
//         .tp-eyebrow{color:#b69a7e;font-size:9px;font-weight:900;letter-spacing:1.7px;text-transform:uppercase}
//         .tp-title{margin:4px 0 0;color:#f5ede5;font-size:20px;font-weight:950;letter-spacing:-.5px}
//         .tp-subtitle{margin-top:5px;color:#ad9b89;font-size:10px;line-height:1.5}
//         .tp-close{width:36px;height:36px;display:grid;place-items:center;flex-shrink:0;border:1px solid #554538;border-radius:11px;background:#30251f;color:#e3d1bf;cursor:pointer}
//         .tp-body{padding:23px 26px 20px}
//         .tp-intro{margin:0 0 19px;color:#bda993;font-size:11px;line-height:1.6}
//         .tp-step{margin-top:20px}
//         .tp-step:first-of-type{margin-top:0}
//         .tp-step-head{display:flex;align-items:center;gap:10px;margin-bottom:11px}
//         .tp-step-number{width:25px;height:25px;display:grid;place-items:center;flex-shrink:0;border:1px solid #806b56;border-radius:8px;background:#30251f;color:#e4c9ad;font:900 11px ui-monospace,monospace}
//         .tp-step-title{color:#e6d6c6;font-size:10px;font-weight:950;letter-spacing:1px;text-transform:uppercase}
//         .tp-divider{height:1px;margin:19px 0;background:linear-gradient(90deg,#806b56,transparent)}
//         .tp-target{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:13px;align-items:center;padding:14px 16px;border:1px solid #6a5542;border-radius:14px;background:linear-gradient(110deg,#30251f,#241e19)}
//         .tp-target-main{display:flex;align-items:center;gap:10px;min-width:0}
//         .tp-dot{width:9px;height:9px;flex-shrink:0;border-radius:50%;background:#c2a98f;box-shadow:0 0 12px #c2a98f88}
//         .tp-target-id{color:#f0e4d8;font:850 12px ui-monospace,monospace;overflow-wrap:anywhere}
//         .tp-target-name{margin-top:4px;color:#a99582;font-size:10px}
//         .tp-target-package{text-align:right}
//         .tp-meta{color:#a99582;font-size:8px;font-weight:900;letter-spacing:.9px;text-transform:uppercase}
//         .tp-meta-value{margin-top:5px;color:#e8d6c3;font-size:10px;font-weight:900;text-transform:uppercase}
//         .tp-user-input-wrap{display:flex;gap:9px}
//         .tp-input-holder{position:relative;flex:1;min-width:0}
//         .tp-input-icon{position:absolute;top:50%;left:13px;display:flex;color:#a88e75;transform:translateY(-50%);pointer-events:none}
//         .tp-input{width:100%;height:46px;padding:0 13px 0 40px;border:1px solid #514235;border-radius:11px;outline:none;background:#171310;color:#f4e9dd;font:750 12px ui-monospace,monospace}
//         .tp-input::placeholder{color:#78695d}
//         .tp-input:focus{border-color:#c2a98f;box-shadow:0 0 0 3px #c2a98f20}
//         .tp-check{height:46px;padding:0 15px;border:1px solid #806b56;border-radius:11px;background:#44352c;color:#e8d6c3;font-size:9px;font-weight:900;letter-spacing:.6px;text-transform:uppercase;cursor:pointer}
//         .tp-verified{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:10px;padding:12px 14px;border:1px solid #6a5542;border-radius:12px;background:#241e19}
//         .tp-verified-name{color:#ead8c6;font-size:11px;font-weight:900}
//         .tp-verified-id{margin-top:4px;color:#a99582;font:10px ui-monospace,monospace}
//         .tp-status{display:inline-flex;align-items:center;gap:5px;padding:6px 9px;border:1px solid #806b56;border-radius:30px;background:#44352c;color:#e4c9ad;font-size:8px;font-weight:900;white-space:nowrap}
//         .tp-promo-note{padding:13px 14px;border:1px solid #6a5542;border-radius:12px;background:#241e19;color:#d6c4b2;font-size:10px;line-height:1.5}
//         .tp-packages{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px}
//         .tp-package{position:relative;min-width:0;min-height:132px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;padding:15px 8px;border:1px solid #514235;border-radius:15px;background:linear-gradient(145deg,#29221d,#211b17);color:#d6c4b2;text-align:center;cursor:pointer;transition:transform .18s,border-color .18s,background .18s}
//         .tp-package:hover{transform:translateY(-2px);border-color:#987b61}
//         .tp-package.selected{border:1.5px solid #c2a98f;background:linear-gradient(145deg,#44352c,#30251f);box-shadow:0 0 0 2px #c2a98f22,inset 0 0 22px #c2a98f0d}
//         .tp-package.selected:after{content:"SELECTED";position:absolute;top:8px;right:8px;padding:3px 5px;border-radius:5px;background:#c2a98f;color:#191614;font-size:7px;font-weight:950;letter-spacing:.4px}
//         .tp-package-name{color:#c7b5a4;font-size:9px;font-weight:950;letter-spacing:.8px;text-transform:uppercase}
//         .tp-package-amount{color:#f0d7bd;font:950 25px ui-monospace,monospace;letter-spacing:-1px}
//         .tp-package-levels{color:#a99582;font-size:9px}
//         .tp-package-state{color:#b69a7e;font-size:8px;font-weight:900;letter-spacing:.6px;text-transform:uppercase}
//         .tp-package-next{position:absolute;top:-1px;left:10px;padding:4px 8px;border-radius:0 0 7px 7px;background:#b69a7e;color:#191614;font-size:7px;font-weight:950;letter-spacing:.6px}
//         .tp-package-complete{color:#a99582}
//         .tp-balance{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px;border:1px solid #806b56;border-radius:15px;background:linear-gradient(110deg,#30251f,#241e19)}
//         .tp-balance-left{display:flex;align-items:center;gap:12px;min-width:0}
//         .tp-balance-icon{width:39px;height:39px;display:grid;place-items:center;flex-shrink:0;border-radius:11px;background:#44352c;color:#d8b995}
//         .tp-balance-label{color:#c9b7a5;font-size:9px;font-weight:900;letter-spacing:.8px;text-transform:uppercase}
//         .tp-balance-caption{margin-top:5px;color:#a99582;font-size:9px}
//         .tp-balance-right{text-align:right}
//         .tp-balance-value{color:#f0d7bd;font:950 22px ui-monospace,monospace;white-space:nowrap}
//         .tp-short{margin-top:4px;color:#d58c78;font:800 9px ui-monospace,monospace}
//         .tp-summary{margin-top:13px;padding:13px 15px;border:1px solid #514235;border-radius:14px;background:#211b17}
//         .tp-summary-row{display:flex;justify-content:space-between;align-items:flex-start;gap:15px;padding:7px 0;color:#ad9b89;font-size:10px}
//         .tp-summary-row strong{color:#ead8c6;font:850 10px ui-monospace,monospace;text-align:right}
//         .tp-summary-row.total{margin-top:4px;padding-top:12px;border-top:1px solid #514235;color:#d6c4b2;font-weight:900}
//         .tp-summary-row.total strong{color:#f0d7bd;font-size:13px}
//         .tp-payment-status{color:#d58c78!important}
//         .tp-password-area{margin-top:17px}
//         .tp-password{width:100%;height:46px;padding:0 14px 0 40px;border:1px solid #514235;border-radius:11px;outline:none;background:#171310;color:#f4e9dd;font:12px ui-monospace,monospace}
//         .tp-password:focus{border-color:#c2a98f;box-shadow:0 0 0 3px #c2a98f20}
//         .tp-footer{display:flex;gap:10px;padding:16px 26px;border-top:1px solid #403329;background:#211b17}
//         .tp-btn{min-height:47px;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:11px;font-size:10px;font-weight:950;letter-spacing:.7px;text-transform:uppercase;cursor:pointer}
//         .tp-cancel{width:28%;border:1px solid #514235;background:#2a221d;color:#c7b5a4}
//         .tp-submit{flex:1;border:1px solid #c2a98f;background:linear-gradient(110deg,#c2a98f,#987b61);color:#191614}
//         .tp-submit:disabled{opacity:.45;cursor:not-allowed}
//         .tp-inline-error{margin-top:8px;color:#d58c78;font-size:9px}
//         @media(max-width:650px){.tp-overlay{align-items:flex-end;padding:0}.tp-modal{width:100%;max-height:97dvh;border-radius:22px 22px 0 0}.tp-header{padding:16px 17px}.tp-body{padding:17px}.tp-packages{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.tp-package{min-height:112px}.tp-footer{padding:13px 16px calc(13px + env(safe-area-inset-bottom))}}
//         @media(max-width:390px){.tp-target{grid-template-columns:1fr}.tp-target-package{text-align:left;padding-left:19px}.tp-balance{align-items:flex-start;flex-direction:column}.tp-balance-right{text-align:left;padding-left:51px}.tp-title{font-size:18px}}
//       `}</style>

//       {!successModalOpen && (
//         <div className="tp-overlay">
//           <section className="tp-modal" role="dialog" aria-modal="true" aria-label="Activate a member package">
//             <header className="tp-header">
//               <div className="tp-heading">
//                 <div className="tp-logo"><Zap size={21}/></div>
//                 <div>
//                   <div className="tp-eyebrow">USDT Portal · Package activation</div>
//                   <h2 className="tp-title">Activate a Member</h2>
//                   <div className="tp-subtitle">Activate or upgrade a participation package using your Capital Wallet.</div>
//                 </div>
//               </div>
//               <button type="button" onClick={onClose} className="tp-close" aria-label="Close"><X size={17}/></button>
//             </header>

//             <main className="tp-body">
//               <p className="tp-intro">Choose the member and the next eligible package. Package upgrades follow the configured sequence.</p>

//               <section className="tp-step">
//                 <div className="tp-step-head"><span className="tp-step-number">01</span><span className="tp-step-title">Target member ID</span></div>
//                 {isPromoUser ? (
//                   <div className="tp-promo-note"><ShieldCheck size={15} style={{display:"inline",verticalAlign:"middle",marginRight:7,color:"#c2a98f"}}/>System will automatically select an eligible ID for this activation.</div>
//                 ) : (
//                   <>
//                     <div className="tp-user-input-wrap">
//                       <div className="tp-input-holder">
//                         <span className="tp-input-icon"><User size={16}/></span>
//                         <input type="number" placeholder="Enter member ID" value={userId} onChange={(e) => setUserId(e.target.value)} className="tp-input"/>
//                       </div>
//                       {!userInfo && userId.length > 0 && <button type="button" onClick={() => fetchUser(userId,true)} className="tp-check">Check ID</button>}
//                     </div>
//                     {userInfo && (
//                       <div className="tp-verified">
//                         <div className="tp-target-main"><span className="tp-dot"/><div><div className="tp-verified-name">{userInfo.userId} <span style={{color:"#a99582",fontWeight:600}}>({userInfo.name})</span></div><div className="tp-verified-id">Member verified</div></div></div>
//                         <div className="tp-target-package"><div className="tp-meta">Current package</div><div className="tp-meta-value">{highestPackage ? PACKAGES.find((pkg) => pkg.amount === highestPackage)?.name || "Active" : "Not activated"}</div></div>
//                       </div>
//                     )}
//                     {!userInfo && userId.length > 0 && <div className="tp-inline-error">Checking member details…</div>}
//                   </>
//                 )}
//               </section>

//               <div className="tp-divider"/>

//               <section className="tp-step">
//                 <div className="tp-step-head"><span className="tp-step-number">02</span><span className="tp-step-title">Choose participation package</span></div>
//                 <div className="tp-packages">
//                   {PACKAGES.map((pkg) => {
//                     const isNext = isPromoUser || pkg.amount === nextPackageAmount;
//                     const isPast = !isPromoUser && highestPackage >= pkg.amount;
//                     const isUnavailable = !isPromoUser && !isNext;
//                     return (
//                       <button type="button" key={pkg.amount} onClick={() => setSelectedAmount(pkg.amount)} className={`tp-package ${selectedAmount === pkg.amount ? "selected" : ""}`} aria-pressed={selectedAmount === pkg.amount}>
//                         {isNext && !isPromoUser && <span className="tp-package-next">NEXT</span>}
//                         <span className="tp-package-name">{pkg.name} package</span>
//                         <span className="tp-package-amount">${pkg.amount.toLocaleString("en-US")}</span>
//                         <span className="tp-package-levels">{pkg.levels}</span>
//                         <span className="tp-package-state">{isPromoUser ? "Available" : isPast ? "Completed" : isNext ? "Available" : "Locked"}</span>
//                       </button>
//                     );
//                   })}
//                 </div>
//               </section>

//               <div className="tp-divider"/>

//               <section className="tp-step">
//                 <div className="tp-step-head"><span className="tp-step-number">03</span><span className="tp-step-title">Payment source · Capital wallet</span></div>
//                 <div className="tp-balance">
//                   <div className="tp-balance-left">
//                     <div className="tp-balance-icon"><Wallet size={20}/></div>
//                     <div><div className="tp-balance-label">Capital wallet balance</div><div className="tp-balance-caption">Deposited USDT · BEP-20</div></div>
//                   </div>
//                   <div className="tp-balance-right">
//                     <div className="tp-balance-value">{balanceText} <span style={{fontSize:10,color:"#b69a7e"}}>USDT</span></div>
//                     {Number(walletBalance) < Number(selectedAmount) && <div className="tp-short">Short by ${money(selectedAmount - Number(walletBalance || 0))} USDT</div>}
//                   </div>
//                 </div>

//                 <div className="tp-summary">
//                   <div className="tp-summary-row"><span>Selected tier</span><strong>{selectedPackage?.name?.toUpperCase() || "PACKAGE"} PACKAGE</strong></div>
//                   <div className="tp-summary-row"><span>Participation cost</span><strong>${money(selectedAmount)} USDT</strong></div>
//                   <div className="tp-summary-row"><span>Direct sponsor bonus (10%)</span><strong style={{color:"#c2a98f"}}>+$ {money(selectedAmount * 0.1)} USDT</strong></div>
//                   <div className="tp-summary-row"><span>International levels unlocked</span><strong>{selectedPackage?.levels || "—"}</strong></div>
//                   <div className="tp-summary-row total"><span>Payment status</span><strong className="tp-payment-status">{!isPromoUser && !userInfo ? "Awaiting member ID" : !isPromoUser && isPackageCompleted ? "All packages completed" : !isPromoUser && !isCorrectPackage ? "Select the next package" : walletBalance === null ? "Loading balance…" : Number(walletBalance) < Number(selectedAmount) ? "Insufficient capital wallet balance" : "Ready for activation"}</strong></div>
//                 </div>
//               </section>

//               <section className="tp-password-area">
//                 <div className="tp-step-head"><span className="tp-step-number">04</span><span className="tp-step-title">Transaction password</span></div>
//                 <div className="tp-input-holder">
//                   <span className="tp-input-icon"><Lock size={16}/></span>
//                   <input type="password" placeholder="Enter transaction password" value={transactionPassword} onChange={(e) => setTransactionPassword(e.target.value)} autoComplete="new-password" className="tp-password"/>
//                 </div>
//               </section>
//             </main>

//             <footer className="tp-footer">
//               <button type="button" onClick={onClose} className="tp-btn tp-cancel">Cancel</button>
//               <button type="button" onClick={handleTopUp} disabled={loading || (!isPromoUser && (!userInfo || isPackageCompleted || !isCorrectPackage))} className="tp-btn tp-submit">
//                 {loading ? <><LoaderCircle size={16} className="animate-spin"/> Processing…</> : <><Zap size={16}/> Activate {selectedPackage?.name || "Package"} · ${selectedAmount.toLocaleString("en-US")} <ArrowRight size={16}/></>}
//               </button>
//             </footer>
//           </section>
//         </div>
//       )}

//       <SuccessModal isOpen={successModalOpen} onClose={closeSuccess} type="topup" userId={successData.userId} userName={successData.name} amount={successData.amount} reward={0}/>
//       <MessageModal isOpen={messageModal.open} onClose={() => setMessageModal({ ...messageModal, open: false })} title={messageModal.title} message={messageModal.message} type={messageModal.type}/>
//     </>
//   );
// };

// export default TopUpModal;


import React, { useState, useEffect } from "react";
import api from "../../api/axios";
import SuccessModal from "./SuccessModal";
import MessageModal from "./MessageModal";
import { useAuth } from "../../context/AuthContext";
import {
  CheckCircle,
  ShieldCheck,
  Zap,
  X,
  Wallet,
  Lock,
  User,
   Package,
  Sparkles,
  ArrowRight,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

// Must match backend PACKAGE_STEPS in /topup and /leader-topup routes.
const PACKAGES = [
  { amount: 15, name: "Silver", levels: "Up to 7 Levels" },
  { amount: 35, name: "Gold", levels: "Up to 12 Levels" },
  { amount: 75, name: "Ruby", levels: "Up to 17 Levels" },
  { amount: 200, name: "Diamond", levels: "Up to 25 Levels" },
];

const PACKAGE_AMOUNTS = PACKAGES.map((pkg) => pkg.amount);

const TopUpModal = ({ onClose, onTopUpSuccess }) => {
  const { user: loggedInUser, token, login } = useAuth();

  const [userId, setUserId] = useState("");
  const [userInfo, setUserInfo] = useState(null);
  const [walletBalance, setWalletBalance] = useState(null);
  const [transactionPassword, setTransactionPassword] = useState("");
  const [selectedAmount, setSelectedAmount] = useState(15);
  const [loading, setLoading] = useState(false);

  const isPromoUser = loggedInUser?.role === "promo";
  const isLeaderUser = loggedInUser?.role === "leader";

  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [successData, setSuccessData] = useState({
    userId: "",
    name: "",
    amount: 0,
  });

  const [messageModal, setMessageModal] = useState({
    open: false,
    title: "",
    message: "",
    type: "info",
  });

  const showMessage = (title, message, type = "info") => {
    setMessageModal({ open: true, title, message, type });
  };

  // Fetch wallet balance
  useEffect(() => {
    let mounted = true;

    const fetchBalance = async () => {
      if (!loggedInUser?.userId || !token) return;

      try {
        const res = await api.get(`/user/${loggedInUser.userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (mounted) {
          setWalletBalance(res.data.user.walletBalance || 0);
        }
      } catch (err) {
        console.error(err);
        if (mounted) setWalletBalance(0);
      }
    };

    fetchBalance();

    return () => {
      mounted = false;
    };
  }, [loggedInUser?.userId, token]);

  // Match the backend's strict package upgrade sequence:
  // $15 -> $35 -> $75 -> $200. Retopup is not supported by these routes.
  const purchasedAmounts = [
    ...(Array.isArray(userInfo?.packages)
      ? userInfo.packages.map((pkg) => Number(pkg.amount || 0))
      : []),
    Number(userInfo?.topUpAmount || 0),
  ].filter((amount) => PACKAGE_AMOUNTS.includes(amount));

  const highestPackage = purchasedAmounts.length
    ? Math.max(...purchasedAmounts)
    : 0;

  const currentPackageIndex = PACKAGE_AMOUNTS.indexOf(highestPackage);
  const nextPackageAmount =
    highestPackage === 0
      ? PACKAGE_AMOUNTS[0]
      : PACKAGE_AMOUNTS[currentPackageIndex + 1] || null;

  const isPackageCompleted = !nextPackageAmount;
  const isCorrectPackage =
    Number(selectedAmount) === Number(nextPackageAmount);
  const selectedPackage = PACKAGES.find(
    (pkg) => pkg.amount === Number(selectedAmount)
  );



  // Fetch target user
  const fetchUser = async (idToFetch, showManualError = false) => {
    if (isPromoUser) return;

    const targetId = String(idToFetch || "").trim();

    if (!targetId) {
      setUserInfo(null);

      if (showManualError) {
        showMessage(
          "Missing User ID",
          "Please enter a valid  ID.",
          "warning"
        );
      }
      return;
    }

    try {
      const res = await api.get(`/user/${targetId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data?.user) {
        setUserInfo(res.data.user);
      } else {
        setUserInfo(null);

        if (showManualError) {
          showMessage(
            "User Not Found",
            "User details could not be found.",
            "error"
          );
        }
      }
    } catch (err) {
      setUserInfo(null);

      if (showManualError) {
        showMessage(
          "User Not Found",
          err.response?.data?.message || "Please check the  ID.",
          "error"
        );
      }
    }
  };

  // Debounced user lookup
  useEffect(() => {
    if (isPromoUser) return;

    const delay = setTimeout(() => {
      if (userId.trim()) {
        fetchUser(userId, false);
      } else {
        setUserInfo(null);
      }
    }, 500);

    return () => clearTimeout(delay);
  }, [userId, token, isPromoUser]);

  // Activate selected package
  const handleTopUp = async () => {
    if (loading) return;

    if (!transactionPassword.trim()) {
      return showMessage(
        "Password Required",
        "Please enter your transaction password.",
        "warning"
      );
    }

    if (!isPromoUser) {
      if (!userInfo) {
        return showMessage(
          "User Required",
          "Please enter and verify a valid User ID first.",
          "error"
        );
      }

      if (Number(walletBalance) < selectedAmount) {
        return showMessage(
          "Insufficient Balance",
          `You need $${selectedAmount}. Available balance: $${Number(
            walletBalance || 0
          ).toFixed(2)}.`,
          "error"
        );
      }

      if (isPackageCompleted) {
        return showMessage(
          "Packages Completed",
          "This user has already completed all available packages.",
          "warning"
        );
      }

      if (!isCorrectPackage) {
        const nextPackage = PACKAGES.find(
          (pkg) => pkg.amount === nextPackageAmount
        );
        return showMessage(
          "Next Package Required",
          `Please select the $${nextPackageAmount} ${nextPackage?.name || "next"} package.`,
          "warning"
        );
      }
    }

    setLoading(true);

    try {
      if (isPromoUser) {
        const res = await api.post(
          `/user/promo-dummy-topup`,
          {
            amount: selectedAmount,
            transactionPassword,
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setSuccessData({
          userId: res.data.generatedId,
          name: res.data.name,
          amount: selectedAmount,
        });

        setSuccessModalOpen(true);

        if (onTopUpSuccess) onTopUpSuccess();

        setTransactionPassword("");
      } else {
        const endpoint = isLeaderUser
          ? `/user/leader-topup/${Number(userId)}`
          : `/user/topup/${Number(userId)}`;

        await api.put(
  endpoint,
  {
    amount: selectedAmount,
    transactionPassword,
  },
  {
    headers: { Authorization: `Bearer ${token}` },
  }
);

        setSuccessData({
          userId: userInfo.userId,
          name: userInfo.name,
          amount: selectedAmount,
        });

        setSuccessModalOpen(true);

        const refreshedRes = await api.get(`/user/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const refreshedUser = refreshedRes.data.user;

        if (Number(userId) === Number(loggedInUser.userId)) {
          login(refreshedUser, token);
          setWalletBalance(refreshedUser.walletBalance);
        } else {
          setUserInfo(refreshedUser);
        }

        if (onTopUpSuccess) onTopUpSuccess();

        setTransactionPassword("");
      }
    } catch (err) {
      const msg =
        err.response?.data?.message || "Top-up failed. Please try again.";

      showMessage("Transaction Failed", msg, "error");
    } finally {
      setLoading(false);
    }
  };

  const balanceText =
    walletBalance !== null
      ? `$${(Math.floor(Number(walletBalance) * 100) / 100).toFixed(2)}`
      : "...";

  // Currency formatter used by the redesigned package summary.
  const money = (value) => {
    const numericValue = Number(value);
    return (Number.isFinite(numericValue) ? numericValue : 0).toFixed(2);
  };

  const closeSuccess = () => {
    setSuccessModalOpen(false);
    onClose();
  };

  return (
    <>
      <style>{`
        .tp-overlay{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(8,46,112,.58);backdrop-filter:blur(13px);font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#102A56}
        .tp-overlay *{box-sizing:border-box}
        .tp-modal{width:min(100%,850px);max-height:95vh;overflow:auto;border:1px solid rgba(194,169,143,.35);border-radius:23px;background:#082E70;box-shadow:0 30px 100px #000a}
        .tp-header{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:22px 26px;border-bottom:1px solid #EAF1FC;background:linear-gradient(110deg,#1454A6,#0D3B82)}
        .tp-heading{display:flex;align-items:center;gap:13px;min-width:0}
        .tp-logo{width:43px;height:43px;display:grid;place-items:center;flex-shrink:0;border-radius:13px;background:linear-gradient(145deg,#D6A51D,#0D4A9B);color:#082E70}
        .tp-eyebrow{color:#D6A51D;font-size:9px;font-weight:900;letter-spacing:1.7px;text-transform:uppercase}
        .tp-title{margin:4px 0 0;color:#082E70;font-size:20px;font-weight:950;letter-spacing:-.5px}
        .tp-subtitle{margin-top:5px;color:#607493;font-size:10px;line-height:1.5}
        .tp-close{width:36px;height:36px;display:grid;place-items:center;flex-shrink:0;border:1px solid #C7D7EB;border-radius:11px;background:#1454A6;color:#e3d1bf;cursor:pointer}
        .tp-body{padding:23px 26px 20px}
        .tp-intro{margin:0 0 19px;color:#607493;font-size:11px;line-height:1.6}
        .tp-step{margin-top:20px}
        .tp-step:first-of-type{margin-top:0}
        .tp-step-head{display:flex;align-items:center;gap:10px;margin-bottom:11px}
        .tp-step-number{width:25px;height:25px;display:grid;place-items:center;flex-shrink:0;border:1px solid #D6A51D;border-radius:8px;background:#1454A6;color:#082E70;font:900 11px ui-monospace,monospace}
        .tp-step-title{color:#e6d6c6;font-size:10px;font-weight:950;letter-spacing:1px;text-transform:uppercase}
        .tp-divider{height:1px;margin:19px 0;background:linear-gradient(90deg,#D6A51D,transparent)}
        .tp-target{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:13px;align-items:center;padding:14px 16px;border:1px solid #D6A51D;border-radius:14px;background:linear-gradient(110deg,#1454A6,#EAF1FC)}
        .tp-target-main{display:flex;align-items:center;gap:10px;min-width:0}
        .tp-dot{width:9px;height:9px;flex-shrink:0;border-radius:50%;background:#D6A51D;box-shadow:0 0 12px #D6A51D88}
        .tp-target-id{color:#f0e4d8;font:850 12px ui-monospace,monospace;overflow-wrap:anywhere}
        .tp-target-name{margin-top:4px;color:#607493;font-size:10px}
        .tp-target-package{text-align:right}
        .tp-meta{color:#607493;font-size:8px;font-weight:900;letter-spacing:.9px;text-transform:uppercase}
        .tp-meta-value{margin-top:5px;color:#0D3B82;font-size:10px;font-weight:900;text-transform:uppercase}
        .tp-user-input-wrap{display:flex;gap:9px}
        .tp-input-holder{position:relative;flex:1;min-width:0}
        .tp-input-icon{position:absolute;top:50%;left:13px;display:flex;color:#a88e75;transform:translateY(-50%);pointer-events:none}
        .tp-input{width:100%;height:46px;padding:0 13px 0 40px;border:1px solid #C7D7EB;border-radius:11px;outline:none;background:#FFFFFF;color:#102A56;font:750 12px ui-monospace,monospace}
        .tp-input::placeholder{color:#78695d}
        .tp-input:focus{border-color:#D6A51D;box-shadow:0 0 0 3px #D6A51D20}
        .tp-check{height:46px;padding:0 15px;border:1px solid #D6A51D;border-radius:11px;background:#EAF1FC;color:#0D3B82;font-size:9px;font-weight:900;letter-spacing:.6px;text-transform:uppercase;cursor:pointer}
        .tp-verified{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:10px;padding:12px 14px;border:1px solid #D6A51D;border-radius:12px;background:#EAF1FC}
        .tp-verified-name{color:#102A56;font-size:11px;font-weight:900}
        .tp-verified-id{margin-top:4px;color:#607493;font:10px ui-monospace,monospace}
        .tp-status{display:inline-flex;align-items:center;gap:5px;padding:6px 9px;border:1px solid #D6A51D;border-radius:30px;background:#EAF1FC;color:#082E70;font-size:8px;font-weight:900;white-space:nowrap}
        .tp-promo-note{padding:13px 14px;border:1px solid #D6A51D;border-radius:12px;background:#EAF1FC;color:#526987;font-size:10px;line-height:1.5}
        .tp-packages{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px}
        .tp-package{position:relative;min-width:0;min-height:132px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;padding:15px 8px;border:1px solid #C7D7EB;border-radius:15px;background:linear-gradient(145deg,#FFFFFF,#0D3B82);color:#526987;text-align:center;cursor:pointer;transition:transform .18s,border-color .18s,background .18s}
        .tp-package:hover{transform:translateY(-2px);border-color:#0D4A9B}
        .tp-package.selected{border:1.5px solid #D6A51D;background:linear-gradient(145deg,#EAF1FC,#1454A6);box-shadow:0 0 0 2px #D6A51D22,inset 0 0 22px #D6A51D0d}
        .tp-package.selected:after{content:"SELECTED";position:absolute;top:8px;right:8px;padding:3px 5px;border-radius:5px;background:#D6A51D;color:#082E70;font-size:7px;font-weight:950;letter-spacing:.4px}
        .tp-package-name{color:#526987;font-size:9px;font-weight:950;letter-spacing:.8px;text-transform:uppercase}
        .tp-package-amount{color:#0D4A9B;font:950 25px ui-monospace,monospace;letter-spacing:-1px}
        .tp-package-levels{color:#607493;font-size:9px}
        .tp-package-state{color:#D6A51D;font-size:8px;font-weight:900;letter-spacing:.6px;text-transform:uppercase}
        .tp-package-next{position:absolute;top:-1px;left:10px;padding:4px 8px;border-radius:0 0 7px 7px;background:#D6A51D;color:#082E70;font-size:7px;font-weight:950;letter-spacing:.6px}
        .tp-package-complete{color:#607493}
        .tp-balance{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px;border:1px solid #D6A51D;border-radius:15px;background:linear-gradient(110deg,#1454A6,#EAF1FC)}
        .tp-balance-left{display:flex;align-items:center;gap:12px;min-width:0}
        .tp-balance-icon{width:39px;height:39px;display:grid;place-items:center;flex-shrink:0;border-radius:11px;background:#EAF1FC;color:#d8b995}
        .tp-balance-label{color:#c9b7a5;font-size:9px;font-weight:900;letter-spacing:.8px;text-transform:uppercase}
        .tp-balance-caption{margin-top:5px;color:#607493;font-size:9px}
        .tp-balance-right{text-align:right}
        .tp-balance-value{color:#0D4A9B;font:950 22px ui-monospace,monospace;white-space:nowrap}
        .tp-short{margin-top:4px;color:#d58c78;font:800 9px ui-monospace,monospace}
        .tp-summary{margin-top:13px;padding:13px 15px;border:1px solid #C7D7EB;border-radius:14px;background:#0D3B82}
        .tp-summary-row{display:flex;justify-content:space-between;align-items:flex-start;gap:15px;padding:7px 0;color:#607493;font-size:10px}
        .tp-summary-row strong{color:#102A56;font:850 10px ui-monospace,monospace;text-align:right}
        .tp-summary-row.total{margin-top:4px;padding-top:12px;border-top:1px solid #C7D7EB;color:#526987;font-weight:900}
        .tp-summary-row.total strong{color:#0D4A9B;font-size:13px}
        .tp-payment-status{color:#d58c78!important}
        .tp-password-area{margin-top:17px}
        .tp-password{width:100%;height:46px;padding:0 14px 0 40px;border:1px solid #C7D7EB;border-radius:11px;outline:none;background:#FFFFFF;color:#102A56;font:12px ui-monospace,monospace}
        .tp-password:focus{border-color:#D6A51D;box-shadow:0 0 0 3px #D6A51D20}
        .tp-footer{display:flex;gap:10px;padding:16px 26px;border-top:1px solid #D8E3F3;background:#0D3B82}
        .tp-btn{min-height:47px;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:11px;font-size:10px;font-weight:950;letter-spacing:.7px;text-transform:uppercase;cursor:pointer}
        .tp-cancel{width:28%;border:1px solid #C7D7EB;background:#2a221d;color:#526987}
        .tp-submit{flex:1;border:1px solid #D6A51D;background:linear-gradient(110deg,#D6A51D,#0D4A9B);color:#082E70}
        .tp-submit:disabled{opacity:.45;cursor:not-allowed}
        .tp-inline-error{margin-top:8px;color:#d58c78;font-size:9px}
        @media(max-width:650px){.tp-overlay{align-items:flex-end;padding:0}.tp-modal{width:100%;max-height:97dvh;border-radius:22px 22px 0 0}.tp-header{padding:16px 17px}.tp-body{padding:17px}.tp-packages{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.tp-package{min-height:112px}.tp-footer{padding:13px 16px calc(13px + env(safe-area-inset-bottom))}}
        @media(max-width:390px){.tp-target{grid-template-columns:1fr}.tp-target-package{text-align:left;padding-left:19px}.tp-balance{align-items:flex-start;flex-direction:column}.tp-balance-right{text-align:left;padding-left:51px}.tp-title{font-size:18px}}

        /* Contrast and surface correction: ONPASSIVE GLOBAL */
        .tp-modal {
          background: #FFFFFF !important;
          border: 1px solid #D6A51D !important;
          color: #102A56 !important;
        }
        .tp-header {
          background: linear-gradient(110deg,#082E70 0%,#1454A6 100%) !important;
          border-bottom: 2px solid #D6A51D !important;
        }
        .tp-title { color:#FFFFFF !important; }
        .tp-subtitle { color:#EAF1FF !important; }
        .tp-eyebrow { color:#FFE58A !important; }
        .tp-close {
          background:rgba(255,255,255,.12) !important;
          border-color:rgba(255,255,255,.55) !important;
          color:#FFFFFF !important;
        }
        .tp-body { background:#FFFFFF !important; }
        .tp-intro { color:#526987 !important; }
        .tp-step-title { color:#082E70 !important; }
        .tp-step-number {
          background:#EAF2FF !important;
          color:#082E70 !important;
          border-color:#D6A51D !important;
        }
        .tp-divider { background:linear-gradient(90deg,#D6A51D,#D8E3F3) !important; }
        .tp-target {
          background:#F1F6FF !important;
          border:1px solid #D6A51D !important;
        }
        .tp-target-id { color:#082E70 !important; }
        .tp-target-name,.tp-meta { color:#526987 !important; }
        .tp-meta-value { color:#0D4A9B !important; }
        .tp-input-icon { color:#0D4A9B !important; }
        .tp-input,.tp-password {
          background:#FFFFFF !important;
          color:#102A56 !important;
          border:1px solid #B9CBE3 !important;
        }
        .tp-input::placeholder,.tp-password::placeholder { color:#8292A8 !important; }
        .tp-check {
          background:#082E70 !important;
          color:#FFFFFF !important;
          border-color:#D6A51D !important;
        }
        .tp-verified,.tp-promo-note {
          background:#F1F6FF !important;
          border-color:#D6A51D !important;
        }
        .tp-verified-name { color:#082E70 !important; }
        .tp-verified-id { color:#526987 !important; }
        .tp-packages .tp-package {
          background:linear-gradient(145deg,#FFFFFF 0%,#EEF4FF 100%) !important;
          border:1px solid #C7D7EB !important;
          color:#102A56 !important;
        }
        .tp-packages .tp-package.selected {
          background:linear-gradient(145deg,#FFFDF5 0%,#EAF2FF 100%) !important;
          border:2px solid #D6A51D !important;
          box-shadow:0 5px 18px rgba(8,46,112,.10) !important;
        }
        .tp-package-name { color:#526987 !important; }
        .tp-package-amount { color:#0D4A9B !important; }
        .tp-package-levels { color:#607493 !important; }
        .tp-package-state { color:#9A720A !important; }
        .tp-package-next,.tp-package.selected:after {
          background:#D6A51D !important;
          color:#082E70 !important;
        }
        .tp-balance {
          background:linear-gradient(110deg,#F1F6FF,#FFFFFF) !important;
          border-color:#D6A51D !important;
        }
        .tp-balance-icon {
          background:#E5EEFC !important;
          color:#0D4A9B !important;
        }
        .tp-balance-label { color:#102A56 !important; }
        .tp-balance-caption { color:#607493 !important; }
        .tp-balance-value { color:#082E70 !important; }
        .tp-short { color:#B45309 !important; }
        .tp-summary {
          background:#F5F8FE !important;
          border-color:#C7D7EB !important;
        }
        .tp-summary-row { color:#526987 !important; }
        .tp-summary-row strong { color:#102A56 !important; }
        .tp-summary-row.total { border-top-color:#C7D7EB !important; }
        .tp-summary-row.total strong { color:#0D4A9B !important; }
        .tp-payment-status { color:#9A720A !important; }
        .tp-footer {
          background:#F5F8FE !important;
          border-top:1px solid #D8E3F3 !important;
        }
        .tp-cancel {
          background:#FFFFFF !important;
          border:1px solid #B9CBE3 !important;
          color:#082E70 !important;
        }
        .tp-submit {
          background:linear-gradient(110deg,#F4D46A,#D6A51D) !important;
          border:1px solid #B18412 !important;
          color:#082E70 !important;
          box-shadow:0 5px 14px rgba(214,165,29,.20) !important;
        }
        .tp-inline-error { color:#B42318 !important; }

      `}</style>

      {!successModalOpen && (
        <div className="tp-overlay">
          <section className="tp-modal" role="dialog" aria-modal="true" aria-label="Activate a member package">
            <header className="tp-header">
              <div className="tp-heading">
                <div className="tp-logo"><Zap size={21}/></div>
                <div>
                  <div className="tp-eyebrow">ONPASSIVE GLOBAL · PACKAGE ACTIVATION</div>
                  <h2 className="tp-title">Activate a Member</h2>
                  <div className="tp-subtitle">Activate or upgrade a participation package using your Capital Wallet.</div>
                </div>
              </div>
              <button type="button" onClick={onClose} className="tp-close" aria-label="Close"><X size={17}/></button>
            </header>

            <main className="tp-body">
              <p className="tp-intro">Choose the member and the next eligible package. Package upgrades follow the configured sequence.</p>

              <section className="tp-step">
                <div className="tp-step-head"><span className="tp-step-number">01</span><span className="tp-step-title">Target member ID</span></div>
                {isPromoUser ? (
                  <div className="tp-promo-note"><ShieldCheck size={15} style={{display:"inline",verticalAlign:"middle",marginRight:7,color:"#D6A51D"}}/>System will automatically select an eligible ID for this activation.</div>
                ) : (
                  <>
                    <div className="tp-user-input-wrap">
                      <div className="tp-input-holder">
                        <span className="tp-input-icon"><User size={16}/></span>
                        <input type="number" placeholder="Enter member ID" value={userId} onChange={(e) => setUserId(e.target.value)} className="tp-input"/>
                      </div>
                      {!userInfo && userId.length > 0 && <button type="button" onClick={() => fetchUser(userId,true)} className="tp-check">Check ID</button>}
                    </div>
                    {userInfo && (
                      <div className="tp-verified">
                        <div className="tp-target-main"><span className="tp-dot"/><div><div className="tp-verified-name">{userInfo.userId} <span style={{color:"#607493",fontWeight:600}}>({userInfo.name})</span></div><div className="tp-verified-id">Member verified</div></div></div>
                        <div className="tp-target-package"><div className="tp-meta">Current package</div><div className="tp-meta-value">{highestPackage ? PACKAGES.find((pkg) => pkg.amount === highestPackage)?.name || "Active" : "Not activated"}</div></div>
                      </div>
                    )}
                    {!userInfo && userId.length > 0 && <div className="tp-inline-error">Checking member details…</div>}
                  </>
                )}
              </section>

              <div className="tp-divider"/>

              <section className="tp-step">
                <div className="tp-step-head"><span className="tp-step-number">02</span><span className="tp-step-title">Choose participation package</span></div>
                <div className="tp-packages">
                  {PACKAGES.map((pkg) => {
                    const isNext = isPromoUser || pkg.amount === nextPackageAmount;
                    const isPast = !isPromoUser && highestPackage >= pkg.amount;
                    const isUnavailable = !isPromoUser && !isNext;
                    return (
                      <button type="button" key={pkg.amount} onClick={() => setSelectedAmount(pkg.amount)} className={`tp-package ${selectedAmount === pkg.amount ? "selected" : ""}`} aria-pressed={selectedAmount === pkg.amount}>
                        {isNext && !isPromoUser && <span className="tp-package-next">NEXT</span>}
                        <span className="tp-package-name">{pkg.name} package</span>
                        <span className="tp-package-amount">${pkg.amount.toLocaleString("en-US")}</span>
                        <span className="tp-package-levels">{pkg.levels}</span>
                        <span className="tp-package-state">{isPromoUser ? "Available" : isPast ? "Completed" : isNext ? "Available" : "Locked"}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <div className="tp-divider"/>

              <section className="tp-step">
                <div className="tp-step-head"><span className="tp-step-number">03</span><span className="tp-step-title">Payment source · Capital wallet</span></div>
                <div className="tp-balance">
                  <div className="tp-balance-left">
                    <div className="tp-balance-icon"><Wallet size={20}/></div>
                    <div><div className="tp-balance-label">Capital wallet balance</div><div className="tp-balance-caption">Deposited USDT · BEP-20</div></div>
                  </div>
                  <div className="tp-balance-right">
                    <div className="tp-balance-value">{balanceText} <span style={{fontSize:10,color:"#D6A51D"}}>USDT</span></div>
                    {Number(walletBalance) < Number(selectedAmount) && <div className="tp-short">Short by ${money(selectedAmount - Number(walletBalance || 0))} USDT</div>}
                  </div>
                </div>

                <div className="tp-summary">
                  <div className="tp-summary-row"><span>Selected tier</span><strong>{selectedPackage?.name?.toUpperCase() || "PACKAGE"} PACKAGE</strong></div>
                  <div className="tp-summary-row"><span>Participation cost</span><strong>${money(selectedAmount)} USDT</strong></div>
                  <div className="tp-summary-row"><span>Direct sponsor bonus (10%)</span><strong style={{color:"#D6A51D"}}>+$ {money(selectedAmount * 0.1)} USDT</strong></div>
                  <div className="tp-summary-row"><span>International levels unlocked</span><strong>{selectedPackage?.levels || "—"}</strong></div>
                  <div className="tp-summary-row total"><span>Payment status</span><strong className="tp-payment-status">{!isPromoUser && !userInfo ? "Awaiting member ID" : !isPromoUser && isPackageCompleted ? "All packages completed" : !isPromoUser && !isCorrectPackage ? "Select the next package" : walletBalance === null ? "Loading balance…" : Number(walletBalance) < Number(selectedAmount) ? "Insufficient capital wallet balance" : "Ready for activation"}</strong></div>
                </div>
              </section>

              <section className="tp-password-area">
                <div className="tp-step-head"><span className="tp-step-number">04</span><span className="tp-step-title">Transaction password</span></div>
                <div className="tp-input-holder">
                  <span className="tp-input-icon"><Lock size={16}/></span>
                  <input type="password" placeholder="Enter transaction password" value={transactionPassword} onChange={(e) => setTransactionPassword(e.target.value)} autoComplete="new-password" className="tp-password"/>
                </div>
              </section>
            </main>

            <footer className="tp-footer">
              <button type="button" onClick={onClose} className="tp-btn tp-cancel">Cancel</button>
              <button type="button" onClick={handleTopUp} disabled={loading || (!isPromoUser && (!userInfo || isPackageCompleted || !isCorrectPackage))} className="tp-btn tp-submit">
                {loading ? <><LoaderCircle size={16} className="animate-spin"/> Processing…</> : <><Zap size={16}/> Activate {selectedPackage?.name || "Package"} · ${selectedAmount.toLocaleString("en-US")} <ArrowRight size={16}/></>}
              </button>
            </footer>
          </section>
        </div>
      )}

      <SuccessModal isOpen={successModalOpen} onClose={closeSuccess} type="topup" userId={successData.userId} userName={successData.name} amount={successData.amount} reward={0}/>
      <MessageModal isOpen={messageModal.open} onClose={() => setMessageModal({ ...messageModal, open: false })} title={messageModal.title} message={messageModal.message} type={messageModal.type}/>
    </>
  );
};

export default TopUpModal;
