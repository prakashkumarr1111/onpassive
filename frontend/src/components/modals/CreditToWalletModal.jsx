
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
// //   Eye,
// //   EyeOff,
// //   AlertTriangle,
// //   CheckCircle2,
// //   Lock,
// //   LoaderCircle,
// //   ArrowRight,
// //   Info
// // } from "lucide-react";

// // const money = (value) => (Number(value) || 0).toFixed(2);

// // const CreditToWalletModal = ({ userId, onClose }) => {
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

// //   const [credits, setCredits] = useState({
// //     direct: "",
// //     level: "",
// //     roi: ""
// //   });

// //   const [transactionPassword, setTransactionPassword] = useState("");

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
// //   // FETCH WALLET AND INCOME DETAILS
// //   // ==========================================

// //   const fetchData = useCallback(async () => {
// //     try {
// //       const res = await api.get(
// //         `/wallet/withdrawable/${userId}`,
// //         {
// //           headers: {
// //             Authorization: `Bearer ${token}`
// //           }
// //         }
// //       );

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

// //     } catch (err) {
// //       console.error("Credit wallet fetch error:", err);

// //       showMessage(
// //         "Loading Error",
// //         err.response?.data?.message ||
// //           "Unable to load wallet details.",
// //         "error"
// //       );
// //     }
// //   }, [userId, token]);

// //   useEffect(() => {
// //     fetchData();
// //   }, [fetchData]);

// //   // ==========================================
// //   // AVAILABLE INCOME
// //   // ==========================================

// //   const totalAvailable = useMemo(() => {
// //     return (
// //       balances.direct +
// //       balances.level +
// //       balances.roi
// //     );
// //   }, [
// //     balances.direct,
// //     balances.level,
// //     balances.roi
// //   ]);

// //   // ==========================================
// //   // TOTAL ENTERED AMOUNT
// //   // ==========================================

// //   const totalEnteredAmount = useMemo(() => {
// //     return (
// //       (Number(credits.direct) || 0) +
// //       (Number(credits.level) || 0) +
// //       (Number(credits.roi) || 0)
// //     );
// //   }, [credits]);

// //   // ==========================================
// //   // FEE CALCULATION
// //   // ==========================================

// //   const processingFee = useMemo(() => {
// //     return Math.round(totalEnteredAmount * 10) / 100;
// //   }, [totalEnteredAmount]);

// //   const netCreditAmount = useMemo(() => {
// //     return Math.round(
// //       (totalEnteredAmount - processingFee) * 100
// //     ) / 100;
// //   }, [totalEnteredAmount, processingFee]);

// //   // ==========================================
// //   // INPUT HANDLER
// //   // ==========================================

// //   const handleInputChange = (event, source) => {
// //     const value = event.target.value;

// //     if (value === "" || /^\d*\.?\d{0,2}$/.test(value)) {
// //       setCredits((previous) => ({
// //         ...previous,
// //         [source]: value
// //       }));
// //     }
// //   };

// //   // ==========================================
// //   // BUILD CREDIT ITEMS
// //   // ==========================================

// //   const buildCreditItems = () => {
// //     const sources = [
// //       {
// //         source: "direct",
// //         amount: credits.direct,
// //         available: balances.direct,
// //         label: "Direct Income"
// //       },
// //       {
// //         source: "level",
// //         amount: credits.level,
// //         available: balances.level,
// //         label: "Level Income"
// //       },
// //       {
// //         source: "roi",
// //         amount: credits.roi,
// //         available: balances.roi,
// //         label: "ROI Income"
// //       }
// //     ];

// //     const items = [];

// //     for (const item of sources) {
// //       const requested = Number(item.amount) || 0;

// //       if (!Number.isFinite(requested) || requested < 0) {
// //         throw new Error(
// //           `Invalid amount in ${item.label}.`
// //         );
// //       }

// //       if (requested > item.available) {
// //         throw new Error(
// //           `Insufficient balance in ${item.label}.`
// //         );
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
// //   // FIRST STEP: VALIDATE AND SHOW CONFIRMATION
// //   // ==========================================

// //   const handlePreCreditCheck = async () => {
// //     if (loading) return;

// //     if (isLeader) {
// //       return showMessage(
// //         "Action Denied",
// //         "Leaders cannot credit funds from here.",
// //         "warning"
// //       );
// //     }

// //     if (!balances.isUserToppedUp) {
// //       return showMessage(
// //         "Top-up Required",
// //         "You must activate your package before crediting funds.",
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
// //       const items = buildCreditItems();

// //       const totalRequested = items.reduce(
// //         (sum, item) => sum + Number(item.amount),
// //         0
// //       );

// //       if (totalRequested <= 0) {
// //         return showMessage(
// //           "Amount Required",
// //           "Please enter an amount to credit.",
// //           "warning"
// //         );
// //       }

// //       if (totalRequested < 10) {
// //         return showMessage(
// //           "Minimum Amount",
// //           "Minimum credit amount is $10.",
// //           "warning"
// //         );
// //       }

// //       const fee = Math.round(totalRequested * 10) / 100;

// //       const net = Math.round(
// //         (totalRequested - fee) * 100
// //       ) / 100;

// //       const sources = items.map((item) => {
// //         if (item.source === "direct") return "Direct Income";
// //         if (item.source === "level") return "Level Income";
// //         if (item.source === "roi") return "ROI Income";

// //         return item.source;
// //       }).join(", ");

// //       setConfirmData({
// //         items,
// //         totalRequested,
// //         totalFeeDeducted: fee,
// //         netCreditAmount: net,
// //         sources
// //       });

// //     } catch (err) {
// //       showMessage(
// //         "Validation Error",
// //         err.message || "Unable to validate credit amount.",
// //         "error"
// //       );
// //     }
// //   };

// //   // ==========================================
// //   // SECOND STEP: ACTUAL WALLET CREDIT
// //   // ==========================================

