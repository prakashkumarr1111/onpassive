
// // import React, {
// //   useState,
// //   useEffect,
// //   useCallback,
// //   useMemo
// // } from "react";

// // import api from "../../api/axios";
// // import SuccessModal from "./SuccessModal";
// // import MessageModal from "./MessageModal";
// // import { useAuth } from "../../context/AuthContext";
// // import {
// //   Wallet,
// //   Zap,
// //   Users,
// //   Trophy,
// //   X,
// //   UserCog,
// //   Eye,
// //   EyeOff,
// //   AlertTriangle,
// //   CheckCircle2,
// //   ShieldCheck,
// //   ArrowRight,
// //   Lock,
// //   LoaderCircle
// // } from "lucide-react";
// // import { Link } from "react-router-dom";

// // const money = (value) => (Number(value) || 0).toFixed(2);

// // const WithdrawalModal = ({ userId, onClose }) => {
// //   const { user: loggedInUser, token } = useAuth();
// //   const isLeader = loggedInUser?.role === "leader";

// //   const [loading, setLoading] = useState(false);
// //   const [showPassword, setShowPassword] = useState(false);

// //   const [balances, setBalances] = useState({
// //     walletBalance: 0,
// //     direct: 0,
// //     level: 0,
// //     roi: 0,
// //     totalDirectIncome: 0,
// //     totalLevelIncome: 0,
// //     totalRoiIncome: 0,
// //     isUserToppedUp: false
// //   });

// //   const [withdrawals, setWithdrawals] = useState({
// //     direct: "",
// //     level: "",
// //     roi: ""
// //   });

// //   const [transactionPassword, setTransactionPassword] = useState("");
// //   const [walletAddress, setWalletAddress] = useState("");
// //   const [isAddressMissing, setIsAddressMissing] = useState(false);

// //   const [confirmData, setConfirmData] = useState(null);
// //   const [successOpen, setSuccessOpen] = useState(false);

// //   const [successData, setSuccessData] = useState({
// //     userId: "",
// //     userName: "",
// //     amount: 0,
// //     source: ""
// //   });

// //   const [messageModal, setMessageModal] = useState({
// //     open: false,
// //     title: "",
// //     message: "",
// //     type: "info"
// //   });

// //   const showMessage = (title, message, type = "error") => {
// //     setMessageModal({
// //       open: true,
// //       title,
// //       message,
// //       type
// //     });
// //   };

// //   // ==========================================
// //   // FETCH WITHDRAWABLE INCOME
// //   // ==========================================

// //   const fetchData = useCallback(async () => {
// //     try {
// //       const [res, profileRes] = await Promise.all([
// //         api.get(`/wallet/withdrawable/${userId}`, {
// //           headers: {
// //             Authorization: `Bearer ${token}`
// //           }
// //         }),

// //         api.get(`/user/${userId}`, {
// //           headers: {
// //             Authorization: `Bearer ${token}`
// //           }
// //         })
// //       ]);

// //       const data = res.data || {};

// //       setBalances({
// //         walletBalance: Number(data.walletBalance) || 0,

// //         direct: Number(data.direct) || 0,
// //         level: Number(data.level) || 0,
// //         roi: Number(data.roi) || 0,

// //         totalDirectIncome: Number(data.totalDirectIncome) || 0,
// //         totalLevelIncome: Number(data.totalLevelIncome) || 0,
// //         totalRoiIncome: Number(data.totalRoiIncome) || 0,

// //         isUserToppedUp: Boolean(data.isUserToppedUp)
// //       });

// //       const profile = profileRes.data?.user || profileRes.data;

// //       if (profile) {
// //         const address = (profile.walletAddress || "").trim();

// //         setWalletAddress(address);
// //         setIsAddressMissing(!address);
// //       }
// //     } catch (err) {
// //       console.error("Withdrawal data error:", err);

// //       showMessage(
// //         "Loading Error",
// //         err.response?.data?.message ||
// //           "Unable to load withdrawal details.",
// //         "error"
// //       );
// //     }
// //   }, [userId, token]);

// //   useEffect(() => {
// //     fetchData();
// //   }, [fetchData]);

// //   // ==========================================
// //   // AVAILABLE BALANCES
// //   // ==========================================

// //   const totalAvailableToWithdraw =
// //     balances.direct +
// //     balances.level +
// //     balances.roi;

// //   const hasMainIncome = totalAvailableToWithdraw > 0;

// //   const totalEnteredAmount = useMemo(() => {
// //     return (
// //       (Number(withdrawals.direct) || 0) +
// //       (Number(withdrawals.level) || 0) +
// //       (Number(withdrawals.roi) || 0)
// //     );
// //   }, [withdrawals]);

// //   // ==========================================
// //   // INPUT HANDLER
// //   // ==========================================

// //   const handleInputChange = (event, source) => {
// //     const value = event.target.value;

// //     if (value === "" || /^\d*\.?\d{0,2}$/.test(value)) {
// //       setWithdrawals((previous) => ({
// //         ...previous,
// //         [source]: value
// //       }));
// //     }
// //   };

// //   // ==========================================
// //   // BUILD WITHDRAWAL ITEMS
// //   // ==========================================

// //   const buildWithdrawalItems = () => {
// //     const sources = [
// //       {
// //         source: "direct",
// //         amount: withdrawals.direct,
// //         available: balances.direct,
// //         label: "Direct Income"
// //       },
// //       {
// //         source: "level",
// //         amount: withdrawals.level,
// //         available: balances.level,
// //         label: "Level Income"
// //       },
// //       {
// //         source: "roi",
// //         amount: withdrawals.roi,
// //         available: balances.roi,
// //         label: "ROI Income"
// //       }
// //     ];

// //     const items = [];

// //     for (const item of sources) {
// //       const requested = Number(item.amount) || 0;

// //       if (!Number.isFinite(requested) || requested < 0) {
// //         throw new Error(`Invalid amount in ${item.label}.`);
// //       }

// //       if (requested > item.available) {
// //         throw new Error(`Insufficient balance in ${item.label}.`);
// //       }

// //       if (requested > 0) {
// //         items.push({
// //           source: item.source,
// //           amount: requested
// //         });
// //       }
// //     }

// //     return items;
// //   };

// //   // ==========================================
// //   // DRY RUN / PRE WITHDRAW CHECK
// //   // ==========================================

// //   const handlePreWithdrawCheck = async () => {
// //     if (loading) return;

// //     if (isLeader) {
// //       return showMessage(
// //         "Action Denied",
// //         "Leaders cannot withdraw funds directly from here.",
// //         "warning"
// //       );
// //     }

// //     if (!balances.isUserToppedUp) {
// //       return showMessage(
// //         "Top-up Required",
// //         "You must activate your package before withdrawing funds.",
// //         "warning"
// //       );
// //     }

// //     if (isAddressMissing || !walletAddress.trim()) {
// //       return showMessage(
// //         "Address Missing",
// //         "Please set your withdrawal address in your Profile first.",
// //         "warning"
// //       );
// //     }

// //     if (!transactionPassword.trim()) {
// //       return showMessage(
// //         "Password Required",
// //         "Please enter your transaction password.",
// //         "warning"
// //       );
// //     }

// //     try {
// //       const items = buildWithdrawalItems();

// //       const totalRequested = items.reduce(
// //         (sum, item) => sum + Number(item.amount),
// //         0
// //       );

// //       if (totalRequested <= 0) {
// //         return showMessage(
// //           "Amount Required",
// //           "Please enter an amount to withdraw.",
// //           "warning"
// //         );
// //       }

// //       if (totalRequested < 10) {
// //         return showMessage(
// //           "Minimum Withdrawal",
// //           "Minimum total withdrawal amount is $10.",
// //           "warning"
// //         );
// //       }

// //       setLoading(true);

// //       const response = await api.post(
// //         "/wallet/withdraw",
// //         {
// //           transactionPassword,
// //           items,
// //           dryRun: true
// //         },
// //         {
// //           headers: {
// //             Authorization: `Bearer ${token}`
// //           }
// //         }
// //       );

// //       const report = response.data?.report;

// //       if (!report) {
// //         throw new Error(
// //           "Withdrawal calculation response is invalid."
// //         );
// //       }

// //       setConfirmData({
// //         items,

// //         totalRequested:
// //           Number(report.totalRequested) || totalRequested,

// //         totalFeeDeducted:
// //           Number(report.totalFeeDeducted) || 0,

// //         expectedUSDT:
// //           Number(report.totalNetUSDT) || 0,

// //         expectedTopup:
// //           Number(report.totalToTopupWallet) || 0,

// //         sources: items.map((item) => {
// //           if (item.source === "direct") return "Direct Income";
// //           if (item.source === "level") return "Level Income";
// //           if (item.source === "roi") return "ROI Income";
// //           return item.source;
// //         }).join(", ")
// //       });

// //     } catch (err) {
// //       console.error("Withdrawal validation error:", err);

// //       showMessage(
// //         "Validation Error",
// //         err.response?.data?.message ||
// //           err.message ||
// //           "Withdrawal calculation failed.",
// //         "error"
// //       );
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // ==========================================
// //   // FINAL WITHDRAWAL SUBMIT
// //   // ==========================================

// //   const proceedWithdrawal = async () => {
// //     if (!confirmData || loading) return;

// //     try {
// //       setLoading(true);

// //       const response = await api.post(
// //         "/wallet/withdraw",
// //         {
// //           transactionPassword,
// //           items: confirmData.items,
// //           dryRun: false
// //         },
// //         {
// //           headers: {
// //             Authorization: `Bearer ${token}`
// //           }
// //         }
// //       );

// //       setSuccessData({
// //         userId:
// //           userId ||
// //           loggedInUser?.userId ||
// //           response.data?.userId ||
// //           "",

// //         userName:
// //           loggedInUser?.name ||
// //           response.data?.displayName ||
// //           response.data?.name ||
// //           "User",

// //         amount: Number(confirmData.totalRequested) || 0,

// //         source: "Withdrawal"
// //       });

// //       setConfirmData(null);
// //       setSuccessOpen(true);

// //       setWithdrawals({
// //         direct: "",
// //         level: "",
// //         roi: ""
// //       });

// //       setTransactionPassword("");

// //       await fetchData();

// //     } catch (err) {
// //       console.error("Withdrawal submit error:", err);

// //       setConfirmData(null);

// //       showMessage(
// //         "Withdrawal Error",
// //         err.response?.data?.message ||
// //           err.message ||
// //           "Withdrawal failed.",
// //         "error"
// //       );

// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const closeSuccess = () => {
// //     setSuccessOpen(false);
// //     onClose();
// //   };

// //   // ==========================================
// //   // INCOME CARDS
// //   // ==========================================

// //   const incomeCards = [
// //     {
// //       key: "direct",
// //       title: "Direct Income",
// //       icon: <Zap size={17} />,
// //       color: "#b88922",
// //       balance: balances.direct
// //     },
// //     {
// //       key: "level",
// //       title: "Level Income",
// //       icon: <Users size={17} />,
// //       color: "#2876b8",
// //       balance: balances.level
// //     },
// //     {
// //       key: "roi",
// //       title: "ROI Income",
// //       icon: <Trophy size={17} />,
// //       color: "#16803d",
// //       balance: balances.roi
// //     }
// //   ];

// //   return (
// //     <>
// //       <style>{`
// //         .hp-withdraw-overlay {
// //           position: fixed;
// //           inset: 0;
// //           z-index: 1000;
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           padding: 12px;
// //           overflow-y: auto;
// //           background: rgba(5,25,15,.68);
// //           backdrop-filter: blur(5px);
// //           font-family: Inter,Arial,sans-serif;
// //         }

// //         .hp-withdraw-overlay * {
// //           box-sizing: border-box;
// //         }

// //         .hp-withdraw-modal {
// //           width: 100%;
// //           max-width: 500px;
// //           max-height: 94vh;
// //           display: flex;
// //           flex-direction: column;
// //           overflow: hidden;
// //           border: 1px solid #dce9dc;
// //           border-radius: 18px;
// //           background: white;
// //           box-shadow: 0 22px 65px #0003;
// //         }

// //         .hp-withdraw-header {
// //           display: flex;
// //           align-items: center;
// //           justify-content: space-between;
// //           padding: 13px 16px;
// //           border-bottom: 3px solid #e3bd50;
// //           background: linear-gradient(110deg,#07552e,#087b43);
// //           flex-shrink: 0;
// //         }

// //         .hp-withdraw-heading {
// //           display: flex;
// //           align-items: center;
// //           gap: 10px;
// //         }

// //         .hp-withdraw-icon {
// //           display: grid;
// //           place-items: center;
// //           width: 38px;
// //           height: 38px;
// //           border-radius: 11px;
// //           background: #ffffff15;
// //           color: #ffdf78;
// //         }

// //         .hp-withdraw-title {
// //           margin: 0;
// //           color: white;
// //           font-size: 14px;
// //           font-weight: 950;
// //         }

// //         .hp-withdraw-subtitle {
// //           margin-top: 3px;
// //           color: #d5ead9;
// //           font-size: 9px;
// //           text-transform: uppercase;
// //         }

// //         .hp-withdraw-close {
// //           display: grid;
// //           place-items: center;
// //           width: 32px;
// //           height: 32px;
// //           border: 1px solid #ffffff35;
// //           border-radius: 9px;
// //           background: #ffffff12;
// //           color: white;
// //           cursor: pointer;
// //         }

// //         .hp-withdraw-body {
// //           flex: 1;
// //           min-height: 0;
// //           padding: 14px;
// //           overflow-y: auto;
// //           background: white;
// //         }

// //         .hp-withdraw-summary {
// //           padding: 15px;
// //           border: 1px solid #d4e8d1;
// //           border-radius: 13px;
// //           background: linear-gradient(115deg,#eff9ed,#fbfcf5);
// //         }

// //         .hp-withdraw-summary-label {
// //           color: #56805d;
// //           font-size: 9px;
// //           font-weight: 950;
// //           text-transform: uppercase;
// //         }

// //         .hp-withdraw-summary-amount {
// //           margin-top: 5px;
// //           color: #08783f;
// //           font-family: monospace;
// //           font-size: 27px;
// //           font-weight: 950;
// //         }

// //         .hp-withdraw-summary-note {
// //           margin-top: 4px;
// //           color: #78917d;
// //           font-size: 9px;
// //           line-height: 1.5;
// //         }

// //         .hp-withdraw-section-title {
// //           display: flex;
// //           align-items: center;
// //           gap: 7px;
// //           margin: 17px 0 9px;
// //           color: #244a31;
// //           font-size: 10px;
// //           font-weight: 950;
// //           letter-spacing: .7px;
// //           text-transform: uppercase;
// //         }

// //         .hp-withdraw-income-card {
// //           margin-bottom: 9px;
// //           padding: 11px;
// //           border: 1px solid #e1eae0;
// //           border-radius: 11px;
// //           background: #fbfdf9;
// //         }

// //         .hp-withdraw-income-head {
// //           display: flex;
// //           align-items: center;
// //           justify-content: space-between;
// //           gap: 8px;
// //           margin-bottom: 9px;
// //         }

// //         .hp-withdraw-income-name {
// //           display: flex;
// //           align-items: center;
// //           gap: 7px;
// //           color: #31543a;
// //           font-size: 10px;
// //           font-weight: 950;
// //           text-transform: uppercase;
// //         }

// //         .hp-withdraw-available {
// //           color: #08783f;
// //           font-family: monospace;
// //           font-size: 12px;
// //           font-weight: 950;
// //         }

// //         .hp-withdraw-input-row {
// //           display: flex;
// //           align-items: center;
// //           gap: 8px;
// //         }

// //         .hp-withdraw-input-label {
// //           color: #819083;
// //           font-size: 8px;
// //           font-weight: 850;
// //           white-space: nowrap;
// //         }

// //         .hp-withdraw-amount-input {
// //           width: 100%;
// //           min-width: 0;
// //           height: 38px;
// //           padding: 0 10px;
// //           border: 1px solid #dce8dc;
// //           border-radius: 8px;
// //           outline: none;
// //           background: white;
// //           color: #21482f;
// //           font-family: monospace;
// //           font-size: 12px;
// //           font-weight: 850;
// //         }

// //         .hp-withdraw-amount-input:focus {
// //           border-color: #0b8748;
// //           box-shadow: 0 0 0 3px #08783f12;
// //         }

// //         .hp-withdraw-amount-input:disabled {
// //           background: #f0f2ef;
// //           cursor: not-allowed;
// //         }

// //         .hp-withdraw-total {
// //           display: flex;
// //           align-items: center;
// //           justify-content: space-between;
// //           gap: 10px;
// //           margin-top: 12px;
// //           padding: 12px;
// //           border: 1px solid #e5d59d;
// //           border-radius: 10px;
// //           background: #fff9e9;
// //         }

// //         .hp-withdraw-total-label {
// //           color: #85671e;
// //           font-size: 9px;
// //           font-weight: 950;
// //           text-transform: uppercase;
// //         }

// //         .hp-withdraw-total-value {
// //           color: #88651b;
// //           font-family: monospace;
// //           font-size: 18px;
// //           font-weight: 950;
// //         }

// //         .hp-withdraw-security {
// //           margin-top: 13px;
// //           padding: 11px;
// //           border: 1px solid #e0e9df;
// //           border-radius: 10px;
// //           background: #f8fbf7;
// //         }

// //         .hp-withdraw-label {
// //           display: block;
// //           margin-bottom: 7px;
// //           color: #526b59;
// //           font-size: 9px;
// //           font-weight: 950;
// //           text-transform: uppercase;
// //         }

// //         .hp-withdraw-password-wrap {
// //           position: relative;
// //         }

// //         .hp-withdraw-password {
// //           width: 100%;
// //           height: 41px;
// //           padding: 0 42px 0 36px;
// //           border: 1px solid #dce8dc;
// //           border-radius: 9px;
// //           outline: none;
// //           background: white;
// //           color: #21482f;
// //           font-family: monospace;
// //           font-size: 11px;
// //         }

// //         .hp-withdraw-password-icon {
// //           position: absolute;
// //           top: 50%;
// //           left: 11px;
// //           display: flex;
// //           color: #829586;
// //           transform: translateY(-50%);
// //         }

// //         .hp-withdraw-eye {
// //           position: absolute;
// //           top: 50%;
// //           right: 10px;
// //           display: flex;
// //           border: 0;
// //           background: transparent;
// //           color: #829586;
// //           cursor: pointer;
// //           transform: translateY(-50%);
// //         }

// //         .hp-withdraw-address,
// //         .hp-withdraw-warning {
// //           margin-top: 11px;
// //           padding: 11px;
// //           border: 1px solid #dce9dc;
// //           border-radius: 10px;
// //           background: #f8fbf7;
// //           color: #31543a;
// //           font-size: 10px;
// //         }

// //         .hp-withdraw-address-value {
// //           margin-top: 5px;
// //           overflow-wrap: anywhere;
// //           font-family: monospace;
// //           font-size: 10px;
// //           font-weight: 850;
// //         }

// //         .hp-withdraw-warning {
// //           display: flex;
// //           align-items: center;
// //           justify-content: space-between;
// //           gap: 10px;
// //           border-color: #f1cccc;
// //           background: #fff5f4;
// //           color: #a63d3d;
// //         }

// //         .hp-withdraw-profile-link {
// //           display: inline-flex;
// //           align-items: center;
// //           gap: 5px;
// //           padding: 7px 9px;
// //           border-radius: 8px;
// //           background: #b63c36;
// //           color: white;
// //           font-size: 9px;
// //           font-weight: 950;
// //           text-decoration: none;
// //         }

// //         .hp-withdraw-footer,
// //         .hp-withdraw-confirm-actions {
// //           display: flex;
// //           gap: 9px;
// //           padding: 12px 14px;
// //           border-top: 1px solid #e5eee4;
// //           background: #f8fbf7;
// //           flex-shrink: 0;
// //         }

// //         .hp-withdraw-btn {
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           gap: 7px;
// //           min-height: 42px;
// //           border-radius: 9px;
// //           font-size: 10px;
// //           font-weight: 950;
// //           text-transform: uppercase;
// //           cursor: pointer;
// //         }

// //         .hp-withdraw-btn-cancel {
// //           width: 34%;
// //           border: 1px solid #dce5dc;
// //           background: white;
// //           color: #65776a;
// //         }

// //         .hp-withdraw-btn-submit {
// //           flex: 1;
// //           border: 1px solid #d7b84e;
// //           background: linear-gradient(105deg,#087b43,#07552e);
// //           color: white;
// //         }

// //         .hp-withdraw-btn-submit:disabled {
// //           background: #e8eee8;
// //           color: #92a095;
// //           cursor: not-allowed;
// //         }

// //         .hp-withdraw-confirm {
// //           padding: 18px;
// //           overflow-y: auto;
// //           text-align: center;
// //           background: white;
// //         }

// //         .hp-withdraw-confirm-icon {
// //           display: grid;
// //           place-items: center;
// //           width: 56px;
// //           height: 56px;
// //           margin: 0 auto 11px;
// //           border-radius: 50%;
// //           background: #fff7df;
// //           color: #aa811e;
// //         }

// //         .hp-withdraw-confirm-title {
// //           margin: 0;
// //           color: #17472a;
// //           font-size: 19px;
// //           font-weight: 950;
// //         }

// //         .hp-withdraw-confirm-desc {
// //           margin: 7px auto 15px;
// //           max-width: 300px;
// //           color: #7d8c80;
// //           font-size: 10px;
// //           line-height: 1.6;
// //         }

// //         .hp-withdraw-report {
// //           padding: 13px;
// //           border: 1px solid #e0e9df;
// //           border-radius: 12px;
// //           background: #f9fcf8;
// //           text-align: left;
// //         }

// //         .hp-withdraw-report-row {
// //           display: flex;
// //           justify-content: space-between;
// //           gap: 10px;
// //           padding: 10px 0;
// //           border-bottom: 1px solid #e7eee5;
// //         }

// //         .hp-withdraw-report-row:last-child {
// //           border-bottom: 0;
// //         }

// //         .hp-withdraw-report-label {
// //           color: #718174;
// //           font-size: 9px;
// //           font-weight: 850;
// //           text-transform: uppercase;
// //         }

// //         .hp-withdraw-report-value {
// //           color: #244a31;
// //           font-family: monospace;
// //           font-size: 12px;
// //           font-weight: 950;
// //           text-align: right;
// //         }