// //   const proceedCredit = async () => {
// //     if (!confirmData || loading) return;

// //     try {
// //       setLoading(true);

// //       const response = await api.post(
// //         "/wallet/credit-to-wallet",
// //         {
// //           transactionPassword,
// //           items: confirmData.items
// //         },
// //         {
// //           headers: {
// //             Authorization: `Bearer ${token}`
// //           }
// //         }
// //       );

// //       const creditedAmount =
// //         Number(response.data?.netAmount) ||
// //         confirmData.netCreditAmount;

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

// //         amount: creditedAmount,

// //         source: confirmData.sources || "Credit To Wallet"
// //       });

// //       setConfirmData(null);
// //       setSuccessOpen(true);

// //       setCredits({
// //         direct: "",
// //         level: "",
// //         roi: ""
// //       });

// //       setTransactionPassword("");

// //       await fetchData();

// //     } catch (err) {
// //       console.error("Credit wallet error:", err);

// //       setConfirmData(null);

// //       showMessage(
// //         "Credit Failed",
// //         err.response?.data?.message ||
// //           err.message ||
// //           "Credit to wallet failed.",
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

// //   // ==========================================
// //   // UI
// //   // ==========================================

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

// //             {/* HEADER */}

// //             <div className="hp-withdraw-header">
// //               <div className="hp-withdraw-heading">

// //                 <div className="hp-withdraw-icon">
// //                   <Wallet size={19} />
// //                 </div>

// //                 <div>
// //                   <h2 className="hp-withdraw-title">
// //                     Credit To Wallet
// //                   </h2>

// //                   <div className="hp-withdraw-subtitle">
// //                     Wallet Transfer
// //                   </div>
// //                 </div>

// //               </div>

// //               <button
// //                 type="button"
// //                 onClick={() =>
// //                   confirmData
// //                     ? setConfirmData(null)
// //                     : onClose()
// //                 }
// //                 className="hp-withdraw-close"
// //                 aria-label="Close"
// //                 disabled={loading}
// //               >
// //                 <X size={17} />
// //               </button>
// //             </div>

// //             {/* CONFIRMATION SCREEN */}

// //             {confirmData ? (
// //               <div className="hp-withdraw-confirm">

// //                 <div className="hp-withdraw-confirm-icon">
// //                   <AlertTriangle size={27} />
// //                 </div>

// //                 <h3 className="hp-withdraw-confirm-title">
// //                   Review Wallet Credit
// //                 </h3>

// //                 <p className="hp-withdraw-confirm-desc">
// //                   Please review your credit details carefully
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
// //                       Wallet Credit Amount (90%)
// //                     </span>

// //                     <span
// //                       className="hp-withdraw-report-value"
// //                       style={{ color: "#08783f" }}
// //                     >
// //                       ${money(confirmData.netCreditAmount)}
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
// //                     onClick={proceedCredit}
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
// //                         Confirm Credit
// //                       </>
// //                     )}
// //                   </button>

// //                 </div>
// //               </div>
// //             ) : (

// //               <>
// //                 <div className="hp-withdraw-body">

// //                   {/* SUMMARY */}

// //                   <div className="hp-withdraw-summary">

// //                     <div className="hp-withdraw-summary-label">
// //                       Total Available Income
// //                     </div>

// //                     <div className="hp-withdraw-summary-amount">
// //                       ${money(totalAvailable)}
// //                     </div>

// //                     <div className="hp-withdraw-summary-note">
// //                       Includes available Direct Income, Level Income
// //                       and ROI Income balances.
// //                     </div>

// //                   </div>

// //                   {/* CURRENT WALLET BALANCE */}

// //                   <div
// //                     className="hp-withdraw-address"
// //                     style={{
// //                       marginTop: 11,
// //                       padding: 11,
// //                       border: "1px solid #dce9dc",
// //                       borderRadius: 10,
// //                       background: "#f8fbf7",
// //                       color: "#31543a",
// //                       fontSize: 10
// //                     }}
// //                   >
// //                     <strong>Current Wallet Balance</strong>

// //                     <div
// //                       style={{
// //                         marginTop: 5,
// //                         color: "#08783f",
// //                         fontSize: 17,
// //                         fontWeight: 950,
// //                         fontFamily: "monospace"
// //                       }}
// //                     >
// //                       ${money(balances.walletBalance)}
// //                     </div>
// //                   </div>

// //                   {/* INCOME SOURCES */}

// //                   <div className="hp-withdraw-section-title">
// //                     <Wallet size={14} />
// //                     Income Sources
// //                   </div>

// //                   {isLeader ? (
// //                     <div className="hp-withdraw-total">
// //                       <Info size={17} />
// //                       Leaders cannot credit funds from here.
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
// //                               CREDIT $
// //                             </span>

// //                             <input
// //                               type="number"
// //                               min="0"
// //                               max={income.balance}
// //                               step="0.01"
// //                               placeholder="Enter amount"
// //                               className="hp-withdraw-amount-input"
// //                               value={credits[income.key]}
// //                               onChange={(event) =>
// //                                 handleInputChange(
// //                                   event,
// //                                   income.key
// //                                 )
// //                               }
// //                               disabled={loading}
// //                             />

// //                           </div>
// //                         </div>
// //                       ))}

// //                       {/* TOTAL */}

// //                       <div className="hp-withdraw-total">

// //                         <div className="hp-withdraw-total-label">
// //                           Total Entered Amount
// //                         </div>

// //                         <div className="hp-withdraw-total-value">
// //                           ${money(totalEnteredAmount)}
// //                         </div>

// //                       </div>

// //                       {/* MINIMUM AMOUNT */}

// //                       <div
// //                         style={{
// //                           display: "flex",
// //                           alignItems: "center",
// //                           gap: 10,
// //                           width: "100%",
// //                           padding: 13,
// //                           marginTop: 10,
// //                           marginBottom: 14,
// //                           background: "linear-gradient(135deg,#f0fdf4,#fffbeb)",
// //                           border: "1px solid #cdebd5",
// //                           borderRadius: 12,
// //                           color: "#456b50",
// //                           fontSize: 13,
// //                           fontWeight: 600
// //                         }}
// //                       >
// //                         <span style={{ color: "#16803d" }}>
// //                           ⓘ
// //                         </span>

// //                         <span>
// //                           Minimum credit wallet amount is{" "}
// //                           <strong>$10</strong>
// //                         </span>
// //                       </div>

// //                       {/* FEE PREVIEW */}

// //                       <div
// //                         style={{
// //                           marginTop: 9,
// //                           padding: 11,
// //                           border: "1px solid #e0e9df",
// //                           borderRadius: 10,
// //                           background: "#f8fbf7"
// //                         }}
// //                       >

// //                         <div
// //                           style={{
// //                             display: "flex",
// //                             justifyContent: "space-between",
// //                             marginBottom: 7,
// //                             fontSize: 10,
// //                             color: "#718174"
// //                           }}
// //                         >
// //                           <span>Processing Fee (10%)</span>

// //                           <strong style={{ color: "#c44c4c" }}>
// //                             -${money(processingFee)}
// //                           </strong>
// //                         </div>

// //                         <div
// //                           style={{
// //                             display: "flex",
// //                             justifyContent: "space-between",
// //                             fontSize: 11,
// //                             color: "#08783f",
// //                             fontWeight: 950
// //                           }}
// //                         >
// //                           <span>Net Wallet Credit (90%)</span>

// //                           <span>
// //                             ${money(netCreditAmount)}
// //                           </span>
// //                         </div>

// //                       </div>

// //                       {/* PASSWORD */}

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

// //                 {/* FOOTER */}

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
// //                         onClick={handlePreCreditCheck}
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
// //                             Credit To Wallet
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

// //       {/* SUCCESS MODAL */}

// //       {successOpen && (
// //         <SuccessModal
// //           isOpen={successOpen}
// //           onClose={closeSuccess}
// //           type="credit_to_wallet"
// //           userId={successData.userId}
// //           userName={successData.userName}
// //           amount={successData.amount}
// //           source={successData.source}
// //         />
// //       )}

// //       {/* MESSAGE MODAL */}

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

// // export default CreditToWalletModal;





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
//   Eye,
//   EyeOff,
//   AlertTriangle,
//   CheckCircle2,
//   Lock,
//   LoaderCircle,
//   ArrowRight,
//   Info
// } from "lucide-react";

// const money = (value) => (Number(value) || 0).toFixed(2);

// const CreditToWalletModal = ({ userId, onClose }) => {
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

//   const [credits, setCredits] = useState({
//     direct: "",
//     level: "",
//     roi: ""
//   });

//   const [transactionPassword, setTransactionPassword] = useState("");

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
//   // FETCH WALLET AND INCOME DETAILS
//   // ==========================================

//   const fetchData = useCallback(async () => {
//     try {
//       const res = await api.get(
//         `/wallet/withdrawable/${userId}`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         }
//       );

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

//     } catch (err) {
//       console.error("Credit wallet fetch error:", err);

//       showMessage(
//         "Loading Error",
//         err.response?.data?.message ||
//           "Unable to load wallet details.",
//         "error"
//       );
//     }
//   }, [userId, token]);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   // ==========================================
//   // AVAILABLE INCOME
//   // ==========================================

//   const totalAvailable = useMemo(() => {
//     return (
//       balances.direct +
//       balances.level +
//       balances.roi
//     );
//   }, [
//     balances.direct,
//     balances.level,
//     balances.roi
//   ]);

//   // ==========================================
//   // TOTAL ENTERED AMOUNT
//   // ==========================================

//   const totalEnteredAmount = useMemo(() => {
//     return (
//       (Number(credits.direct) || 0) +
//       (Number(credits.level) || 0) +
//       (Number(credits.roi) || 0)
//     );
//   }, [credits]);

//   // ==========================================
//   // FEE CALCULATION
//   // ==========================================

//   const processingFee = useMemo(() => {
//     return Math.round(totalEnteredAmount * 10) / 100;
//   }, [totalEnteredAmount]);

//   const netCreditAmount = useMemo(() => {
//     return Math.round(
//       (totalEnteredAmount - processingFee) * 100
//     ) / 100;
//   }, [totalEnteredAmount, processingFee]);

//   // ==========================================
//   // INPUT HANDLER
//   // ==========================================

//   const handleInputChange = (event, source) => {
//     const value = event.target.value;

//     if (value === "" || /^\d*\.?\d{0,2}$/.test(value)) {
//       setCredits((previous) => ({
//         ...previous,
//         [source]: value
//       }));
//     }
//   };

//   // ==========================================
//   // BUILD CREDIT ITEMS
//   // ==========================================

//   const buildCreditItems = () => {
//     const sources = [
//       {
//         source: "direct",
//         amount: credits.direct,
//         available: balances.direct,
//         label: "Direct Income"
//       },
//       {
//         source: "level",
//         amount: credits.level,
//         available: balances.level,
//         label: "Level Income"
//       },
//       {
//         source: "roi",
//         amount: credits.roi,
//         available: balances.roi,
//         label: "ROI Income"
//       }
//     ];

//     const items = [];

//     for (const item of sources) {
//       const requested = Number(item.amount) || 0;

//       if (!Number.isFinite(requested) || requested < 0) {
//         throw new Error(
//           `Invalid amount in ${item.label}.`
//         );
//       }

//       if (requested > item.available) {
//         throw new Error(
//           `Insufficient balance in ${item.label}.`
//         );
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
//   // FIRST STEP: VALIDATE AND SHOW CONFIRMATION
//   // ==========================================