// //         .hp-withdraw-confirm-actions button {
// //           flex: 1;
// //         }

// //         @media(max-width:420px) {
// //           .hp-withdraw-overlay {
// //             padding: 8px;
// //           }

// //           .hp-withdraw-modal {
// //             max-height: 96vh;
// //           }

// //           .hp-withdraw-body {
// //             padding: 11px;
// //           }
// //         }
// //       `}</style>

// //       {!successOpen && (
// //         <div className="hp-withdraw-overlay">
// //           <div className="hp-withdraw-modal">

// //             <div className="hp-withdraw-header">
// //               <div className="hp-withdraw-heading">
// //                 <div className="hp-withdraw-icon">
// //                   <Wallet size={19} />
// //                 </div>

// //                 <div>
// //                   <h2 className="hp-withdraw-title">
// //                     Withdraw Funds
// //                   </h2>

// //                   <div className="hp-withdraw-subtitle">
// //                     Wallet Withdrawal
// //                   </div>
// //                 </div>
// //               </div>

// //               <button
// //                 type="button"
// //                 onClick={() =>
// //                   confirmData ? setConfirmData(null) : onClose()
// //                 }
// //                 className="hp-withdraw-close"
// //                 aria-label="Close"
// //                 disabled={loading}
// //               >
// //                 <X size={17} />
// //               </button>
// //             </div>

// //             {confirmData ? (
// //               <div className="hp-withdraw-confirm">

// //                 <div className="hp-withdraw-confirm-icon">
// //                   <AlertTriangle size={27} />
// //                 </div>

// //                 <h3 className="hp-withdraw-confirm-title">
// //                   Review Withdrawal
// //                 </h3>

// //                 <p className="hp-withdraw-confirm-desc">
// //                   Please review your withdrawal details carefully
// //                   before confirming the transaction.
// //                 </p>

// //                 <div className="hp-withdraw-report">

// //                   <div className="hp-withdraw-report-row">
// //                     <span className="hp-withdraw-report-label">
// //                       Requested Amount
// //                     </span>

// //                     <span className="hp-withdraw-report-value">
// //                       ${money(confirmData.totalRequested)}
// //                     </span>
// //                   </div>

// //                   <div className="hp-withdraw-report-row">
// //                     <span className="hp-withdraw-report-label">
// //                       Processing Fee (10%)
// //                     </span>

// //                     <span
// //                       className="hp-withdraw-report-value"
// //                       style={{ color: "#c44c4c" }}
// //                     >
// //                       -${money(confirmData.totalFeeDeducted)}
// //                     </span>
// //                   </div>

// //                   <div className="hp-withdraw-report-row">
// //                     <span className="hp-withdraw-report-label">
// //                       Withdrawal Request (50%)
// //                     </span>

// //                     <span
// //                       className="hp-withdraw-report-value"
// //                       style={{ color: "#08783f" }}
// //                     >
// //                       ${money(confirmData.expectedUSDT)}
// //                     </span>
// //                   </div>

// //                   <div className="hp-withdraw-report-row">
// //                     <span className="hp-withdraw-report-label">
// //                       Wallet Balance (50%)
// //                     </span>

// //                     <span
// //                       className="hp-withdraw-report-value"
// //                       style={{ color: "#8060bb" }}
// //                     >
// //                       ${money(confirmData.expectedTopup)}
// //                     </span>
// //                   </div>

// //                   <div className="hp-withdraw-report-row">
// //                     <span className="hp-withdraw-report-label">
// //                       Selected Sources
// //                     </span>

// //                     <span className="hp-withdraw-report-value">
// //                       {confirmData.sources}
// //                     </span>
// //                   </div>

// //                 </div>

// //                 <div className="hp-withdraw-confirm-actions">

// //                   <button
// //                     type="button"
// //                     onClick={() => setConfirmData(null)}
// //                     disabled={loading}
// //                     className="hp-withdraw-btn hp-withdraw-btn-cancel"
// //                   >
// //                     Cancel
// //                   </button>

// //                   <button
// //                     type="button"
// //                     onClick={proceedWithdrawal}
// //                     disabled={loading}
// //                     className="hp-withdraw-btn hp-withdraw-btn-submit"
// //                   >
// //                     {loading ? (
// //                       <>
// //                         <LoaderCircle size={15} />
// //                         Processing
// //                       </>
// //                     ) : (
// //                       <>
// //                         <CheckCircle2 size={15} />
// //                         Confirm
// //                       </>
// //                     )}
// //                   </button>

// //                 </div>
// //               </div>
// //             ) : (
// //               <>
// //                 <div className="hp-withdraw-body">

// //                   <div className="hp-withdraw-summary">
// //                     <div className="hp-withdraw-summary-label">
// //                       Total Withdrawable Balance
// //                     </div>

// //                     <div className="hp-withdraw-summary-amount">
// //                       ${money(totalAvailableToWithdraw)}
// //                     </div>

// //                     <div className="hp-withdraw-summary-note">
// //                       Includes available Direct Income, Level Income
// //                       and ROI Income balances.
// //                     </div>
// //                   </div>

// //                   {isAddressMissing ? (
// //                     <div className="hp-withdraw-warning">
// //                       <span>
// //                         Withdrawal address missing. Please set your
// //                         address in your Profile first.
// //                       </span>

// //                       <Link
// //                         to="/profile"
// //                         onClick={onClose}
// //                         className="hp-withdraw-profile-link"
// //                       >
// //                         <UserCog size={12} />
// //                         Profile
// //                       </Link>
// //                     </div>
// //                   ) : (
// //                     <div className="hp-withdraw-address">
// //                       <div>
// //                         <ShieldCheck
// //                           size={12}
// //                           style={{
// //                             display: "inline",
// //                             marginRight: 5,
// //                             verticalAlign: "middle"
// //                           }}
// //                         />
// //                         Your Saved Address
// //                       </div>

// //                       <div className="hp-withdraw-address-value">
// //                         {walletAddress}
// //                       </div>
// //                     </div>
// //                   )}

// //                   <div className="hp-withdraw-section-title">
// //                     <Wallet size={14} />
// //                     Income Sources
// //                   </div>

// //                   {isLeader ? (
// //                     <div className="hp-withdraw-warning">
// //                       Leaders cannot withdraw funds directly from here.
// //                     </div>
// //                   ) : (
// //                     <>
// //                       {incomeCards.map((income) => (
// //                         <div
// //                           key={income.key}
// //                           className="hp-withdraw-income-card"
// //                         >
// //                           <div className="hp-withdraw-income-head">

// //                             <div className="hp-withdraw-income-name">
// //                               <span style={{ color: income.color }}>
// //                                 {income.icon}
// //                               </span>

// //                               {income.title}
// //                             </div>

// //                             <div className="hp-withdraw-available">
// //                               ${money(income.balance)}
// //                             </div>

// //                           </div>

// //                           <div className="hp-withdraw-input-row">

// //                             <span className="hp-withdraw-input-label">
// //                               WITHDRAW $
// //                             </span>

// //                             <input
// //                               type="number"
// //                               min="0"
// //                               max={income.balance}
// //                               step="0.01"
// //                               placeholder="Enter amount"
// //                               className="hp-withdraw-amount-input"
// //                               value={withdrawals[income.key]}
// //                               onChange={(event) =>
// //                                 handleInputChange(event, income.key)
// //                               }
// //                               disabled={loading}
// //                             />

// //                           </div>
// //                         </div>
// //                       ))}

// //                       {!hasMainIncome && (
// //                         <div
// //                           className="hp-withdraw-warning"
// //                           style={{
// //                             justifyContent: "center",
// //                             textAlign: "center"
// //                           }}
// //                         >
// //                           No withdrawable income is currently available.
// //                         </div>
// //                       )}

// //                       <div className="hp-withdraw-total">
// //                         <div className="hp-withdraw-total-label">
// //                           Total Entered Amount
// //                         </div>

// //                         <div className="hp-withdraw-total-value">
// //                           ${money(totalEnteredAmount)}
// //                         </div>
// //                       </div>

// //                       <div
// //                         style={{
// //                           display: "flex",
// //                           alignItems: "center",
// //                           gap: 10,
// //                           padding: 13,
// //                           marginTop: 10,
// //                           marginBottom: 14,
// //                           border: "1px solid #cdebd5",
// //                           borderRadius: 12,
// //                           background: "linear-gradient(135deg,#f0fdf4,#fffbeb)",
// //                           color: "#456b50",
// //                           fontSize: 13,
// //                           fontWeight: 600
// //                         }}
// //                       >
// //                         <span style={{ color: "#16803d" }}>ⓘ</span>

// //                         <span>
// //                           Minimum withdrawal amount is{" "}
// //                           <strong>$10</strong>
// //                         </span>
// //                       </div>

// //                       <div className="hp-withdraw-security">

// //                         <label className="hp-withdraw-label">
// //                           <Lock
// //                             size={11}
// //                             style={{
// //                               display: "inline",
// //                               marginRight: 5,
// //                               verticalAlign: "middle"
// //                             }}
// //                           />
// //                           Transaction Password
// //                         </label>

// //                         <div className="hp-withdraw-password-wrap">

// //                           <span className="hp-withdraw-password-icon">
// //                             <Lock size={15} />
// //                           </span>

// //                           <input
// //                             type={showPassword ? "text" : "password"}
// //                             autoComplete="new-password"
// //                             placeholder="Enter Transaction Password"
// //                             className="hp-withdraw-password"
// //                             value={transactionPassword}
// //                             onChange={(event) =>
// //                               setTransactionPassword(event.target.value)
// //                             }
// //                             disabled={loading}
// //                           />

// //                           <button
// //                             type="button"
// //                             onClick={() =>
// //                               setShowPassword((previous) => !previous)
// //                             }
// //                             className="hp-withdraw-eye"
// //                             aria-label={
// //                               showPassword
// //                                 ? "Hide password"
// //                                 : "Show password"
// //                             }
// //                           >
// //                             {showPassword ? (
// //                               <EyeOff size={16} />
// //                             ) : (
// //                               <Eye size={16} />
// //                             )}
// //                           </button>

// //                         </div>
// //                       </div>
// //                     </>
// //                   )}
// //                 </div>

// //                 <div className="hp-withdraw-footer">

// //                   {isLeader ? (
// //                     <button
// //                       type="button"
// //                       onClick={onClose}
// //                       className="hp-withdraw-btn hp-withdraw-btn-cancel"
// //                       style={{ width: "100%" }}
// //                     >
// //                       Cancel
// //                     </button>
// //                   ) : (
// //                     <>
// //                       <button
// //                         type="button"
// //                         onClick={onClose}
// //                         className="hp-withdraw-btn hp-withdraw-btn-cancel"
// //                         disabled={loading}
// //                       >
// //                         Cancel
// //                       </button>

// //                       <button
// //                         type="button"
// //                         onClick={handlePreWithdrawCheck}
// //                         disabled={loading}
// //                         className="hp-withdraw-btn hp-withdraw-btn-submit"
// //                       >
// //                         {loading ? (
// //                           <>
// //                             <LoaderCircle size={15} />
// //                             Checking...
// //                           </>
// //                         ) : (
// //                           <>
// //                             Withdraw Funds
// //                             <ArrowRight size={15} />
// //                           </>
// //                         )}
// //                       </button>
// //                     </>
// //                   )}

// //                 </div>
// //               </>
// //             )}
// //           </div>
// //         </div>
// //       )}

// //       {successOpen && (
// //         <SuccessModal
// //           isOpen={successOpen}
// //           onClose={closeSuccess}
// //           type="withdrawal"
// //           userId={successData.userId}
// //           userName={successData.userName}
// //           amount={successData.amount}
// //           source={successData.source}
// //         />
// //       )}

// //       {messageModal.open && (
// //         <MessageModal
// //           isOpen={messageModal.open}
// //           title={messageModal.title}
// //           message={messageModal.message}
// //           type={messageModal.type}
// //           onClose={() =>
// //             setMessageModal((previous) => ({
// //               ...previous,
// //               open: false
// //             }))
// //           }
// //         />
// //       )}
// //     </>
// //   );
// // };

// // export default WithdrawalModal;




// import React, {
//   useState,
//   useEffect,
//   useCallback,
//   useMemo
// } from "react";

// import api from "../../api/axios";
// import SuccessModal from "./SuccessModal";
// import MessageModal from "./MessageModal";
// import { useAuth } from "../../context/AuthContext";
// import {
//   Wallet,
//   Zap,
//   Users,
//   Trophy,
//   X,
//   UserCog,
//   Eye,
//   EyeOff,
//   AlertTriangle,
//   CheckCircle2,
//   ShieldCheck,
//   ArrowRight,
//   Lock,
//   LoaderCircle
// } from "lucide-react";
// import { Link } from "react-router-dom";

// const money = (value) => (Number(value) || 0).toFixed(2);

// const WithdrawalModal = ({ userId, onClose }) => {
//   const { user: loggedInUser, token } = useAuth();
//   const isLeader = loggedInUser?.role === "leader";

//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);

//   const [balances, setBalances] = useState({
//     walletBalance: 0,
//     direct: 0,
//     level: 0,
//     roi: 0,
//     totalDirectIncome: 0,
//     totalLevelIncome: 0,
//     totalRoiIncome: 0,
//     isUserToppedUp: false
//   });

//   const [withdrawals, setWithdrawals] = useState({
//     direct: "",
//     level: "",
//     roi: ""
//   });

//   const [transactionPassword, setTransactionPassword] = useState("");
//   const [walletAddress, setWalletAddress] = useState("");
//   const [isAddressMissing, setIsAddressMissing] = useState(false);

//   const [confirmData, setConfirmData] = useState(null);
//   const [successOpen, setSuccessOpen] = useState(false);

//   const [successData, setSuccessData] = useState({
//     userId: "",
//     userName: "",
//     amount: 0,
//     source: ""
//   });

//   const [messageModal, setMessageModal] = useState({
//     open: false,
//     title: "",
//     message: "",
//     type: "info"
//   });

//   const showMessage = (title, message, type = "error") => {
//     setMessageModal({
//       open: true,
//       title,
//       message,
//       type
//     });
//   };

//   // ==========================================
//   // FETCH WITHDRAWABLE INCOME
//   // ==========================================

//   const fetchData = useCallback(async () => {
//     try {
//       const [res, profileRes] = await Promise.all([
//         api.get(`/wallet/withdrawable/${userId}`, {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         }),

//         api.get(`/user/${userId}`, {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         })
//       ]);

//       const data = res.data || {};

//       setBalances({
//         walletBalance: Number(data.walletBalance) || 0,

//         direct: Number(data.direct) || 0,
//         level: Number(data.level) || 0,
//         roi: Number(data.roi) || 0,

//         totalDirectIncome: Number(data.totalDirectIncome) || 0,
//         totalLevelIncome: Number(data.totalLevelIncome) || 0,
//         totalRoiIncome: Number(data.totalRoiIncome) || 0,

//         isUserToppedUp: Boolean(data.isUserToppedUp)
//       });

//       const profile = profileRes.data?.user || profileRes.data;

//       if (profile) {
//         const address = (profile.walletAddress || "").trim();

//         setWalletAddress(address);
//         setIsAddressMissing(!address);
//       }
//     } catch (err) {
//       console.error("Withdrawal data error:", err);

//       showMessage(
//         "Loading Error",
//         err.response?.data?.message ||
//           "Unable to load withdrawal details.",
//         "error"
//       );
//     }
//   }, [userId, token]);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   // ==========================================
//   // AVAILABLE BALANCES
//   // ==========================================

//   const totalAvailableToWithdraw =
//     balances.direct +
//     balances.level +
//     balances.roi;

//   const hasMainIncome = totalAvailableToWithdraw > 0;

//   const totalEnteredAmount = useMemo(() => {
//     return (
//       (Number(withdrawals.direct) || 0) +
//       (Number(withdrawals.level) || 0) +
//       (Number(withdrawals.roi) || 0)
//     );
//   }, [withdrawals]);

//   // ==========================================
//   // INPUT HANDLER
//   // ==========================================

//   const handleInputChange = (event, source) => {
//     const value = event.target.value;

//     if (value === "" || /^\d*\.?\d{0,2}$/.test(value)) {
//       setWithdrawals((previous) => ({
//         ...previous,
//         [source]: value
//       }));
//     }
//   };

//   // ==========================================
//   // BUILD WITHDRAWAL ITEMS
//   // ==========================================

//   const buildWithdrawalItems = () => {
//     const sources = [
//       {
//         source: "direct",
//         amount: withdrawals.direct,
//         available: balances.direct,
//         label: "Direct Income"
//       },
//       {
//         source: "level",
//         amount: withdrawals.level,
//         available: balances.level,
//         label: "Level Income"
//       },
//       {
//         source: "roi",
//         amount: withdrawals.roi,
//         available: balances.roi,
//         label: "ROI Income"
//       }
//     ];

//     const items = [];

//     for (const item of sources) {
//       const requested = Number(item.amount) || 0;

//       if (!Number.isFinite(requested) || requested < 0) {
//         throw new Error(`Invalid amount in ${item.label}.`);
//       }

//       if (requested > item.available) {
//         throw new Error(`Insufficient balance in ${item.label}.`);
//       }

//       if (requested > 0) {
//         items.push({
//           source: item.source,
//           amount: requested
//         });
//       }
//     }

//     return items;
//   };

//   // ==========================================
//   // DRY RUN / PRE WITHDRAW CHECK
//   // ==========================================

//   const handlePreWithdrawCheck = async () => {
//     if (loading) return;

//     if (isLeader) {
//       return showMessage(
//         "Action Denied",
//         "Leaders cannot withdraw funds directly from here.",
//         "warning"
//       );
//     }

//     if (!balances.isUserToppedUp) {
//       return showMessage(
//         "Top-up Required",
//         "You must activate your package before withdrawing funds.",
//         "warning"
//       );
//     }

//     if (isAddressMissing || !walletAddress.trim()) {
//       return showMessage(
//         "Address Missing",
//         "Please set your withdrawal address in your Profile first.",
//         "warning"
//       );
//     }

//     if (!transactionPassword.trim()) {
//       return showMessage(
//         "Password Required",
//         "Please enter your transaction password.",
//         "warning"
//       );
//     }

//     try {
//       const items = buildWithdrawalItems();

//       const totalRequested = items.reduce(
//         (sum, item) => sum + Number(item.amount),
//         0
//       );

//       if (totalRequested <= 0) {
//         return showMessage(
//           "Amount Required",
//           "Please enter an amount to withdraw.",
//           "warning"
//         );
//       }

//       if (totalRequested < 10) {
//         return showMessage(
//           "Minimum Withdrawal",
//           "Minimum total withdrawal amount is $10.",
//           "warning"
//         );
//       }

//       setLoading(true);

//       const response = await api.post(
//         "/wallet/withdraw",
//         {
//           transactionPassword,
//           items,
//           dryRun: true
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         }
//       );

//       const report = response.data?.report;

//       if (!report) {
//         throw new Error(
//           "Withdrawal calculation response is invalid."
//         );
//       }

//       setConfirmData({
//         items,

//         totalRequested:
//           Number(report.totalRequested) || totalRequested,

//         totalFeeDeducted:
//           Number(report.totalFeeDeducted) || 0,

//         expectedUSDT:
//           Number(report.totalNetUSDT) || 0,

//         expectedTopup:
//           Number(report.totalToTopupWallet) || 0,

//         sources: items.map((item) => {
//           if (item.source === "direct") return "Direct Income";
//           if (item.source === "level") return "Level Income";
//           if (item.source === "roi") return "ROI Income";
//           return item.source;
//         }).join(", ")
//       });

//     } catch (err) {
//       console.error("Withdrawal validation error:", err);

//       showMessage(
//         "Validation Error",
//         err.response?.data?.message ||
//           err.message ||
//           "Withdrawal calculation failed.",
//         "error"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ==========================================
//   // FINAL WITHDRAWAL SUBMIT
//   // ==========================================

//   const proceedWithdrawal = async () => {
//     if (!confirmData || loading) return;

//     try {
//       setLoading(true);

//       const response = await api.post(
//         "/wallet/withdraw",
//         {
//           transactionPassword,
//           items: confirmData.items,
//           dryRun: false
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         }
//       );

//       setSuccessData({
//         userId:
//           userId ||
//           loggedInUser?.userId ||
//           response.data?.userId ||
//           "",

//         userName:
//           loggedInUser?.name ||
//           response.data?.displayName ||
//           response.data?.name ||
//           "User",

//         amount: Number(confirmData.totalRequested) || 0,

//         source: "Withdrawal"
//       });

//       setConfirmData(null);
//       setSuccessOpen(true);

//       setWithdrawals({
//         direct: "",
//         level: "",
//         roi: ""
//       });

//       setTransactionPassword("");

//       await fetchData();

//     } catch (err) {
//       console.error("Withdrawal submit error:", err);

//       setConfirmData(null);

//       showMessage(
//         "Withdrawal Error",
//         err.response?.data?.message ||
//           err.message ||
//           "Withdrawal failed.",
//         "error"
//       );

//     } finally {
//       setLoading(false);
//     }
//   };

//   const closeSuccess = () => {
//     setSuccessOpen(false);
//     onClose();
//   };

//   // ==========================================
//   // INCOME CARDS
//   // ==========================================

//   const incomeCards = [
//     {
//       key: "direct",
//       title: "Direct Income",
//       icon: <Zap size={17} />,
//       color: "#b88922",
//       balance: balances.direct
//     },
//     {
//       key: "level",
//       title: "Level Income",
//       icon: <Users size={17} />,
//       color: "#2876b8",
//       balance: balances.level
//     },
//     {
//       key: "roi",
//       title: "ROI Income",
//       icon: <Trophy size={17} />,
//       color: "#16803d",
//       balance: balances.roi
//     }
//   ];