//   const handlePreCreditCheck = async () => {
//     if (loading) return;

//     if (isLeader) {
//       return showMessage(
//         "Action Denied",
//         "Leaders cannot credit funds from here.",
//         "warning"
//       );
//     }

//     if (!balances.isUserToppedUp) {
//       return showMessage(
//         "Top-up Required",
//         "You must activate your package before crediting funds.",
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
//       const items = buildCreditItems();

//       const totalRequested = items.reduce(
//         (sum, item) => sum + Number(item.amount),
//         0
//       );

//       if (totalRequested <= 0) {
//         return showMessage(
//           "Amount Required",
//           "Please enter an amount to credit.",
//           "warning"
//         );
//       }

//       if (totalRequested < 10) {
//         return showMessage(
//           "Minimum Amount",
//           "Minimum credit amount is $10.",
//           "warning"
//         );
//       }

//       const fee = Math.round(totalRequested * 10) / 100;

//       const net = Math.round(
//         (totalRequested - fee) * 100
//       ) / 100;

//       const sources = items.map((item) => {
//         if (item.source === "direct") return "Direct Income";
//         if (item.source === "level") return "Level Income";
//         if (item.source === "roi") return "ROI Income";

//         return item.source;
//       }).join(", ");

//       setConfirmData({
//         items,
//         totalRequested,
//         totalFeeDeducted: fee,
//         netCreditAmount: net,
//         sources
//       });

//     } catch (err) {
//       showMessage(
//         "Validation Error",
//         err.message || "Unable to validate credit amount.",
//         "error"
//       );
//     }
//   };

//   // ==========================================
//   // SECOND STEP: ACTUAL WALLET CREDIT
//   // ==========================================

//   const proceedCredit = async () => {
//     if (!confirmData || loading) return;

//     try {
//       setLoading(true);

//       const response = await api.post(
//         "/wallet/credit-to-wallet",
//         {
//           transactionPassword,
//           items: confirmData.items
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         }
//       );

//       const creditedAmount =
//         Number(response.data?.netAmount) ||
//         confirmData.netCreditAmount;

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

//         amount: creditedAmount,

//         source: confirmData.sources || "Credit To Wallet"
//       });

//       setConfirmData(null);
//       setSuccessOpen(true);

//       setCredits({
//         direct: "",
//         level: "",
//         roi: ""
//       });

//       setTransactionPassword("");

//       await fetchData();

//     } catch (err) {
//       console.error("Credit wallet error:", err);

//       setConfirmData(null);

//       showMessage(
//         "Credit Failed",
//         err.response?.data?.message ||
//           err.message ||
//           "Credit to wallet failed.",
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

//   // ==========================================
//   // UI
//   // ==========================================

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
//         .up-current{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:13px;padding:13px 15px;border:1px solid #514235;border-radius:13px;background:#241e19}
//         .up-current-label{color:#b69a7e;font-size:9px;font-weight:900;letter-spacing:.9px;text-transform:uppercase}
//         .up-current-value{margin-top:4px;color:#ead8c6;font:850 17px ui-monospace,monospace}
//         .up-section{margin-top:21px}
//         .up-section-title{margin:0;color:#eee1d3;font-size:12px;font-weight:900;letter-spacing:.8px;text-transform:uppercase}
//         .up-section-note{margin-top:5px;color:#9f8b79;font-size:10px}
//         .up-source-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px;margin-top:12px}
//         .up-source{min-width:0;padding:14px;border:1px solid #4b3c30;border-radius:14px;background:linear-gradient(145deg,#29221d,#211b17)}
//         .up-source-head{display:flex;align-items:center;justify-content:space-between;gap:7px}
//         .up-source-icon{width:31px;height:31px;display:grid;place-items:center;border-radius:10px;background:#44352c;color:#d8b995}
//         .up-source-title{margin-top:10px;color:#c9b7a5;font-size:9px;font-weight:900;letter-spacing:.8px;text-transform:uppercase}
//         .up-source-balance{margin-top:4px;color:#f0d7bd;font:850 16px ui-monospace,monospace}
//         .up-input-label{display:block;margin:13px 0 7px;color:#9f8b79;font-size:8px;font-weight:900;letter-spacing:.8px;text-transform:uppercase}
//         .up-amount{width:100%;height:42px;padding:0 11px;border:1px solid #514235;border-radius:10px;outline:none;background:#171310;color:#f4e9dd;font:750 12px ui-monospace,monospace}
//         .up-amount::placeholder{color:#78695d}
//         .up-amount:focus,.up-password:focus{border-color:#b69a7e;box-shadow:0 0 0 3px #b69a7e20}
//         .up-amount:disabled{opacity:.55;cursor:not-allowed}
//         .up-minimum{display:flex;align-items:center;gap:9px;margin-top:14px;padding:12px 14px;border:1px solid #514235;border-radius:12px;background:#241e19;color:#bda993;font-size:10px}
//         .up-minimum strong{color:#e4c9ad}
//         .up-fee{margin-top:13px;padding:14px 15px;border:1px solid #514235;border-radius:13px;background:#211b17}
//         .up-fee-row{display:flex;justify-content:space-between;gap:12px;padding:6px 0;color:#ad9b89;font-size:10px}
//         .up-fee-row strong{color:#e4c9ad;font:850 12px ui-monospace,monospace}
//         .up-fee-row.net{margin-top:4px;padding-top:11px;border-top:1px solid #514235;color:#d9c6b3;font-weight:900}
//         .up-fee-row.net strong{color:#f0d7bd;font-size:15px}
//         .up-security{margin-top:15px}
//         .up-password-wrap{position:relative}
//         .up-password{width:100%;height:47px;padding:0 45px 0 40px;border:1px solid #514235;border-radius:11px;outline:none;background:#171310;color:#f4e9dd;font:12px ui-monospace,monospace}
//         .up-password::placeholder{color:#78695d}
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
//         @media(max-width:620px){.up-screen{align-items:flex-end;padding:0}.up-panel{width:100%;max-height:97dvh;border-radius:22px 22px 0 0}.up-head{padding:16px 17px}.up-main{padding:17px}.up-source-grid{grid-template-columns:1fr;gap:8px}.up-source{display:grid;grid-template-columns:38px 1fr;column-gap:10px;padding:11px 12px}.up-source-icon{grid-row:1/3}.up-source-title{margin:0;align-self:end}.up-source-balance{margin:2px 0 0}.up-source .up-input-label,.up-source .up-amount{grid-column:1/-1}.up-footer{padding:13px 16px calc(13px + env(safe-area-inset-bottom))}.up-review{padding:18px 16px}}
//         @media(max-width:380px){.up-wallet-card{align-items:flex-start;flex-direction:column}.up-status{align-self:flex-start}.up-title{font-size:17px}}
//       `}</style>

//       {!successOpen && (
//         <div className="up-screen">
//           <section className="up-panel" role="dialog" aria-modal="true" aria-label="Credit to wallet">
//             <header className="up-head">
//               <div className="up-headline">
//                 <div className="up-mark"><Wallet size={20}/></div>
//                 <div>
//                   <div className="up-kicker">USDT Portal · Wallet</div>
//                   <h2 className="up-title">{confirmData ? "Review wallet credit" : "Credit to wallet"}</h2>
//                   <div className="up-sub">{confirmData ? "Verify the details before confirming" : "Transfer eligible income into your wallet balance"}</div>
//                 </div>
//               </div>
//               <button type="button" onClick={() => confirmData ? setConfirmData(null) : onClose()} className="up-close" aria-label="Close" disabled={loading}><X size={17}/></button>
//             </header>

//             {confirmData ? (
//               <div className="up-review">
//                 <h3 className="up-review-title">Confirm wallet credit</h3>
//                 <p className="up-review-copy">Please verify the breakdown below before submitting your wallet credit request.</p>
//                 <div className="up-report">
//                   <div className="up-report-row"><span className="up-report-label">Requested amount</span><span className="up-report-value">${money(confirmData.totalRequested)}</span></div>
//                   <div className="up-report-row"><span className="up-report-label">Processing fee (10%)</span><span className="up-report-value" style={{color:"#d58c78"}}>-${money(confirmData.totalFeeDeducted)}</span></div>
//                   <div className="up-report-row"><span className="up-report-label">Net wallet credit (90%)</span><span className="up-report-value" style={{color:"#c2a98f"}}>${money(confirmData.netCreditAmount)}</span></div>
//                   <div className="up-report-row"><span className="up-report-label">Selected sources</span><span className="up-report-value">{confirmData.sources}</span></div>
//                 </div>
//                 <div className="up-review-actions">
//                   <button type="button" onClick={() => setConfirmData(null)} disabled={loading} className="up-btn up-cancel">Edit details</button>
//                   <button type="button" onClick={proceedCredit} disabled={loading} className="up-btn up-submit">{loading ? <><LoaderCircle size={15}/> Processing</> : <><CheckCircle2 size={15}/> Confirm credit</>}</button>
//                 </div>
//               </div>
//             ) : (
//               <>
//                 <main className="up-main">
//                   <div className="up-label-row"><span>Source wallet · Income balances only</span><span className="up-label-note">USDT</span></div>
//                   <section className="up-wallet-card">
//                     <div className="up-wallet-info">
//                       <div className="up-wallet-name">Total available income</div>
//                       <div className="up-wallet-amount">${money(totalAvailable)} USDT</div>
//                       <div className="up-wallet-caption">Direct Income · Level Income · ROI Income</div>
//                     </div>
//                     <span className="up-status">{isLeader ? "Restricted" : "Available"}</span>
//                   </section>

//                   <section className="up-current">
//                     <div><div className="up-current-label">Current wallet balance</div><div className="up-current-value">${money(balances.walletBalance)} USDT</div></div>
//                     <div className="up-source-icon"><Wallet size={17}/></div>
//                   </section>

//                   <section className="up-section">
//                     <h3 className="up-section-title">Income sources</h3>
//                     <div className="up-section-note">Available balance in each income category.</div>
//                     {isLeader ? (
//                       <div className="up-minimum"><Info size={15}/> Leaders cannot credit funds from here.</div>
//                     ) : (
//                       <div className="up-source-grid">
//                         {incomeCards.map((income) => (
//                           <section className="up-source" key={income.key}>
//                             <div className="up-source-head"><div className="up-source-icon">{income.icon}</div></div>
//                             <div className="up-source-title">{income.title}</div>
//                             <div className="up-source-balance">${money(income.balance)}</div>
//                             <label className="up-input-label" htmlFor={`credit-${income.key}`}>Credit amount · USDT</label>
//                             <input id={`credit-${income.key}`} type="number" min="0" max={income.balance} step="0.01" placeholder="0.00" className="up-amount" value={credits[income.key]} onChange={(event) => handleInputChange(event,income.key)} disabled={loading}/>
//                           </section>
//                         ))}
//                       </div>
//                     )}
//                   </section>

//                   {!isLeader && (
//                     <>
//                       <div className="up-minimum"><Info size={15}/><span>Minimum credit amount is <strong>$10 USDT</strong>.</span></div>

//                       <section className="up-fee">
//                         <div className="up-fee-row"><span>Total amount entered</span><strong>${money(totalEnteredAmount)}</strong></div>
//                         <div className="up-fee-row"><span>Processing fee (10%)</span><strong style={{color:"#d58c78"}}>-${money(processingFee)}</strong></div>
//                         <div className="up-fee-row net"><span>Net wallet credit (90%)</span><strong>${money(netCreditAmount)}</strong></div>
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
//                       <button type="button" onClick={handlePreCreditCheck} disabled={loading} className="up-btn up-submit">{loading ? <><LoaderCircle size={15}/> Checking</> : <>Review credit <ArrowRight size={15}/></>}</button>
//                     </>
//                   )}
//                 </footer>
//               </>
//             )}
//           </section>
//         </div>
//       )}