//   return (
//     <>
//       <style>{`
//         .up-screen{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(8,7,6,.86);backdrop-filter:blur(13px);font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#f2e9df}
//         .up-screen *{box-sizing:border-box}
//         .up-panel{width:min(100%,790px);max-height:94vh;overflow:auto;border:1px solid rgba(194,169,143,.3);border-radius:22px;background:#191614;box-shadow:0 30px 100px #000a}
//         .up-head{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:21px 25px;border-bottom:1px solid rgba(194,169,143,.18);background:linear-gradient(110deg,#30251f,#211b17)}
//         .up-headline{display:flex;align-items:center;gap:12px}
//         .up-mark{width:42px;height:42px;display:grid;place-items:center;border-radius:13px;background:linear-gradient(145deg,#c2a98f,#987b61);color:#191614}
//         .up-kicker{color:#b69a7e;font-size:9px;font-weight:900;letter-spacing:1.7px;text-transform:uppercase}
//         .up-title{margin:4px 0 0;color:#f5ede5;font-size:19px;font-weight:900;letter-spacing:-.35px}
//         .up-sub{margin-top:4px;color:#ad9b89;font-size:10px}
//         .up-close{width:36px;height:36px;display:grid;place-items:center;border:1px solid #554538;border-radius:11px;background:#30251f;color:#e3d1bf;cursor:pointer}
//         .up-main{padding:23px 25px 20px}
//         .up-label-row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 10px;color:#d6c4b2;font-size:10px;font-weight:900;letter-spacing:1px;text-transform:uppercase}
//         .up-label-note{color:#b69a7e;font-size:10px;font-weight:800;letter-spacing:0;text-transform:none}
//         .up-wallet-card{position:relative;display:flex;align-items:center;justify-content:space-between;gap:15px;padding:17px 18px;border:1px solid #8b7058;border-radius:17px;background:linear-gradient(115deg,#30251f,#241e19 72%,#3a2d24);box-shadow:inset 0 1px #ffffff08}
//         .up-wallet-card:before{content:"";position:absolute;left:0;top:14px;bottom:14px;width:3px;border-radius:0 4px 4px 0;background:#c2a98f}
//         .up-wallet-info{min-width:0;padding-left:4px}
//         .up-wallet-name{color:#c2a98f;font-size:9px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase}
//         .up-wallet-amount{margin-top:6px;color:#f0d7bd;font:900 27px ui-monospace,monospace;letter-spacing:-.7px}
//         .up-wallet-caption{margin-top:5px;color:#b69a7e;font-size:10px;line-height:1.5}
//         .up-status{flex-shrink:0;padding:7px 10px;border:1px solid #806b56;border-radius:30px;background:#44352c;color:#e4c9ad;font-size:8px;font-weight:900;letter-spacing:.7px;text-transform:uppercase}
//         .up-sources{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:13px}
//         .up-source{min-width:0;padding:13px;border:1px solid #4b3c30;border-radius:13px;background:#241e19}
//         .up-source-top{display:flex;align-items:center;justify-content:space-between;gap:7px}
//         .up-source-icon{width:29px;height:29px;display:grid;place-items:center;border-radius:9px;background:#44352c;color:#d8b995}
//         .up-source-name{margin-top:9px;color:#bda993;font-size:9px;font-weight:900;letter-spacing:.8px;text-transform:uppercase}
//         .up-source-value{margin-top:4px;color:#f0d7bd;font:850 15px ui-monospace,monospace}
//         .up-amount-section{margin-top:22px}
//         .up-amount-box{position:relative}
//         .up-amount-input{width:100%;height:58px;padding:0 70px 0 16px;border:1px solid #65503e;border-radius:14px;outline:none;background:#171310;color:#f4e9dd;font:800 17px ui-monospace,monospace;letter-spacing:.3px}
//         .up-amount-input::placeholder{color:#796b5e}
//         .up-amount-input:focus{border-color:#c2a98f;box-shadow:0 0 0 3px #c2a98f1f}
//         .up-amount-unit{position:absolute;top:50%;right:16px;transform:translateY(-50%);color:#c2a98f;font-size:10px;font-weight:900;letter-spacing:1px}
//         .up-help{margin-top:7px;color:#9f8b79;font-size:10px}
//         .up-address-section{margin-top:22px}
//         .up-address-card{display:flex;align-items:center;gap:12px;padding:15px 16px;border:1px solid #514235;border-radius:14px;background:#241e19}
//         .up-address-icon{width:34px;height:34px;flex-shrink:0;display:grid;place-items:center;border-radius:10px;background:#44352c;color:#d8b995}
//         .up-address-text{min-width:0;flex:1}
//         .up-address-caption{color:#b69a7e;font-size:9px;font-weight:900;letter-spacing:1px;text-transform:uppercase}
//         .up-address-value{margin-top:5px;overflow-wrap:anywhere;color:#ead8c6;font:750 11px ui-monospace,monospace}
//         .up-locked{flex-shrink:0;color:#c2a98f;font-size:9px;font-weight:850;white-space:nowrap}
//         .up-warning{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:13px;padding:13px 15px;border:1px solid #754b3c;border-radius:12px;background:#38251f;color:#e0b9a4;font-size:10px}
//         .up-profile{padding:8px 11px;border:1px solid #806b56;border-radius:9px;background:#44352c;color:#f2e4d6;text-decoration:none;font-size:9px;font-weight:900;white-space:nowrap}
//         .up-total{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:16px;padding:14px 16px;border:1px solid #6b5542;border-radius:13px;background:#30251f}
//         .up-total-label{color:#b69a7e;font-size:9px;font-weight:900;letter-spacing:1px;text-transform:uppercase}
//         .up-total-value{color:#f0d7bd;font:900 19px ui-monospace,monospace}
//         .up-security{margin-top:15px}
//         .up-password-wrap{position:relative}
//         .up-password{width:100%;height:47px;padding:0 45px 0 40px;border:1px solid #514235;border-radius:11px;outline:none;background:#171310;color:#f4e9dd;font:12px ui-monospace,monospace}
//         .up-password:focus{border-color:#c2a98f;box-shadow:0 0 0 3px #c2a98f1f}
//         .up-lock{position:absolute;top:50%;left:13px;display:flex;color:#a88e75;transform:translateY(-50%)}
//         .up-eye{position:absolute;top:50%;right:13px;display:flex;border:0;background:transparent;color:#b69a7e;cursor:pointer;transform:translateY(-50%)}
//         .up-footer{display:flex;gap:10px;padding:16px 25px;border-top:1px solid #403329;background:#211b17}
//         .up-btn{min-height:46px;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:11px;font-size:10px;font-weight:900;letter-spacing:.8px;text-transform:uppercase;cursor:pointer}
//         .up-cancel{width:30%;border:1px solid #514235;background:#2a221d;color:#c7b5a4}
//         .up-submit{flex:1;border:1px solid #c2a98f;background:linear-gradient(110deg,#c2a98f,#987b61);color:#191614}
//         .up-btn:disabled{opacity:.55;cursor:not-allowed}
//         .up-review{padding:23px 25px}
//         .up-review-title{margin:0;color:#f3e8dc;font-size:21px;font-weight:900}
//         .up-review-copy{margin:7px 0 16px;color:#ad9b89;font-size:11px;line-height:1.6}
//         .up-report{padding:7px 16px;border:1px solid #4b3c30;border-radius:14px;background:#241e19}
//         .up-report-row{display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid #403329}
//         .up-report-row:last-child{border:0}
//         .up-report-label{color:#ad9b89;font-size:9px;font-weight:850;letter-spacing:.7px;text-transform:uppercase}
//         .up-report-value{color:#ead8c6;font:850 12px ui-monospace,monospace;text-align:right;overflow-wrap:anywhere}
//         .up-review-actions{display:flex;gap:10px;margin-top:17px}
//         .up-review-actions button{flex:1}
//         @media(max-width:620px){.up-screen{align-items:flex-end;padding:0}.up-panel{width:100%;max-height:97dvh;border-radius:22px 22px 0 0}.up-head{padding:16px 17px}.up-main{padding:17px}.up-sources{grid-template-columns:1fr;gap:8px}.up-source{display:grid;grid-template-columns:38px 1fr auto;align-items:center;gap:9px;padding:10px 12px}.up-source-name{margin:0}.up-source-value{margin:0}.up-wallet-amount{font-size:24px}.up-footer{padding:13px 16px calc(13px + env(safe-area-inset-bottom))}.up-review{padding:18px 16px}}
//         @media(max-width:380px){.up-wallet-card{align-items:flex-start;flex-direction:column}.up-status{align-self:flex-start}.up-title{font-size:17px}.up-amount-input{font-size:15px}}
//       `}</style>

//       {!successOpen && (
//         <div className="up-screen">
//           <section className="up-panel" role="dialog" aria-modal="true" aria-label="USDT withdrawal">
//             <header className="up-head">
//               <div className="up-headline">
//                 <div className="up-mark"><Wallet size={20}/></div>
//                 <div>
//                   <div className="up-kicker">USDT Portal · Secure wallet</div>
//                   <h2 className="up-title">{confirmData ? "Review withdrawal" : "Initiate USDT withdrawal"}</h2>
//                   <div className="up-sub">{confirmData ? "Review the payout details before confirmation" : "Select your income source and enter the payout amount"}</div>
//                 </div>
//               </div>
//               <button type="button" onClick={() => confirmData ? setConfirmData(null) : onClose()} className="up-close" aria-label="Close" disabled={loading}><X size={17}/></button>
//             </header>

//             {confirmData ? (
//               <div className="up-review">
//                 <h3 className="up-review-title">Confirm payout details</h3>
//                 <p className="up-review-copy">Please verify the amounts below before submitting your withdrawal request.</p>
//                 <div className="up-report">
//                   <div className="up-report-row"><span className="up-report-label">Requested amount</span><span className="up-report-value">${money(confirmData.totalRequested)}</span></div>
//                   <div className="up-report-row"><span className="up-report-label">Processing fee (10%)</span><span className="up-report-value" style={{color:"#d58c78"}}>-${money(confirmData.totalFeeDeducted)}</span></div>
//                   <div className="up-report-row"><span className="up-report-label">Withdrawal request (50%)</span><span className="up-report-value">${money(confirmData.expectedUSDT)}</span></div>
//                   <div className="up-report-row"><span className="up-report-label">Wallet balance (50%)</span><span className="up-report-value">${money(confirmData.expectedTopup)}</span></div>
//                   <div className="up-report-row"><span className="up-report-label">Selected sources</span><span className="up-report-value">{confirmData.sources}</span></div>
//                 </div>
//                 <div className="up-review-actions">
//                   <button type="button" onClick={() => setConfirmData(null)} disabled={loading} className="up-btn up-cancel">Edit details</button>
//                   <button type="button" onClick={proceedWithdrawal} disabled={loading} className="up-btn up-submit">{loading ? <><LoaderCircle size={15}/> Processing</> : <><CheckCircle2 size={15}/> Confirm payout</>}</button>
//                 </div>
//               </div>
//             ) : (
//               <>
//                 <main className="up-main">
//                   <div className="up-label-row"><span>Source wallet · Income wallet only</span><span className="up-label-note">USDT balance</span></div>
//                   <section className="up-wallet-card">
//                     <div className="up-wallet-info">
//                       <div className="up-wallet-name">Total withdrawable income</div>
//                       <div className="up-wallet-amount">${money(totalAvailableToWithdraw)} USDT</div>
//                       <div className="up-wallet-caption">Direct Income · Level Income · ROI Income</div>
//                     </div>
//                     <span className="up-status">{isLeader ? "Restricted" : "Available"}</span>
//                   </section>