//       {successOpen && (
//         <SuccessModal isOpen={successOpen} onClose={closeSuccess} type="credit_to_wallet" userId={successData.userId} userName={successData.userName} amount={successData.amount} source={successData.source}/>
//       )}

//       {messageModal.open && (
//         <MessageModal isOpen={messageModal.open} title={messageModal.title} message={messageModal.message} type={messageModal.type} onClose={() => setMessageModal((previous) => ({...previous,open:false}))}/>
//       )}
//     </>
//   );
// };

// export default CreditToWalletModal;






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
  Eye,
  EyeOff,
  AlertTriangle,
  CheckCircle2,
  Lock,
  LoaderCircle,
  ArrowRight,
  Info
} from "lucide-react";

const money = (value) => (Number(value) || 0).toFixed(2);

const CreditToWalletModal = ({ userId, onClose }) => {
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

  const [credits, setCredits] = useState({
    direct: "",
    level: "",
    roi: ""
  });

  const [transactionPassword, setTransactionPassword] = useState("");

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
  // FETCH WALLET AND INCOME DETAILS
  // ==========================================

  const fetchData = useCallback(async () => {
    try {
      const res = await api.get(
        `/wallet/withdrawable/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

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

    } catch (err) {
      console.error("Credit wallet fetch error:", err);

      showMessage(
        "Loading Error",
        err.response?.data?.message ||
          "Unable to load wallet details.",
        "error"
      );
    }
  }, [userId, token]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ==========================================
  // AVAILABLE INCOME
  // ==========================================

  const totalAvailable = useMemo(() => {
    return (
      balances.direct +
      balances.level +
      balances.roi
    );
  }, [
    balances.direct,
    balances.level,
    balances.roi
  ]);

  // ==========================================
  // TOTAL ENTERED AMOUNT
  // ==========================================

  const totalEnteredAmount = useMemo(() => {
    return (
      (Number(credits.direct) || 0) +
      (Number(credits.level) || 0) +
      (Number(credits.roi) || 0)
    );
  }, [credits]);

  // ==========================================
  // FEE CALCULATION
  // ==========================================

  const processingFee = useMemo(() => {
    return Math.round(totalEnteredAmount * 10) / 100;
  }, [totalEnteredAmount]);

  const netCreditAmount = useMemo(() => {
    return Math.round(
      (totalEnteredAmount - processingFee) * 100
    ) / 100;
  }, [totalEnteredAmount, processingFee]);

  // ==========================================
  // INPUT HANDLER
  // ==========================================

  const handleInputChange = (event, source) => {
    const value = event.target.value;

    if (value === "" || /^\d*\.?\d{0,2}$/.test(value)) {
      setCredits((previous) => ({
        ...previous,
        [source]: value
      }));
    }
  };

  // ==========================================
  // BUILD CREDIT ITEMS
  // ==========================================

  const buildCreditItems = () => {
    const sources = [
      {
        source: "direct",
        amount: credits.direct,
        available: balances.direct,
        label: "Direct Income"
      },
      {
        source: "level",
        amount: credits.level,
        available: balances.level,
        label: "Level Income"
      },
      {
        source: "roi",
        amount: credits.roi,
        available: balances.roi,
        label: "ROI Income"
      }
    ];

    const items = [];

    for (const item of sources) {
      const requested = Number(item.amount) || 0;

      if (!Number.isFinite(requested) || requested < 0) {
        throw new Error(
          `Invalid amount in ${item.label}.`
        );
      }

      if (requested > item.available) {
        throw new Error(
          `Insufficient balance in ${item.label}.`
        );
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
  // FIRST STEP: VALIDATE AND SHOW CONFIRMATION
  // ==========================================

  const handlePreCreditCheck = async () => {
    if (loading) return;

    if (isLeader) {
      return showMessage(
        "Action Denied",
        "Leaders cannot credit funds from here.",
        "warning"
      );
    }

    if (!balances.isUserToppedUp) {
      return showMessage(
        "Top-up Required",
        "You must activate your package before crediting funds.",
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
      const items = buildCreditItems();

      const totalRequested = items.reduce(
        (sum, item) => sum + Number(item.amount),
        0
      );

      if (totalRequested <= 0) {
        return showMessage(
          "Amount Required",
          "Please enter an amount to credit.",
          "warning"
        );
      }

      if (totalRequested < 10) {
        return showMessage(
          "Minimum Amount",
          "Minimum credit amount is $10.",
          "warning"
        );
      }

      const fee = Math.round(totalRequested * 10) / 100;

      const net = Math.round(
        (totalRequested - fee) * 100
      ) / 100;

      const sources = items.map((item) => {
        if (item.source === "direct") return "Direct Income";
        if (item.source === "level") return "Level Income";
        if (item.source === "roi") return "ROI Income";

        return item.source;
      }).join(", ");

      setConfirmData({
        items,
        totalRequested,
        totalFeeDeducted: fee,
        netCreditAmount: net,
        sources
      });

    } catch (err) {
      showMessage(
        "Validation Error",
        err.message || "Unable to validate credit amount.",
        "error"
      );
    }
  };

  // ==========================================
  // SECOND STEP: ACTUAL WALLET CREDIT
  // ==========================================

  const proceedCredit = async () => {
    if (!confirmData || loading) return;

    try {
      setLoading(true);

      const response = await api.post(
        "/wallet/credit-to-wallet",
        {
          transactionPassword,
          items: confirmData.items
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const creditedAmount =
        Number(response.data?.netAmount) ||
        confirmData.netCreditAmount;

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

        amount: creditedAmount,

        source: confirmData.sources || "Credit To Wallet"
      });

      setConfirmData(null);
      setSuccessOpen(true);

      setCredits({
        direct: "",
        level: "",
        roi: ""
      });

      setTransactionPassword("");

      await fetchData();

    } catch (err) {
      console.error("Credit wallet error:", err);

      setConfirmData(null);

      showMessage(
        "Credit Failed",
        err.response?.data?.message ||
          err.message ||
          "Credit to wallet failed.",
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

  // ==========================================
  // UI
  // ==========================================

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
        .up-current{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:13px;padding:13px 15px;border:1px solid #C7D7EB;border-radius:13px;background:#F1F6FF}
        .up-current-label{color:#D6A51D;font-size:9px;font-weight:900;letter-spacing:.9px;text-transform:uppercase}
        .up-current-value{margin-top:4px;color:#102A56;font:850 17px ui-monospace,monospace}
        .up-section{margin-top:21px}
        .up-section-title{margin:0;color:#eee1d3;font-size:12px;font-weight:900;letter-spacing:.8px;text-transform:uppercase}
        .up-section-note{margin-top:5px;color:#9f8b79;font-size:10px}
        .up-source-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px;margin-top:12px}
        .up-source{min-width:0;padding:14px;border:1px solid #4b3c30;border-radius:14px;background:linear-gradient(145deg,#29221d,#F5F8FE)}
        .up-source-head{display:flex;align-items:center;justify-content:space-between;gap:7px}
        .up-source-icon{width:31px;height:31px;display:grid;place-items:center;border-radius:10px;background:#EAF1FC;color:#d8b995}
        .up-source-title{margin-top:10px;color:#c9b7a5;font-size:9px;font-weight:900;letter-spacing:.8px;text-transform:uppercase}
        .up-source-balance{margin-top:4px;color:#0D4A9B;font:850 16px ui-monospace,monospace}
        .up-input-label{display:block;margin:13px 0 7px;color:#9f8b79;font-size:8px;font-weight:900;letter-spacing:.8px;text-transform:uppercase}
        .up-amount{width:100%;height:42px;padding:0 11px;border:1px solid #C7D7EB;border-radius:10px;outline:none;background:#FFFFFF;color:#102A56;font:750 12px ui-monospace,monospace}
        .up-amount::placeholder{color:#78695d}
        .up-amount:focus,.up-password:focus{border-color:#D6A51D;box-shadow:0 0 0 3px #D6A51D20}
        .up-amount:disabled{opacity:.55;cursor:not-allowed}
        .up-minimum{display:flex;align-items:center;gap:9px;margin-top:14px;padding:12px 14px;border:1px solid #C7D7EB;border-radius:12px;background:#F1F6FF;color:#526987;font-size:10px}
        .up-minimum strong{color:#082E70}
        .up-fee{margin-top:13px;padding:14px 15px;border:1px solid #C7D7EB;border-radius:13px;background:#F5F8FE}
        .up-fee-row{display:flex;justify-content:space-between;gap:12px;padding:6px 0;color:#607493;font-size:10px}
        .up-fee-row strong{color:#082E70;font:850 12px ui-monospace,monospace}
        .up-fee-row.net{margin-top:4px;padding-top:11px;border-top:1px solid #C7D7EB;color:#d9c6b3;font-weight:900}
        .up-fee-row.net strong{color:#0D4A9B;font-size:15px}
        .up-security{margin-top:15px}
        .up-password-wrap{position:relative}
        .up-password{width:100%;height:47px;padding:0 45px 0 40px;border:1px solid #C7D7EB;border-radius:11px;outline:none;background:#FFFFFF;color:#102A56;font:12px ui-monospace,monospace}
        .up-password::placeholder{color:#78695d}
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
        @media(max-width:620px){.up-screen{align-items:flex-end;padding:0}.up-panel{width:100%;max-height:97dvh;border-radius:22px 22px 0 0}.up-head{padding:16px 17px}.up-main{padding:17px}.up-source-grid{grid-template-columns:1fr;gap:8px}.up-source{display:grid;grid-template-columns:38px 1fr;column-gap:10px;padding:11px 12px}.up-source-icon{grid-row:1/3}.up-source-title{margin:0;align-self:end}.up-source-balance{margin:2px 0 0}.up-source .up-input-label,.up-source .up-amount{grid-column:1/-1}.up-footer{padding:13px 16px calc(13px + env(safe-area-inset-bottom))}.up-review{padding:18px 16px}}
        @media(max-width:380px){.up-wallet-card{align-items:flex-start;flex-direction:column}.up-status{align-self:flex-start}.up-title{font-size:17px}}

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
        .up-current{background:#F1F6FF!important;border-color:#C7D7EB!important}
        .up-current-label{color:#526987!important}
        .up-current-value{color:#0D4A9B!important}
        .up-section-title{color:#082E70!important}
        .up-section-note{color:#607493!important}
        .up-source{background:linear-gradient(145deg,#FFFFFF,#F1F6FF)!important;border-color:#C7D7EB!important}
        .up-source-icon{background:#EAF1FC!important;color:#0D4A9B!important}
        .up-source-title{color:#526987!important}
        .up-source-balance{color:#0D4A9B!important}
        .up-input-label{color:#526987!important}
        .up-amount,.up-password{background:#FFFFFF!important;border-color:#B9CBE3!important;color:#102A56!important}
        .up-amount::placeholder,.up-password::placeholder{color:#8292A8!important}
        .up-amount:focus,.up-password:focus{border-color:#0D4A9B!important;box-shadow:0 0 0 3px rgba(13,74,155,.12)!important}
        .up-minimum{background:#FFF8E8!important;border-color:#D6A51D!important;color:#795B0B!important}
        .up-minimum strong{color:#082E70!important}
        .up-fee{background:#F5F8FE!important;border-color:#C7D7EB!important}
        .up-fee-row{color:#526987!important}
        .up-fee-row strong{color:#102A56!important}
        .up-fee-row.net{border-top-color:#D8E3F3!important;color:#082E70!important}
        .up-fee-row.net strong{color:#0D4A9B!important}
        .up-lock,.up-eye{color:#0D4A9B!important}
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
          <section className="up-panel" role="dialog" aria-modal="true" aria-label="Credit to wallet">
            <header className="up-head">
              <div className="up-headline">
                <div className="up-mark"><Wallet size={20}/></div>
                <div>
                  <div className="up-kicker">ONPASSIVE GLOBAL · WALLET</div>
                  <h2 className="up-title">{confirmData ? "Review wallet credit" : "Fund to wallet"}</h2>
                  <div className="up-sub">{confirmData ? "Verify the details before confirming" : "Transfer eligible income into your wallet balance"}</div>
                </div>
              </div>
              <button type="button" onClick={() => confirmData ? setConfirmData(null) : onClose()} className="up-close" aria-label="Close" disabled={loading}><X size={17}/></button>
            </header>

            {confirmData ? (
              <div className="up-review">
                <h3 className="up-review-title">Confirm wallet credit</h3>
                <p className="up-review-copy">Please verify the breakdown below before submitting your wallet credit request.</p>
                <div className="up-report">
                  <div className="up-report-row"><span className="up-report-label">Requested amount</span><span className="up-report-value">${money(confirmData.totalRequested)}</span></div>
                  <div className="up-report-row"><span className="up-report-label">Processing fee (10%)</span><span className="up-report-value" style={{color:"#d58c78"}}>-${money(confirmData.totalFeeDeducted)}</span></div>
                  <div className="up-report-row"><span className="up-report-label">Net wallet credit (90%)</span><span className="up-report-value" style={{color:"#D6A51D"}}>${money(confirmData.netCreditAmount)}</span></div>
                  <div className="up-report-row"><span className="up-report-label">Selected sources</span><span className="up-report-value">{confirmData.sources}</span></div>
                </div>
                <div className="up-review-actions">
                  <button type="button" onClick={() => setConfirmData(null)} disabled={loading} className="up-btn up-cancel">Edit details</button>
                  <button type="button" onClick={proceedCredit} disabled={loading} className="up-btn up-submit">{loading ? <><LoaderCircle size={15}/> Processing</> : <><CheckCircle2 size={15}/> Confirm credit</>}</button>
                </div>
              </div>
            ) : (
              <>
                <main className="up-main">
                  <div className="up-label-row"><span>Source wallet · Income balances only</span><span className="up-label-note">USDT</span></div>
                  <section className="up-wallet-card">
                    <div className="up-wallet-info">
                      <div className="up-wallet-name">Total available income</div>
                      <div className="up-wallet-amount">${money(totalAvailable)} USDT</div>
                      <div className="up-wallet-caption">Direct Income · Level Income · ROI Income</div>
                    </div>
                    <span className="up-status">{isLeader ? "Restricted" : "Available"}</span>
                  </section>

                  <section className="up-current">
                    <div><div className="up-current-label">Current wallet balance</div><div className="up-current-value">${money(balances.walletBalance)} USDT</div></div>
                    <div className="up-source-icon"><Wallet size={17}/></div>
                  </section>

                  <section className="up-section">
                    <h3 className="up-section-title">Income sources</h3>
                    <div className="up-section-note">Available balance in each income category.</div>
                    {isLeader ? (
                      <div className="up-minimum"><Info size={15}/> Leaders cannot credit funds from here.</div>
                    ) : (
                      <div className="up-source-grid">
                        {incomeCards.map((income) => (
                          <section className="up-source" key={income.key}>
                            <div className="up-source-head"><div className="up-source-icon">{income.icon}</div></div>
                            <div className="up-source-title">{income.title}</div>
                            <div className="up-source-balance">${money(income.balance)}</div>
                            <label className="up-input-label" htmlFor={`credit-${income.key}`}>Credit amount · USDT</label>
                            <input id={`credit-${income.key}`} type="number" min="0" max={income.balance} step="0.01" placeholder="0.00" className="up-amount" value={credits[income.key]} onChange={(event) => handleInputChange(event,income.key)} disabled={loading}/>
                          </section>
                        ))}
                      </div>
                    )}
                  </section>

                  {!isLeader && (
                    <>
                      <div className="up-minimum"><Info size={15}/><span>Minimum credit amount is <strong>$10 USDT</strong>.</span></div>

                      <section className="up-fee">
                        <div className="up-fee-row"><span>Total amount entered</span><strong>${money(totalEnteredAmount)}</strong></div>
                        <div className="up-fee-row"><span>Processing fee (10%)</span><strong style={{color:"#d58c78"}}>-${money(processingFee)}</strong></div>
                        <div className="up-fee-row net"><span>Net wallet credit (90%)</span><strong>${money(netCreditAmount)}</strong></div>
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
                      <button type="button" onClick={handlePreCreditCheck} disabled={loading} className="up-btn up-submit">{loading ? <><LoaderCircle size={15}/> Checking</> : <>Review credit <ArrowRight size={15}/></>}</button>
                    </>
                  )}
                </footer>
              </>
            )}
          </section>
        </div>
      )}

      {successOpen && (
        <SuccessModal isOpen={successOpen} onClose={closeSuccess} type="credit_to_wallet" userId={successData.userId} userName={successData.userName} amount={successData.amount} source={successData.source}/>
      )}

      {messageModal.open && (
        <MessageModal isOpen={messageModal.open} title={messageModal.title} message={messageModal.message} type={messageModal.type} onClose={() => setMessageModal((previous) => ({...previous,open:false}))}/>
      )}
    </>
  );
};

export default CreditToWalletModal;