//                   <div className="up-section-label" style={{marginTop:18}}>
//                     <div className="up-label-row"><span>Income source balances</span><span className="up-label-note">Available now</span></div>
//                   </div>
//                   {isLeader ? (
//                     <div className="up-warning">Leader accounts cannot withdraw funds directly from this screen.</div>
//                   ) : (
//                     <div className="up-sources">
//                       {incomeCards.map((income) => (
//                         <section className="up-source" key={income.key}>
//                           <div className="up-source-icon">{income.icon}</div>
//                           <div className="up-source-name">{income.title}</div>
//                           <div className="up-source-value">${money(income.balance)}</div>
//                         </section>
//                       ))}
//                     </div>
//                   )}

//                   {!isLeader && (
//                     <>
//                       <section className="up-amount-section">
//                         <div className="up-label-row"><label htmlFor="withdraw-total-input">Withdrawal amount (USDT)</label><span className="up-label-note">Max: ${money(totalAvailableToWithdraw)}</span></div>
//                         <div className="up-amount-box">
//                           <input id="withdraw-total-input" className="up-amount-input" type="text" inputMode="decimal" placeholder="Enter withdrawal amounts below" value={totalEnteredAmount ? money(totalEnteredAmount) : ""} readOnly aria-label="Total entered withdrawal amount"/>
//                           <span className="up-amount-unit">USDT</span>
//                         </div>
//                         <div className="up-help">Enter an amount for each income source below. Minimum total withdrawal is $10.</div>
//                       </section>

//                       <section style={{marginTop:18}}>
//                         <div className="up-label-row"><span>Allocate withdrawal by source</span><span className="up-label-note">Enter amount</span></div>
//                         <div className="up-sources">
//                           {incomeCards.map((income) => (
//                             <section className="up-source" key={`input-${income.key}`} style={{display:"block"}}>
//                               <div className="up-source-top">
//                                 <div className="up-source-name" style={{margin:0}}>{income.title}</div>
//                                 <div className="up-source-value">${money(income.balance)}</div>
//                               </div>
//                               <input type="number" min="0" max={income.balance} step="0.01" placeholder="0.00 USDT" className="up-amount-input" style={{height:44,marginTop:10,fontSize:13}} value={withdrawals[income.key]} onChange={(event) => handleInputChange(event,income.key)} disabled={loading}/>
//                             </section>
//                           ))}
//                         </div>
//                       </section>

//                       <section className="up-address-section">
//                         <div className="up-label-row"><span>Saved profile withdrawal wallet</span><span className="up-label-note">{isAddressMissing ? "Not set" : "Locked"}</span></div>
//                         {isAddressMissing ? (
//                           <div className="up-warning"><span>Withdrawal wallet address missing. Add it in your Profile first.</span><Link to="/profile" onClick={onClose} className="up-profile">Open profile</Link></div>
//                         ) : (
//                           <div className="up-address-card">
//                             <div className="up-address-icon"><ShieldCheck size={17}/></div>
//                             <div className="up-address-text"><div className="up-address-caption">Saved payout address</div><div className="up-address-value">{walletAddress}</div></div>
//                             <div className="up-locked"><Lock size={11} style={{display:"inline",verticalAlign:"middle",marginRight:4}}/>Locked</div>
//                           </div>
//                         )}
//                       </section>

//                       <section className="up-total">
//                         <div className="up-total-label">Total withdrawal amount</div>
//                         <div className="up-total-value">${money(totalEnteredAmount)} USDT</div>
//                       </section>

//                       <section className="up-security">
//                         <div className="up-label-row"><span>Transaction password</span><span className="up-label-note">Security check</span></div>
//                         <div className="up-password-wrap">
//                           <span className="up-lock"><Lock size={15}/></span>
//                           <input type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Enter transaction password" className="up-password" value={transactionPassword} onChange={(event) => setTransactionPassword(event.target.value)} disabled={loading}/>
//                           <button type="button" onClick={() => setShowPassword((previous) => !previous)} className="up-eye" aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={16}/> : <Eye size={16}/>}</button>
//                         </div>
//                       </section>
//                     </>
//                   )}
//                 </main>
//                 <footer className="up-footer">
//                   {isLeader ? <button type="button" onClick={onClose} className="up-btn up-cancel" style={{width:"100%"}}>Close</button> : (
//                     <>
//                       <button type="button" onClick={onClose} className="up-btn up-cancel" disabled={loading}>Cancel</button>
//                       <button type="button" onClick={handlePreWithdrawCheck} disabled={loading} className="up-btn up-submit">{loading ? <><LoaderCircle size={15}/> Checking</> : <>Confirm &amp; continue <ArrowRight size={15}/></>}</button>
//                     </>
//                   )}
//                 </footer>
//               </>
//             )}
//           </section>
//         </div>
//       )}

//       {successOpen && (
//         <SuccessModal isOpen={successOpen} onClose={closeSuccess} type="withdrawal" userId={successData.userId} userName={successData.userName} amount={successData.amount} source={successData.source}/>
//       )}

//       {messageModal.open && (
//         <MessageModal isOpen={messageModal.open} title={messageModal.title} message={messageModal.message} type={messageModal.type} onClose={() => setMessageModal((previous) => ({...previous,open:false}))}/>
//       )}
//     </>
//   );
// };

// export default WithdrawalModal;



import React, {
  useState,
  useEffect,
  useCallback,
  useMemo
} from "react";

import api from "../../api/axios";
import SuccessModal from "./SuccessModal";
import MessageModal from "./MessageModal";
import { useAuth } from "../../context/AuthContext";
import {
  Wallet,
  Zap,
  Users,
  Trophy,
  X,
  UserCog,
  Eye,
  EyeOff,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Lock,
  LoaderCircle
} from "lucide-react";
import { Link } from "react-router-dom";

const money = (value) => (Number(value) || 0).toFixed(2);

const WithdrawalModal = ({ userId, onClose }) => {
  const { user: loggedInUser, token } = useAuth();
  const isLeader = loggedInUser?.role === "leader";

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [balances, setBalances] = useState({
    walletBalance: 0,
    direct: 0,
    level: 0,
    roi: 0,
    totalDirectIncome: 0,
    totalLevelIncome: 0,
    totalRoiIncome: 0,
    isUserToppedUp: false
  });

  const [withdrawals, setWithdrawals] = useState({
    direct: "",
    level: "",
    roi: ""
  });

  const [transactionPassword, setTransactionPassword] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
  const [isAddressMissing, setIsAddressMissing] = useState(false);

  const [confirmData, setConfirmData] = useState(null);
  const [successOpen, setSuccessOpen] = useState(false);

  const [successData, setSuccessData] = useState({
    userId: "",
    userName: "",
    amount: 0,
    source: ""
  });

  const [messageModal, setMessageModal] = useState({
    open: false,
    title: "",
    message: "",
    type: "info"
  });

  const showMessage = (title, message, type = "error") => {
    setMessageModal({
      open: true,
      title,
      message,
      type
    });
  };

  // ==========================================
  // FETCH WITHDRAWABLE INCOME
  // ==========================================

  const fetchData = useCallback(async () => {
    try {
      const [res, profileRes] = await Promise.all([
        api.get(`/wallet/withdrawable/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }),

        api.get(`/user/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
      ]);

      const data = res.data || {};

      setBalances({
        walletBalance: Number(data.walletBalance) || 0,

        direct: Number(data.direct) || 0,
        level: Number(data.level) || 0,
        roi: Number(data.roi) || 0,

        totalDirectIncome: Number(data.totalDirectIncome) || 0,
        totalLevelIncome: Number(data.totalLevelIncome) || 0,
        totalRoiIncome: Number(data.totalRoiIncome) || 0,

        isUserToppedUp: Boolean(data.isUserToppedUp)
      });

      const profile = profileRes.data?.user || profileRes.data;

      if (profile) {
        const address = (profile.walletAddress || "").trim();

        setWalletAddress(address);
        setIsAddressMissing(!address);
      }
    } catch (err) {
      console.error("Withdrawal data error:", err);

      showMessage(
        "Loading Error",
        err.response?.data?.message ||
          "Unable to load withdrawal details.",
        "error"
      );
    }
  }, [userId, token]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ==========================================
  // AVAILABLE BALANCES
  // ==========================================

  const totalAvailableToWithdraw =
    balances.direct +
    balances.level +
    balances.roi;

  const hasMainIncome = totalAvailableToWithdraw > 0;

  const totalEnteredAmount = useMemo(() => {
    return (
      (Number(withdrawals.direct) || 0) +
      (Number(withdrawals.level) || 0) +
      (Number(withdrawals.roi) || 0)
    );
  }, [withdrawals]);

  // ==========================================
  // INPUT HANDLER
  // ==========================================

  const handleInputChange = (event, source) => {
    const value = event.target.value;

    if (value === "" || /^\d*\.?\d{0,2}$/.test(value)) {
      setWithdrawals((previous) => ({
        ...previous,
        [source]: value
      }));
    }
  };

  // ==========================================
  // BUILD WITHDRAWAL ITEMS
  // ==========================================

  const buildWithdrawalItems = () => {
    const sources = [
      {
        source: "direct",
        amount: withdrawals.direct,
        available: balances.direct,
        label: "Direct Income"
      },
      {
        source: "level",
        amount: withdrawals.level,
        available: balances.level,
        label: "Level Income"
      },
      {
        source: "roi",
        amount: withdrawals.roi,
        available: balances.roi,
        label: "Roi Income"
      }
    ];

    const items = [];

    for (const item of sources) {
      const requested = Number(item.amount) || 0;

      if (!Number.isFinite(requested) || requested < 0) {
        throw new Error(`Invalid amount in ${item.label}.`);
      }

      if (requested > item.available) {
        throw new Error(`Insufficient balance in ${item.label}.`);
      }

      if (requested > 0) {
        items.push({
          source: item.source,
          amount: requested
        });
      }
    }

    return items;
  };

  // ==========================================
  // DRY RUN / PRE WITHDRAW CHECK
  // ==========================================

  const handlePreWithdrawCheck = async () => {
    if (loading) return;

    if (isLeader) {
      return showMessage(
        "Action Denied",
        "Leaders cannot withdraw funds directly from here.",
        "warning"
      );
    }

    if (!balances.isUserToppedUp) {
      return showMessage(
        "Top-up Required",
        "You must activate your package before withdrawing funds.",
        "warning"
      );
    }

    if (isAddressMissing || !walletAddress.trim()) {
      return showMessage(
        "Address Missing",
        "Please set your withdrawal address in your Profile first.",
        "warning"
      );
    }

    if (!transactionPassword.trim()) {
      return showMessage(
        "Password Required",
        "Please enter your transaction password.",
        "warning"
      );
    }

    try {
      const items = buildWithdrawalItems();

      const totalRequested = items.reduce(
        (sum, item) => sum + Number(item.amount),
        0
      );

      if (totalRequested <= 0) {
        return showMessage(
          "Amount Required",
          "Please enter an amount to withdraw.",
          "warning"
        );
      }

      if (totalRequested < 10) {
        return showMessage(
          "Minimum Withdrawal",
          "Minimum total withdrawal amount is $10.",
          "warning"
        );
      }

      setLoading(true);

      const response = await api.post(
        "/wallet/withdraw",
        {
          transactionPassword,
          items,
          dryRun: true
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const report = response.data?.report;

      if (!report) {
        throw new Error(
          "Withdrawal calculation response is invalid."
        );
      }

      setConfirmData({
        items,

        totalRequested:
          Number(report.totalRequested) || totalRequested,

        totalFeeDeducted:
          Number(report.totalFeeDeducted) || 0,

        expectedUSDT:
          Number(report.totalNetUSDT) || 0,

        expectedTopup:
          Number(report.totalToTopupWallet) || 0,

        sources: items.map((item) => {
          if (item.source === "direct") return "Direct Income";
          if (item.source === "level") return "Level Income";
          if (item.source === "roi") return "ROI Income";
          return item.source;
        }).join(", ")
      });

    } catch (err) {
      console.error("Withdrawal validation error:", err);

      showMessage(
        "Validation Error",
        err.response?.data?.message ||
          err.message ||
          "Withdrawal calculation failed.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // FINAL WITHDRAWAL SUBMIT
  // ==========================================

  const proceedWithdrawal = async () => {
    if (!confirmData || loading) return;

    try {
      setLoading(true);

      const response = await api.post(
        "/wallet/withdraw",
        {
          transactionPassword,
          items: confirmData.items,
          dryRun: false
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setSuccessData({
        userId:
          userId ||
          loggedInUser?.userId ||
          response.data?.userId ||
          "",

        userName:
          loggedInUser?.name ||
          response.data?.displayName ||
          response.data?.name ||
          "User",

        amount: Number(confirmData.totalRequested) || 0,

        source: "Withdrawal"
      });

      setConfirmData(null);
      setSuccessOpen(true);

      setWithdrawals({
        direct: "",
        level: "",
        roi: ""
      });

      setTransactionPassword("");

      await fetchData();

    } catch (err) {
      console.error("Withdrawal submit error:", err);

      setConfirmData(null);

      showMessage(
        "Withdrawal Error",
        err.response?.data?.message ||
          err.message ||
          "Withdrawal failed.",
        "error"
      );

    } finally {
      setLoading(false);
    }
  };

  const closeSuccess = () => {
    setSuccessOpen(false);
    onClose();
  };

  // ==========================================
  // INCOME CARDS
  // ==========================================

  const incomeCards = [
    {
      key: "direct",
      title: "Direct Income",
      icon: <Zap size={17} />,
      color: "#b88922",
      balance: balances.direct
    },
    {
      key: "level",
      title: "Level Income",
      icon: <Users size={17} />,
      color: "#2876b8",
      balance: balances.level
    },
    {
      key: "roi",
      title: "International Level Payouts",
      icon: <Trophy size={17} />,
      color: "#16803d",
      balance: balances.roi
    }
  ];

  return (
    <>
      <style>{`
        .up-screen{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(8,7,6,.86);backdrop-filter:blur(13px);font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#102A56}
        .up-screen *{box-sizing:border-box}
        .up-panel{width:min(100%,790px);max-height:94vh;overflow:auto;border:1px solid rgba(194,169,143,.3);border-radius:22px;background:#FFFFFF;box-shadow:0 30px 100px #000a}
        .up-head{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:21px 25px;border-bottom:1px solid rgba(194,169,143,.18);background:linear-gradient(110deg,#082E70,#F5F8FE)}
        .up-headline{display:flex;align-items:center;gap:12px}
        .up-mark{width:42px;height:42px;display:grid;place-items:center;border-radius:13px;background:linear-gradient(145deg,#D6A51D,#0D4A9B);color:#FFFFFF}
        .up-kicker{color:#D6A51D;font-size:9px;font-weight:900;letter-spacing:1.7px;text-transform:uppercase}
        .up-title{margin:4px 0 0;color:#FFFFFF;font-size:19px;font-weight:900;letter-spacing:-.35px}
        .up-sub{margin-top:4px;color:#607493;font-size:10px}
        .up-close{width:36px;height:36px;display:grid;place-items:center;border:1px solid #C7D7EB;border-radius:11px;background:#082E70;color:#e3d1bf;cursor:pointer}
        .up-main{padding:23px 25px 20px}
        .up-label-row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 10px;color:#526987;font-size:10px;font-weight:900;letter-spacing:1px;text-transform:uppercase}
        .up-label-note{color:#D6A51D;font-size:10px;font-weight:800;letter-spacing:0;text-transform:none}
        .up-wallet-card{position:relative;display:flex;align-items:center;justify-content:space-between;gap:15px;padding:17px 18px;border:1px solid #8b7058;border-radius:17px;background:linear-gradient(115deg,#082E70,#F1F6FF 72%,#3a2d24);box-shadow:inset 0 1px #ffffff08}
        .up-wallet-card:before{content:"";position:absolute;left:0;top:14px;bottom:14px;width:3px;border-radius:0 4px 4px 0;background:#D6A51D}
        .up-wallet-info{min-width:0;padding-left:4px}
        .up-wallet-name{color:#D6A51D;font-size:9px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase}
        .up-wallet-amount{margin-top:6px;color:#0D4A9B;font:900 27px ui-monospace,monospace;letter-spacing:-.7px}
        .up-wallet-caption{margin-top:5px;color:#D6A51D;font-size:10px;line-height:1.5}
        .up-status{flex-shrink:0;padding:7px 10px;border:1px solid #D6A51D;border-radius:30px;background:#EAF1FC;color:#082E70;font-size:8px;font-weight:900;letter-spacing:.7px;text-transform:uppercase}
        .up-sources{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:13px}
        .up-source{min-width:0;padding:13px;border:1px solid #4b3c30;border-radius:13px;background:#F1F6FF}
        .up-source-top{display:flex;align-items:center;justify-content:space-between;gap:7px}
        .up-source-icon{width:29px;height:29px;display:grid;place-items:center;border-radius:9px;background:#EAF1FC;color:#d8b995}
        .up-source-name{margin-top:9px;color:#526987;font-size:9px;font-weight:900;letter-spacing:.8px;text-transform:uppercase}
        .up-source-value{margin-top:4px;color:#0D4A9B;font:850 15px ui-monospace,monospace}
        .up-amount-section{margin-top:22px}
        .up-amount-box{position:relative}
        .up-amount-input{width:100%;height:58px;padding:0 70px 0 16px;border:1px solid #65503e;border-radius:14px;outline:none;background:#FFFFFF;color:#102A56;font:800 17px ui-monospace,monospace;letter-spacing:.3px}
        .up-amount-input::placeholder{color:#796b5e}
        .up-amount-input:focus{border-color:#D6A51D;box-shadow:0 0 0 3px #D6A51D1f}
        .up-amount-unit{position:absolute;top:50%;right:16px;transform:translateY(-50%);color:#D6A51D;font-size:10px;font-weight:900;letter-spacing:1px}
        .up-help{margin-top:7px;color:#9f8b79;font-size:10px}
        .up-address-section{margin-top:22px}
        .up-address-card{display:flex;align-items:center;gap:12px;padding:15px 16px;border:1px solid #C7D7EB;border-radius:14px;background:#F1F6FF}
        .up-address-icon{width:34px;height:34px;flex-shrink:0;display:grid;place-items:center;border-radius:10px;background:#EAF1FC;color:#d8b995}
        .up-address-text{min-width:0;flex:1}
        .up-address-caption{color:#D6A51D;font-size:9px;font-weight:900;letter-spacing:1px;text-transform:uppercase}
        .up-address-value{margin-top:5px;overflow-wrap:anywhere;color:#102A56;font:750 11px ui-monospace,monospace}
        .up-locked{flex-shrink:0;color:#D6A51D;font-size:9px;font-weight:850;white-space:nowrap}
        .up-warning{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:13px;padding:13px 15px;border:1px solid #754b3c;border-radius:12px;background:#38251f;color:#e0b9a4;font-size:10px}
        .up-profile{padding:8px 11px;border:1px solid #D6A51D;border-radius:9px;background:#EAF1FC;color:#f2e4d6;text-decoration:none;font-size:9px;font-weight:900;white-space:nowrap}
        .up-total{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:16px;padding:14px 16px;border:1px solid #6b5542;border-radius:13px;background:#082E70}
        .up-total-label{color:#D6A51D;font-size:9px;font-weight:900;letter-spacing:1px;text-transform:uppercase}
        .up-total-value{color:#0D4A9B;font:900 19px ui-monospace,monospace}
        .up-security{margin-top:15px}
        .up-password-wrap{position:relative}
        .up-password{width:100%;height:47px;padding:0 45px 0 40px;border:1px solid #C7D7EB;border-radius:11px;outline:none;background:#FFFFFF;color:#102A56;font:12px ui-monospace,monospace}
        .up-password:focus{border-color:#D6A51D;box-shadow:0 0 0 3px #D6A51D1f}
        .up-lock{position:absolute;top:50%;left:13px;display:flex;color:#a88e75;transform:translateY(-50%)}
        .up-eye{position:absolute;top:50%;right:13px;display:flex;border:0;background:transparent;color:#D6A51D;cursor:pointer;transform:translateY(-50%)}
        .up-footer{display:flex;gap:10px;padding:16px 25px;border-top:1px solid #D8E3F3;background:#F5F8FE}
        .up-btn{min-height:46px;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:11px;font-size:10px;font-weight:900;letter-spacing:.8px;text-transform:uppercase;cursor:pointer}
        .up-cancel{width:30%;border:1px solid #C7D7EB;background:#FFFFFF;color:#526987}
        .up-submit{flex:1;border:1px solid #D6A51D;background:linear-gradient(110deg,#D6A51D,#0D4A9B);color:#FFFFFF}
        .up-btn:disabled{opacity:.55;cursor:not-allowed}
        .up-review{padding:23px 25px}
        .up-review-title{margin:0;color:#f3e8dc;font-size:21px;font-weight:900}
        .up-review-copy{margin:7px 0 16px;color:#607493;font-size:11px;line-height:1.6}
        .up-report{padding:7px 16px;border:1px solid #4b3c30;border-radius:14px;background:#F1F6FF}
        .up-report-row{display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid #D8E3F3}
        .up-report-row:last-child{border:0}
        .up-report-label{color:#607493;font-size:9px;font-weight:850;letter-spacing:.7px;text-transform:uppercase}
        .up-report-value{color:#102A56;font:850 12px ui-monospace,monospace;text-align:right;overflow-wrap:anywhere}
        .up-review-actions{display:flex;gap:10px;margin-top:17px}
        .up-review-actions button{flex:1}
        @media(max-width:620px){.up-screen{align-items:flex-end;padding:0}.up-panel{width:100%;max-height:97dvh;border-radius:22px 22px 0 0}.up-head{padding:16px 17px}.up-main{padding:17px}.up-sources{grid-template-columns:1fr;gap:8px}.up-source{display:grid;grid-template-columns:38px 1fr auto;align-items:center;gap:9px;padding:10px 12px}.up-source-name{margin:0}.up-source-value{margin:0}.up-wallet-amount{font-size:24px}.up-footer{padding:13px 16px calc(13px + env(safe-area-inset-bottom))}.up-review{padding:18px 16px}}
        @media(max-width:380px){.up-wallet-card{align-items:flex-start;flex-direction:column}.up-status{align-self:flex-start}.up-title{font-size:17px}.up-amount-input{font-size:15px}}

        /* ONPASSIVE GLOBAL blue + gold contrast refinement */
        .up-screen{background:rgba(8,46,112,.58)!important;color:#102A56!important}
        .up-panel{background:#FFFFFF!important;border:1px solid #D6A51D!important;color:#102A56!important}
        .up-head{background:linear-gradient(110deg,#082E70,#1454A6)!important;border-bottom:2px solid #D6A51D!important}
        .up-mark{background:linear-gradient(145deg,#F4D46A,#D6A51D)!important;color:#082E70!important}
        .up-kicker{color:#FFE58A!important}
        .up-title{color:#FFFFFF!important}
        .up-sub{color:#EAF1FF!important}
        .up-close{background:rgba(255,255,255,.12)!important;border-color:rgba(255,255,255,.55)!important;color:#FFFFFF!important}
        .up-main,.up-review{background:#FFFFFF!important}
        .up-label-row{color:#082E70!important}
        .up-label-note{color:#9A720A!important}
        .up-wallet-card{background:linear-gradient(115deg,#F1F6FF,#FFFFFF)!important;border-color:#D6A51D!important}
        .up-wallet-card:before{background:#D6A51D!important}
        .up-wallet-name{color:#0D4A9B!important}
        .up-wallet-amount{color:#082E70!important}
        .up-wallet-caption{color:#607493!important}
        .up-status{background:#EAF1FC!important;border-color:#D6A51D!important;color:#082E70!important}
        .up-source{background:#F5F8FE!important;border-color:#C7D7EB!important}
        .up-source-icon{background:#EAF1FC!important;color:#0D4A9B!important}
        .up-source-name{color:#526987!important}
        .up-source-value{color:#0D4A9B!important}
        .up-amount-input,.up-password{background:#FFFFFF!important;border-color:#B9CBE3!important;color:#102A56!important}
        .up-amount-input::placeholder,.up-password::placeholder{color:#8292A8!important}
        .up-amount-input:focus,.up-password:focus{border-color:#0D4A9B!important;box-shadow:0 0 0 3px rgba(13,74,155,.12)!important}
        .up-amount-unit,.up-lock{color:#0D4A9B!important}
        .up-help{color:#607493!important}
        .up-address-card{background:#F1F6FF!important;border-color:#C7D7EB!important}
        .up-address-icon{background:#EAF1FC!important;color:#0D4A9B!important}
        .up-address-caption{color:#526987!important}
        .up-address-value{color:#102A56!important}
        .up-locked{color:#9A720A!important}
        .up-warning{background:#FFF8E8!important;border-color:#D6A51D!important;color:#795B0B!important}
        .up-profile{background:#EAF1FC!important;border-color:#D6A51D!important;color:#082E70!important}
        .up-total{background:#F1F6FF!important;border-color:#D6A51D!important}
        .up-total-label{color:#526987!important}
        .up-total-value{color:#0D4A9B!important}
        .up-eye{color:#0D4A9B!important}
        .up-footer{background:#F5F8FE!important;border-top:1px solid #D8E3F3!important}
        .up-cancel{background:#FFFFFF!important;border-color:#B9CBE3!important;color:#082E70!important}
        .up-submit{background:linear-gradient(110deg,#F4D46A,#D6A51D)!important;border:1px solid #B18412!important;color:#082E70!important;box-shadow:0 5px 14px rgba(214,165,29,.20)!important}
        .up-review-title{color:#082E70!important}
        .up-review-copy{color:#607493!important}
        .up-report{background:#F5F8FE!important;border-color:#C7D7EB!important}
        .up-report-row{border-bottom-color:#D8E3F3!important}
        .up-report-label{color:#526987!important}
        .up-report-value{color:#102A56!important}

      `}</style>

      {!successOpen && (
        <div className="up-screen">
          <section className="up-panel" role="dialog" aria-modal="true" aria-label="USDT withdrawal">
            <header className="up-head">
              <div className="up-headline">
                <div className="up-mark"><Wallet size={20}/></div>
                <div>
                  <div className="up-kicker">ONPASSIVE GLOBAL · SECURE WALLET</div>
                  <h2 className="up-title">{confirmData ? "Review withdrawal" : "Initiate USDT withdrawal"}</h2>
                  <div className="up-sub">{confirmData ? "Review the payout details before confirmation" : "Select your income source and enter the payout amount"}</div>
                </div>
              </div>
              <button type="button" onClick={() => confirmData ? setConfirmData(null) : onClose()} className="up-close" aria-label="Close" disabled={loading}><X size={17}/></button>
            </header>

            {confirmData ? (
              <div className="up-review">
                <h3 className="up-review-title">Confirm payout details</h3>
                <p className="up-review-copy">Please verify the amounts below before submitting your withdrawal request.</p>
                <div className="up-report">
                  <div className="up-report-row"><span className="up-report-label">Requested amount</span><span className="up-report-value">${money(confirmData.totalRequested)}</span></div>
                  <div className="up-report-row"><span className="up-report-label">Processing fee (10%)</span><span className="up-report-value" style={{color:"#d58c78"}}>-${money(confirmData.totalFeeDeducted)}</span></div>
                  <div className="up-report-row"><span className="up-report-label">Withdrawal request (50%)</span><span className="up-report-value">${money(confirmData.expectedUSDT)}</span></div>
                  <div className="up-report-row"><span className="up-report-label">Wallet balance (50%)</span><span className="up-report-value">${money(confirmData.expectedTopup)}</span></div>
                  <div className="up-report-row"><span className="up-report-label">Selected sources</span><span className="up-report-value">{confirmData.sources}</span></div>
                </div>
                <div className="up-review-actions">
                  <button type="button" onClick={() => setConfirmData(null)} disabled={loading} className="up-btn up-cancel">Edit details</button>
                  <button type="button" onClick={proceedWithdrawal} disabled={loading} className="up-btn up-submit">{loading ? <><LoaderCircle size={15}/> Processing</> : <><CheckCircle2 size={15}/> Confirm payout</>}</button>
                </div>
              </div>
            ) : (
              <>
                <main className="up-main">
                  <div className="up-label-row"><span>Source wallet · Income wallet only</span><span className="up-label-note">USDT balance</span></div>
                  <section className="up-wallet-card">
                    <div className="up-wallet-info">
                      <div className="up-wallet-name">Total withdrawable income</div>
                      <div className="up-wallet-amount">${money(totalAvailableToWithdraw)} USDT</div>
                      <div className="up-wallet-caption">Direct Income · Level Income · ROI Income</div>
                    </div>
                    <span className="up-status">{isLeader ? "Restricted" : "Available"}</span>
                  </section>

                  <div className="up-section-label" style={{marginTop:18}}>
                    <div className="up-label-row"><span>Income source balances</span><span className="up-label-note">Available now</span></div>
                  </div>
                  {isLeader ? (
                    <div className="up-warning">Leader accounts cannot withdraw funds directly from this screen.</div>
                  ) : (
                    <div className="up-sources">
                      {incomeCards.map((income) => (
                        <section className="up-source" key={income.key}>
                          <div className="up-source-icon">{income.icon}</div>
                          <div className="up-source-name">{income.title}</div>
                          <div className="up-source-value">${money(income.balance)}</div>
                        </section>
                      ))}
                    </div>
                  )}

                  {!isLeader && (
                    <>
                      <section className="up-amount-section">
                        <div className="up-label-row"><label htmlFor="withdraw-total-input">Withdrawal amount (USDT)</label><span className="up-label-note">Max: ${money(totalAvailableToWithdraw)}</span></div>
                        <div className="up-amount-box">
                          <input id="withdraw-total-input" className="up-amount-input" type="text" inputMode="decimal" placeholder="Enter withdrawal amounts below" value={totalEnteredAmount ? money(totalEnteredAmount) : ""} readOnly aria-label="Total entered withdrawal amount"/>
                          <span className="up-amount-unit">USDT</span>
                        </div>
                        <div className="up-help">Enter an amount for each income source below. Minimum total withdrawal is $10.</div>
                      </section>

                      <section style={{marginTop:18}}>
                        <div className="up-label-row"><span>Allocate withdrawal by source</span><span className="up-label-note">Enter amount</span></div>
                        <div className="up-sources">
                          {incomeCards.map((income) => (
                            <section className="up-source" key={`input-${income.key}`} style={{display:"block"}}>
                              <div className="up-source-top">
                                <div className="up-source-name" style={{margin:0}}>{income.title}</div>
                                <div className="up-source-value">${money(income.balance)}</div>
                              </div>
                              <input type="number" min="0" max={income.balance} step="0.01" placeholder="0.00 USDT" className="up-amount-input" style={{height:44,marginTop:10,fontSize:13}} value={withdrawals[income.key]} onChange={(event) => handleInputChange(event,income.key)} disabled={loading}/>
                            </section>
                          ))}
                        </div>
                      </section>

                      <section className="up-address-section">
                        <div className="up-label-row"><span>Saved profile withdrawal wallet</span><span className="up-label-note">{isAddressMissing ? "Not set" : "Locked"}</span></div>
                        {isAddressMissing ? (
                          <div className="up-warning"><span>Withdrawal wallet address missing. Add it in your Profile first.</span><Link to="/profile" onClick={onClose} className="up-profile">Open profile</Link></div>
                        ) : (
                          <div className="up-address-card">
                            <div className="up-address-icon"><ShieldCheck size={17}/></div>
                            <div className="up-address-text"><div className="up-address-caption">Saved payout address</div><div className="up-address-value">{walletAddress}</div></div>
                            <div className="up-locked"><Lock size={11} style={{display:"inline",verticalAlign:"middle",marginRight:4}}/>Locked</div>
                          </div>
                        )}
                      </section>

                      <section className="up-total">
                        <div className="up-total-label">Total withdrawal amount</div>
                        <div className="up-total-value">${money(totalEnteredAmount)} USDT</div>
                      </section>

                      <section className="up-security">
                        <div className="up-label-row"><span>Transaction password</span><span className="up-label-note">Security check</span></div>
                        <div className="up-password-wrap">
                          <span className="up-lock"><Lock size={15}/></span>
                          <input type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Enter transaction password" className="up-password" value={transactionPassword} onChange={(event) => setTransactionPassword(event.target.value)} disabled={loading}/>
                          <button type="button" onClick={() => setShowPassword((previous) => !previous)} className="up-eye" aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={16}/> : <Eye size={16}/>}</button>
                        </div>
                      </section>
                    </>
                  )}
                </main>
                <footer className="up-footer">
                  {isLeader ? <button type="button" onClick={onClose} className="up-btn up-cancel" style={{width:"100%"}}>Close</button> : (
                    <>
                      <button type="button" onClick={onClose} className="up-btn up-cancel" disabled={loading}>Cancel</button>
                      <button type="button" onClick={handlePreWithdrawCheck} disabled={loading} className="up-btn up-submit">{loading ? <><LoaderCircle size={15}/> Checking</> : <>Confirm &amp; continue <ArrowRight size={15}/></>}</button>
                    </>
                  )}
                </footer>
              </>
            )}
          </section>
        </div>
      )}

      {successOpen && (
        <SuccessModal isOpen={successOpen} onClose={closeSuccess} type="withdrawal" userId={successData.userId} userName={successData.userName} amount={successData.amount} source={successData.source}/>
      )}

      {messageModal.open && (
        <MessageModal isOpen={messageModal.open} title={messageModal.title} message={messageModal.message} type={messageModal.type} onClose={() => setMessageModal((previous) => ({...previous,open:false}))}/>
      )}
    </>
  );
};

export default WithdrawalModal;
