 

// import React, { useEffect, useState } from "react";
// import api from "../../api/axios";
// import {
//   Search,
//   ChevronLeft,
//   ChevronRight,
//   Wallet,
//   History,
//   ArrowDownLeft,
//   ArrowUpRight,
//   ArrowRightLeft,
//   Zap,
//   Landmark,
//   AlertCircle,
//   CalendarDays,
//   RefreshCw,
//   X,
//   FileText,
// } from "lucide-react";

// const WalletHistory = () => {
//   const [transactions, setTransactions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [typeFilter, setTypeFilter] = useState("all");
//   const [userId, setUserId] = useState(null);
//   const [userRole, setUserRole] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);

//   const allTypes = [
//     "deposit",
//     "credit_to_wallet",
//     "credit",
//     "transfer",
//     "topup",
//     "debit_topup",
//     "withdrawal",
//     "manual_credit",
//     "manual_debit",
//     "fast_track",
//     "convert_to_cct",
//   ];

//   const dropdownTypes = [
//     "all",
//     "deposit",
//     "credit_to_wallet",
//     "credit",
//     "transfer",
//     "topup",
//     "withdrawal",
//     "fast_track",
//     "convert_to_cct",
//   ];

//   useEffect(() => {
//     const userStr = localStorage.getItem("user");

//     if (!userStr) {
//       setError("User not found.");
//       setLoading(false);
//       return;
//     }

//     try {
//       const parsedUser = JSON.parse(userStr);

//       if (!parsedUser?.userId) {
//         throw new Error("Invalid user");
//       }

//       setUserId(String(parsedUser.userId));
//       setUserRole(parsedUser.role ? parsedUser.role.toLowerCase() : "");
//       fetchWalletHistory(String(parsedUser.userId));
//     } catch {
//       setError("Invalid user.");
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     setCurrentPage(1);
//   }, [searchTerm, typeFilter]);

//   const fetchWalletHistory = async (uid) => {
//     try {
//       setLoading(true);
//       setError("");

//       const res = await api.get(
//         `/wallet/history/${uid}?t=${new Date().getTime()}`
//       );

//       let txns = [];

//       if (res.data && Array.isArray(res.data.history)) {
//         txns = res.data.history;
//       } else if (Array.isArray(res.data)) {
//         txns = res.data;
//       }

//       const formattedHistory = txns
//         .filter((t) => allTypes.includes(t.type))
//         .filter((t) => {
//           const desc = (t.description || "").toLowerCase();

//           // Duplicate entry protection for wallet transfers
//           if (t.type === "transfer") {
//             const isSender =
//               String(t.fromUserId) === String(uid) ||
//               String(t.userId) === String(uid);

//             const isReceiver = String(t.toUserId) === String(uid);

//             if (!isSender && !isReceiver) return false;
//             if (isReceiver && !isSender && desc.includes("transferred")) {
//               return false;
//             }
//             if (isSender && !isReceiver && desc.includes("received")) {
//               return false;
//             }
//           }

//           // Hide excluded bonus and community entries
//           return !(
//             desc.includes("auto-pool") ||
//             desc.includes("pool level") ||
//             desc.includes("pool income") ||
//             desc.includes("singel leg") ||
//             desc.includes("single leg") ||
//             desc.includes("community income") ||
//             desc.includes("unlocked") ||
//             desc.includes("instant leader staking bonus") ||
//             desc.includes("instant leader bonus") ||
//             desc.includes("instant bonus from downline")
//           );
//         })
//         .map((t) => {
//           let val = 0;

//           if (
//             t.amount &&
//             typeof t.amount === "object" &&
//             t.amount.$numberDecimal
//           ) {
//             val = parseFloat(t.amount.$numberDecimal);
//           } else if (t.amount !== undefined && t.amount !== null) {
//             val = parseFloat(t.amount);
//           } else {
//             val = parseFloat(t.grossAmount || 0);
//           }

//           return {
//             ...t,
//             date: t.createdAt || t.date,
//             rawAmount: Number.isNaN(val) ? 0 : val,
//           };
//         });

//       const uniqueTxns = [];
//       const seenTxnIds = new Set();

//       for (const txn of formattedHistory) {
//         if (!seenTxnIds.has(txn._id)) {
//           seenTxnIds.add(txn._id);
//           uniqueTxns.push(txn);
//         }
//       }

//       uniqueTxns.sort((a, b) => new Date(a.date) - new Date(b.date));
//       setTransactions(uniqueTxns);
//     } catch (err) {
//       console.error("Fetch Error:", err);
//       setError("Failed to load history.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Main wallet balance calculation
//   const calculateBalances = () => {
//     let runningBalance = 0;

//     return transactions.map((txn) => {
//       let mathImpact = 0;
//       let colorStyle = "text-slate-800";
//       let operator = "";
//       let finalDescription = txn.description || "";
//       let displayTypeUI = "UNKNOWN";
//       let icon = <History size={14} />;

//       const amt = Number(txn.rawAmount || 0);
//       const myId = String(userId);
//       const fromId = txn.fromUserId ? String(txn.fromUserId) : "";
//       const toId = txn.toUserId ? String(txn.toUserId) : "";
//       const txnOwnerId = String(txn.userId);

//       switch (txn.type) {
//         case "deposit":
//         case "manual_credit":
//         case "credit_to_wallet":
//         case "credit":
//           mathImpact = amt;
//           colorStyle = "text-green-600";
//           operator = "+";
//           displayTypeUI = "CREDIT";
//           icon = <ArrowDownLeft size={14} className="text-green-600" />;
//           break;

//         case "fast_track":
//           mathImpact = amt;
//           colorStyle = "text-blue-600";
//           operator = "+";
//           displayTypeUI = "FAST TRACK";
//           icon = <Zap size={14} className="text-blue-600" />;
//           break;

//         case "convert_to_cct":
//           mathImpact = -amt;
//           colorStyle = "text-purple-600";
//           operator = "-";
//           displayTypeUI = "CONVERTED";
//           icon = <ArrowRightLeft size={14} className="text-purple-600" />;
//           break;

//         case "manual_debit":
//           mathImpact = -amt;
//           colorStyle = "text-red-600";
//           operator = "-";
//           displayTypeUI = "DEBIT";
//           icon = <ArrowUpRight size={14} className="text-red-600" />;
//           break;

//         case "withdrawal":
//           mathImpact =
//             txn.status === "success" || txn.status === "completed"
//               ? -amt
//               : 0;

//           colorStyle = "text-slate-500";
//           operator = mathImpact < 0 ? "-" : "";
//           displayTypeUI = "WITHDRAWAL";
//           icon = <Landmark size={14} className="text-slate-500" />;
//           break;

//         case "transfer":
//           if (toId === myId) {
//             mathImpact = amt;
//             colorStyle = "text-green-600";
//             operator = "+";
//             displayTypeUI = "RECEIVED";
//             icon = <ArrowDownLeft size={14} className="text-green-600" />;
//             finalDescription = `Received $${amt} from ID #${fromId || txnOwnerId}`;
//           } else if (
//             fromId === myId ||
//             (!fromId && txnOwnerId === myId)
//           ) {
//             mathImpact = -amt;
//             colorStyle = "text-red-600";
//             operator = "-";
//             displayTypeUI = "SENT P2P";
//             icon = <ArrowRightLeft size={14} className="text-red-600" />;
//           }
//           break;

//         case "topup":
//         case "debit_topup": {
//           displayTypeUI = "TOPUP";
//           icon = <Zap size={14} className="text-yellow-600" />;

//           const isMyMoneySpent =
//             fromId === myId || (!fromId && txnOwnerId === myId);

//           if (isMyMoneySpent) {
//             if (amt === 10 && finalDescription.includes("Pre-launch")) {
//               mathImpact = 0;
//               colorStyle = "text-yellow-600";
//               operator = "";
//             } else if (
//               userRole === "leader" ||
//               finalDescription.toLowerCase().includes("leader")
//             ) {
//               mathImpact = 0;
//               colorStyle = "text-slate-500";
//               operator = "";
//             } else {
//               mathImpact = -amt;
//               colorStyle = "text-red-600";
//               operator = "-";
//             }
//           } else {
//             mathImpact = 0;
//             colorStyle = "text-slate-500";
//             operator = "";
//           }
//           break;
//         }

//         default:
//           break;
//       }

//       // Preserve existing main-wallet treatment for separately allocated credits.
//       const descLower = finalDescription.toLowerCase();

//       const isCCTAddition =
//         descLower.includes("cct wallet") ||
//         descLower.includes("to cct") ||
//         descLower.includes("cct bonus");

//       const isStakingOrConvert =
//         txn.type === "convert_to_cct" ||
//         descLower.includes("staked") ||
//         descLower.includes("convert");

//       const txnDate = new Date(txn.date);
//       const june30 = new Date("2026-06-30T00:00:00");

//       if (
//         txnDate >= june30 &&
//         isCCTAddition &&
//         !isStakingOrConvert &&
//         mathImpact > 0
//       ) {
//         mathImpact = 0;
//         operator = "";
//       }

//       if (userRole !== "leader") {
//         runningBalance += mathImpact;
//       }

//       const finalFormattedAmt = `${operator} $${(amt || 0).toFixed(2)}`;

//       return {
//         ...txn,
//         description: finalDescription,
//         balance:
//           userRole === "leader" ? "0.00" : (runningBalance || 0).toFixed(2),
//         colorStyle,
//         formattedAmount: finalFormattedAmt,
//         displayTypeUI,
//         icon,
//         fromIdSafe: fromId,
//         toIdSafe: toId,
//         txnOwnerIdSafe: txnOwnerId,
//       };
//     });
//   };

//   const processedData = calculateBalances();

//   const currentWalletBalance =
//     processedData.length > 0
//       ? processedData[processedData.length - 1].balance
//       : "0.00";

//   const filtered = processedData.filter((txn) => {
//     const s = searchTerm.toLowerCase();

//     const matchesType =
//       typeFilter === "all" || txn.type === typeFilter;

//     const matchesSearch =
//       txn.displayTypeUI.toLowerCase().includes(s) ||
//       txn.description?.toLowerCase().includes(s) ||
//       txn.fromIdSafe.includes(s) ||
//       txn.toIdSafe.includes(s) ||
//       txn.txnOwnerIdSafe.includes(s);

//     return matchesType && matchesSearch;
//   });

//   const reversedData = [...filtered].reverse();
//   const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentItems = reversedData.slice(
//     indexOfFirstItem,
//     indexOfLastItem
//   );

//   const getPartyInfo = (txn) => {
//     if (txn.type === "fast_track") {
//       return txn.fromIdSafe ? `From: ${txn.fromIdSafe}` : "-";
//     }

//     if (
//       txn.fromIdSafe === String(userId) &&
//       txn.toIdSafe === String(userId)
//     ) {
//       return "Self";
//     }

//     if (txn.fromIdSafe === String(userId)) {
//       return `To: ${txn.toIdSafe}`;
//     }

//     if (txn.toIdSafe === String(userId)) {
//       return `From: ${txn.fromIdSafe}`;
//     }

//     if (
//       txn.type === "topup" &&
//       !txn.fromIdSafe &&
//       txn.txnOwnerIdSafe === String(userId)
//     ) {
//       return "Self";
//     }

//     return "-";
//   };

//   const getDateParts = (value) => {
//     const date = new Date(value);

//     if (Number.isNaN(date.getTime())) {
//       return { date: "-", time: "-" };
//     }

//     return {
//       date: date.toLocaleDateString("en-GB", {
//         day: "2-digit",
//         month: "short",
//         year: "numeric",
//       }),
//       time: date.toLocaleTimeString("en-US", {
//         hour: "2-digit",
//         minute: "2-digit",
//         hour12: true,
//       }),
//     };
//   };

//   const getDetails = (description) => {
//     return description
//       ? description
//           .replace(/leader settlement:?\s*/gi, "")
//           .replace(/pool/gi, "Community Income")
//           .replace(/\b(?:leader|free|showcase)\b/gi, "")
//           .replace(/\s+/g, " ")
//           .trim() || "-"
//       : "-";
//   };

//   return (
//     <div className="w-full max-w-7xl mx-auto px-2 sm:px-4 lg:px-5 pb-8 relative z-10 animate-in fade-in duration-500">
//       <style>{`
//         .wallet-history-scroll::-webkit-scrollbar {
//           width: 6px;
//           height: 6px;
//         }

//         .wallet-history-scroll::-webkit-scrollbar-track {
//           background: #f1f5f9;
//           border-radius: 20px;
//         }

//         .wallet-history-scroll::-webkit-scrollbar-thumb {
//           background: #b8c99c;
//           border-radius: 20px;
//         }

//         .wallet-history-scroll::-webkit-scrollbar-thumb:hover {
//           background: #78964c;
//         }

//         .wallet-history-row {
//           transition: background .2s ease;
//         }

//         .wallet-history-row:hover {
//           background: #f6faf3;
//         }

//         @media (max-width: 640px) {
//           .wallet-history-mobile { display: block; }
//           .wallet-history-desktop { display: none; }
//         }

//         @media (min-width: 641px) {
//           .wallet-history-mobile { display: none; }
//           .wallet-history-desktop { display: block; }
//         }
//       `}</style>

//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
//         <div className="flex items-center gap-3 min-w-0">
//           <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-green-800 to-green-500 flex items-center justify-center shadow-lg shadow-green-900/15 shrink-0">
//             <History size={23} className="text-white" />
//           </div>

//           <div className="min-w-0">
//             <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
//               Wallet Transaction History
//             </h2>
//             <div className="flex items-center gap-2 mt-1">
//               <span className="w-5 h-[2px] bg-yellow-500 rounded-full" />
//               <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[1.5px] text-slate-500">
//                 Main Wallet Overview
//               </span>
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center gap-2 text-xs font-semibold text-green-800 bg-green-50 border border-green-100 rounded-xl px-3 py-2 w-fit">
//           <span className="w-2 h-2 rounded-full bg-green-500" />
//           Transaction Records
//         </div>
//       </div>

//       {/* Main Wallet Balance */}
//       <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#14532d] via-[#166534] to-[#15803d] p-4 sm:p-5 mb-5 shadow-lg shadow-green-950/10">
//         <div className="absolute -right-8 -top-12 w-44 h-44 rounded-full border-[24px] border-white/5" />
//         <div className="absolute right-20 -bottom-16 w-40 h-40 rounded-full bg-yellow-400/10 blur-2xl" />

//         <div className="relative z-10 flex items-center justify-between gap-3">
//           <div>
//             <div className="flex items-center gap-2 mb-2">
//               <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
//                 <Wallet size={17} className="text-yellow-300" />
//               </div>
//               <p className="text-green-100 text-[10px] sm:text-xs font-bold uppercase tracking-[1.5px]">
//                 Current Main Balance
//               </p>
//             </div>

//             <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
//               ${currentWalletBalance}
//             </h3>

//             <p className="text-[10px] text-green-100/80 mt-1">
//               Calculated from wallet transaction history
//             </p>
//           </div>

//           <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
//             <ArrowUpRight size={27} className="text-yellow-300" />
//           </div>
//         </div>

//         <div className="absolute bottom-0 left-0 h-1 w-full bg-white/10">
//           <div className="h-full w-1/3 bg-yellow-400 rounded-r-full" />
//         </div>
//       </div>

//       {/* Error */}
//       {error && (
//         <div className="mb-5 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-start gap-3">
//           <AlertCircle size={19} className="shrink-0 mt-0.5" />
//           <span className="font-semibold text-sm">{error}</span>
//         </div>
//       )}

//       {/* Search and Filters */}
//       <div className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 mb-4 shadow-sm">
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
//           <div className="relative w-full sm:max-w-md">
//             <Search
//               size={17}
//               className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//             />

//             <input
//               type="text"
//               placeholder="Search by ID or transaction details..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full h-11 pl-10 pr-10 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm font-medium outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:border-green-600 focus:ring-4 focus:ring-green-600/10"
//             />

//             {searchTerm && (
//               <button
//                 type="button"
//                 onClick={() => setSearchTerm("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                 aria-label="Clear search"
//               >
//                 <X size={16} />
//               </button>
//             )}
//           </div>

//           <div className="flex items-center justify-between sm:justify-end gap-3">
//             <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
//               <FileText size={15} className="text-green-700" />
//               <span>{filtered.length} Records</span>
//             </div>

//             <select
//               value={typeFilter}
//               onChange={(e) => setTypeFilter(e.target.value)}
//               className="h-10 w-full sm:w-auto px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 outline-none focus:border-green-600"
//             >
//               {dropdownTypes.map((type) => (
//                 <option key={type} value={type}>
//                   {type === "all" ? "All Types" : type.replace(/_/g, " ")}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>
//       </div>

//       {/* Transaction History */}
//       <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
//         <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-slate-100 bg-white">
//           <div>
//             <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
//               Wallet Transactions
//             </h3>
//             <p className="text-[10px] text-slate-400 font-medium mt-0.5">
//               All available wallet activity
//             </p>
//           </div>

//           <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
//             <CalendarDays size={16} className="text-green-700" />
//           </div>
//         </div>

//         {/* Desktop Table */}
//         <div className="wallet-history-desktop overflow-x-auto wallet-history-scroll">
//           <table className="w-full text-sm text-left whitespace-nowrap">
//             <thead className="bg-[#f6f9f3] border-b border-green-100">
//               <tr>
//                 <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 text-center w-14">
//                   Sr.
//                 </th>
//                 <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
//                   Date & Time
//                 </th>
//                 <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
//                   Type
//                 </th>
//                 <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
//                   Amount
//                 </th>
//                 <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
//                   Main Balance
//                 </th>
//                 <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
//                   From / To
//                 </th>
//                 <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 min-w-[220px]">
//                   Details
//                 </th>
//               </tr>
//             </thead>

//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan="7" className="py-14 text-center">
//                     <RefreshCw
//                       size={25}
//                       className="animate-spin text-green-600 mx-auto mb-3"
//                     />
//                     <p className="text-xs font-bold text-slate-500">
//                       Loading transactions...
//                     </p>
//                   </td>
//                 </tr>
//               ) : error ? (
//                 <tr>
//                   <td colSpan="7" className="py-14 text-center text-sm font-bold text-red-600">
//                     {error}
//                   </td>
//                 </tr>
//               ) : currentItems.length === 0 ? (
//                 <tr>
//                   <td colSpan="7" className="py-14 text-center">
//                     <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-3">
//                       <Wallet size={22} className="text-slate-400" />
//                     </div>
//                     <p className="text-sm font-bold text-slate-600">
//                       No Transactions Found
//                     </p>
//                     <p className="text-xs text-slate-400 mt-1">
//                       Try changing your search or filter.
//                     </p>
//                   </td>
//                 </tr>
//               ) : (
//                 currentItems.map((txn, idx) => {
//                   const serialNumber = indexOfFirstItem + idx + 1;
//                   const partyInfo = getPartyInfo(txn);
//                   const { date, time } = getDateParts(txn.date);
//                   const details = getDetails(txn.description);

//                   return (
//                     <tr
//                       key={`${txn._id}-${txn.date}-${idx}`}
//                       className="wallet-history-row border-b border-slate-100 last:border-0"
//                     >
//                       <td className="px-4 py-4 text-center text-xs font-bold text-slate-400">
//                         {serialNumber}
//                       </td>

//                       <td className="px-4 py-4">
//                         <div className="flex flex-col">
//                           <span className="text-xs font-bold text-slate-700">
//                             {date}
//                           </span>
//                           <span className="text-[10px] text-slate-400 mt-1">
//                             {time}
//                           </span>
//                         </div>
//                       </td>

//                       <td className="px-4 py-4">
//                         <span className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded-lg text-[10px] font-extrabold text-slate-600">
//                           {txn.icon}
//                           {txn.displayTypeUI}
//                         </span>
//                       </td>

//                       <td className={`px-4 py-4 text-sm font-extrabold ${txn.colorStyle}`}>
//                         {txn.formattedAmount}
//                       </td>

//                       <td className="px-4 py-4 text-xs font-extrabold text-slate-800">
//                         ${txn.balance}
//                       </td>

//                       <td className="px-4 py-4 text-xs font-semibold text-slate-600">
//                         {partyInfo !== "-" ? (
//                           <span className="bg-slate-50 px-2 py-1 border border-slate-200 rounded-lg">
//                             {partyInfo}
//                           </span>
//                         ) : "-"}
//                       </td>

//                       <td
//                         className="px-4 py-4 text-xs font-medium text-slate-600 whitespace-normal min-w-[220px]"
//                         title={details}
//                       >
//                         {details}
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Mobile Transaction Cards */}
//         <div className="wallet-history-mobile p-3 space-y-2.5">
//           {loading ? (
//             <div className="py-12 text-center">
//               <RefreshCw
//                 size={25}
//                 className="animate-spin text-green-600 mx-auto mb-3"
//               />
//               <p className="text-xs font-bold text-slate-500">
//                 Loading transactions...
//               </p>
//             </div>
//           ) : error ? (
//             <div className="py-10 text-center text-sm font-bold text-red-600">
//               {error}
//             </div>
//           ) : currentItems.length === 0 ? (
//             <div className="py-12 text-center">
//               <Wallet size={24} className="text-slate-400 mx-auto mb-3" />
//               <p className="text-sm font-bold text-slate-600">
//                 No Transactions Found
//               </p>
//               <p className="text-xs text-slate-400 mt-1">
//                 Try changing your search or filter.
//               </p>
//             </div>
//           ) : (
//             currentItems.map((txn, idx) => {
//               const serialNumber = indexOfFirstItem + idx + 1;
//               const partyInfo = getPartyInfo(txn);
//               const { date, time } = getDateParts(txn.date);
//               const details = getDetails(txn.description);

//               return (
//                 <div
//                   key={`${txn._id}-${txn.date}-${idx}`}
//                   className="border border-slate-200 rounded-xl p-3.5 bg-white"
//                 >
//                   <div className="flex items-start justify-between gap-3">
//                     <div className="flex items-center gap-2.5 min-w-0">
//                       <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
//                         {txn.icon}
//                       </div>

//                       <div className="min-w-0">
//                         <p className="text-xs font-extrabold text-slate-800">
//                           {txn.displayTypeUI}
//                         </p>
//                         <p className="text-[10px] text-slate-400 mt-1 truncate">
//                           {partyInfo}
//                         </p>
//                       </div>
//                     </div>

//                     <div className={`text-sm font-extrabold shrink-0 ${txn.colorStyle}`}>
//                       {txn.formattedAmount}
//                     </div>
//                   </div>

//                   <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
//                     <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
//                       <CalendarDays size={12} className="text-green-700" />
//                       <span>{date}</span>
//                       <span className="text-slate-300">•</span>
//                       <span>{time}</span>
//                     </div>

//                     <span className="text-[10px] font-bold text-slate-500">
//                       Balance: ${txn.balance}
//                     </span>
//                   </div>

//                   {details !== "-" && (
//                     <p className="mt-2 text-[11px] leading-relaxed text-slate-500 border-t border-slate-50 pt-2">
//                       {details}
//                     </p>
//                   )}

//                   <span className="block text-right text-[9px] font-bold text-slate-300 mt-1">
//                     #{serialNumber}
//                   </span>
//                 </div>
//               );
//             })
//           )}
//         </div>

//         {/* Pagination */}
//         {!loading && !error && filtered.length > 0 && (
//           <div className="px-3 sm:px-5 py-3.5 border-t border-slate-100 bg-[#fbfcfa] flex flex-col sm:flex-row items-center justify-between gap-3">
//             <div className="flex items-center gap-2">
//               <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
//                 Rows
//               </span>

//               <select
//                 value={itemsPerPage}
//                 onChange={(e) => {
//                   setItemsPerPage(Number(e.target.value));
//                   setCurrentPage(1);
//                 }}
//                 className="h-9 px-2 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 outline-none focus:border-green-600"
//               >
//                 <option value={10}>10</option>
//                 <option value={20}>20</option>
//                 <option value={50}>50</option>
//                 <option value={100}>100</option>
//               </select>
//             </div>

//             <p className="text-[10px] sm:text-xs font-semibold text-slate-500 text-center">
//               Showing{" "}
//               <span className="font-extrabold text-slate-800">
//                 {indexOfFirstItem + 1}
//               </span>{" "}
//               to{" "}
//               <span className="font-extrabold text-slate-800">
//                 {Math.min(indexOfLastItem, filtered.length)}
//               </span>{" "}
//               of{" "}
//               <span className="font-extrabold text-slate-800">
//                 {filtered.length}
//               </span>
//             </p>

//             <div className="flex items-center gap-2">
//               <button
//                 onClick={() =>
//                   setCurrentPage((prev) => Math.max(prev - 1, 1))
//                 }
//                 disabled={currentPage === 1}
//                 className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-green-50 hover:text-green-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
//                 aria-label="Previous page"
//               >
//                 <ChevronLeft size={18} />
//               </button>

//               <span className="min-w-[76px] text-center px-3 py-2 rounded-xl bg-green-50 border border-green-100 text-xs font-extrabold text-green-800">
//                 {currentPage} / {totalPages}
//               </span>

//               <button
//                 onClick={() =>
//                   setCurrentPage((prev) =>
//                     Math.min(prev + 1, totalPages)
//                   )
//                 }
//                 disabled={currentPage === totalPages}
//                 className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-green-50 hover:text-green-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
//                 aria-label="Next page"
//               >
//                 <ChevronRight size={18} />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       <div className="mt-3 flex items-start gap-2 px-1">
//         <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-1.5 shrink-0" />
//         <p className="text-[10px] text-slate-400 leading-relaxed">
//           Main wallet balance is calculated from the available transaction records.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default WalletHistory;


 

import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Wallet,
  History,
  ArrowDownLeft,
  ArrowUpRight,
  ArrowRightLeft,
  Zap,
  Landmark,
  AlertCircle,
  CalendarDays,
  RefreshCw,
  X,
  FileText,
} from "lucide-react";

const WalletHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [userId, setUserId] = useState(null);
  const [userRole, setUserRole] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const allTypes = [
    "deposit",
    "credit_to_wallet",
    "credit",
    "transfer",
    "topup",
    "debit_topup",
    "withdrawal",
    "manual_credit",
    "manual_debit",
    "fast_track",
    "convert_to_cct",
  ];

  const dropdownTypes = [
    "all",
    "deposit",
    "credit_to_wallet",
    "credit",
    "transfer",
    "topup",
    "withdrawal",
    "fast_track",
    "convert_to_cct",
  ];

  useEffect(() => {
    const userStr = localStorage.getItem("user");

    if (!userStr) {
      setError("User not found.");
      setLoading(false);
      return;
    }

    try {
      const parsedUser = JSON.parse(userStr);

      if (!parsedUser?.userId) {
        throw new Error("Invalid user");
      }

      setUserId(String(parsedUser.userId));
      setUserRole(parsedUser.role ? parsedUser.role.toLowerCase() : "");
      fetchWalletHistory(String(parsedUser.userId));
    } catch {
      setError("Invalid user.");
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, typeFilter]);

  const fetchWalletHistory = async (uid) => {
    try {
      setLoading(true);
      setError("");

      const res = await api.get(
        `/wallet/history/${uid}?t=${new Date().getTime()}`
      );

      let txns = [];

      if (res.data && Array.isArray(res.data.history)) {
        txns = res.data.history;
      } else if (Array.isArray(res.data)) {
        txns = res.data;
      }

      const formattedHistory = txns
        .filter((t) => allTypes.includes(t.type))
        .filter((t) => {
          const desc = (t.description || "").toLowerCase();

          // Duplicate entry protection for wallet transfers
          if (t.type === "transfer") {
            const isSender =
              String(t.fromUserId) === String(uid) ||
              String(t.userId) === String(uid);

            const isReceiver = String(t.toUserId) === String(uid);

            if (!isSender && !isReceiver) return false;
            if (isReceiver && !isSender && desc.includes("transferred")) {
              return false;
            }
            if (isSender && !isReceiver && desc.includes("received")) {
              return false;
            }
          }

          // Hide excluded bonus and community entries
          return !(
            desc.includes("auto-pool") ||
            desc.includes("pool level") ||
            desc.includes("pool income") ||
            desc.includes("singel leg") ||
            desc.includes("single leg") ||
            desc.includes("community income") ||
            desc.includes("unlocked") ||
            desc.includes("instant leader staking bonus") ||
            desc.includes("instant leader bonus") ||
            desc.includes("instant bonus from downline")
          );
        })
        .map((t) => {
          let val = 0;

          if (
            t.amount &&
            typeof t.amount === "object" &&
            t.amount.$numberDecimal
          ) {
            val = parseFloat(t.amount.$numberDecimal);
          } else if (t.amount !== undefined && t.amount !== null) {
            val = parseFloat(t.amount);
          } else {
            val = parseFloat(t.grossAmount || 0);
          }

          return {
            ...t,
            date: t.createdAt || t.date,
            rawAmount: Number.isNaN(val) ? 0 : val,
          };
        });

      const uniqueTxns = [];
      const seenTxnIds = new Set();

      for (const txn of formattedHistory) {
        if (!seenTxnIds.has(txn._id)) {
          seenTxnIds.add(txn._id);
          uniqueTxns.push(txn);
        }
      }

      uniqueTxns.sort((a, b) => new Date(a.date) - new Date(b.date));
      setTransactions(uniqueTxns);
    } catch (err) {
      console.error("Fetch Error:", err);
      setError("Failed to load history.");
    } finally {
      setLoading(false);
    }
  };

  // Main wallet balance calculation
  const calculateBalances = () => {
    let runningBalance = 0;

    return transactions.map((txn) => {
      let mathImpact = 0;
      let colorStyle = "text-blue-100";
      let operator = "";
      let finalDescription = txn.description || "";
      let displayTypeUI = "UNKNOWN";
      let icon = <History size={14} />;

      const amt = Number(txn.rawAmount || 0);
      const myId = String(userId);
      const fromId = txn.fromUserId ? String(txn.fromUserId) : "";
      const toId = txn.toUserId ? String(txn.toUserId) : "";
      const txnOwnerId = String(txn.userId);

      switch (txn.type) {
        case "deposit":
        case "manual_credit":
        case "credit_to_wallet":
        case "credit":
          mathImpact = amt;
          colorStyle = "text-emerald-300";
          operator = "+";
          displayTypeUI = "CREDIT";
          icon = <ArrowDownLeft size={14} className="text-emerald-300" />;
          break;

        case "fast_track":
          mathImpact = amt;
          colorStyle = "text-sky-300";
          operator = "+";
          displayTypeUI = "FAST TRACK";
          icon = <Zap size={14} className="text-sky-300" />;
          break;

        case "convert_to_cct":
          mathImpact = -amt;
          colorStyle = "text-violet-300";
          operator = "-";
          displayTypeUI = "CONVERTED";
          icon = <ArrowRightLeft size={14} className="text-violet-300" />;
          break;

        case "manual_debit":
          mathImpact = -amt;
          colorStyle = "text-rose-300";
          operator = "-";
          displayTypeUI = "DEBIT";
          icon = <ArrowUpRight size={14} className="text-rose-300" />;
          break;

        case "withdrawal":
          mathImpact =
            txn.status === "success" || txn.status === "completed"
              ? -amt
              : 0;

          colorStyle = "text-blue-200";
          operator = mathImpact < 0 ? "-" : "";
          displayTypeUI = "WITHDRAWAL";
          icon = <Landmark size={14} className="text-blue-200" />;
          break;

        case "transfer":
          if (toId === myId) {
            mathImpact = amt;
            colorStyle = "text-emerald-300";
            operator = "+";
            displayTypeUI = "RECEIVED";
            icon = <ArrowDownLeft size={14} className="text-emerald-300" />;
            finalDescription = `Received $${amt} from ID #${fromId || txnOwnerId}`;
          } else if (
            fromId === myId ||
            (!fromId && txnOwnerId === myId)
          ) {
            mathImpact = -amt;
            colorStyle = "text-rose-300";
            operator = "-";
            displayTypeUI = "SENT P2P";
            icon = <ArrowRightLeft size={14} className="text-rose-300" />;
          }
          break;

        case "topup":
        case "debit_topup": {
          displayTypeUI = "TOPUP";
          icon = <Zap size={14} className="text-amber-300" />;

          const isMyMoneySpent =
            fromId === myId || (!fromId && txnOwnerId === myId);

          if (isMyMoneySpent) {
            if (amt === 10 && finalDescription.includes("Pre-launch")) {
              mathImpact = 0;
              colorStyle = "text-amber-300";
              operator = "";
            } else if (
              userRole === "leader" ||
              finalDescription.toLowerCase().includes("leader")
            ) {
              mathImpact = 0;
              colorStyle = "text-blue-200";
              operator = "";
            } else {
              mathImpact = -amt;
              colorStyle = "text-rose-300";
              operator = "-";
            }
          } else {
            mathImpact = 0;
            colorStyle = "text-blue-200";
            operator = "";
          }
          break;
        }

        default:
          break;
      }

      // Preserve existing main-wallet treatment for separately allocated credits.
      const descLower = finalDescription.toLowerCase();

      const isCCTAddition =
        descLower.includes("cct wallet") ||
        descLower.includes("to cct") ||
        descLower.includes("cct bonus");

      const isStakingOrConvert =
        txn.type === "convert_to_cct" ||
        descLower.includes("staked") ||
        descLower.includes("convert");

      const txnDate = new Date(txn.date);
      const june30 = new Date("2026-06-30T00:00:00");

      if (
        txnDate >= june30 &&
        isCCTAddition &&
        !isStakingOrConvert &&
        mathImpact > 0
      ) {
        mathImpact = 0;
        operator = "";
      }

      if (userRole !== "leader") {
        runningBalance += mathImpact;
      }

      const finalFormattedAmt = `${operator} $${(amt || 0).toFixed(2)}`;

      return {
        ...txn,
        description: finalDescription,
        balance:
          userRole === "leader" ? "0.00" : (runningBalance || 0).toFixed(2),
        colorStyle,
        formattedAmount: finalFormattedAmt,
        displayTypeUI,
        icon,
        fromIdSafe: fromId,
        toIdSafe: toId,
        txnOwnerIdSafe: txnOwnerId,
      };
    });
  };

  const processedData = calculateBalances();

  const currentWalletBalance =
    processedData.length > 0
      ? processedData[processedData.length - 1].balance
      : "0.00";

  const filtered = processedData.filter((txn) => {
    const s = searchTerm.toLowerCase();

    const matchesType =
      typeFilter === "all" || txn.type === typeFilter;

    const matchesSearch =
      txn.displayTypeUI.toLowerCase().includes(s) ||
      txn.description?.toLowerCase().includes(s) ||
      txn.fromIdSafe.includes(s) ||
      txn.toIdSafe.includes(s) ||
      txn.txnOwnerIdSafe.includes(s);

    return matchesType && matchesSearch;
  });

  const reversedData = [...filtered].reverse();
  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = reversedData.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  const getPartyInfo = (txn) => {
    if (txn.type === "fast_track") {
      return txn.fromIdSafe ? `From: ${txn.fromIdSafe}` : "-";
    }

    if (
      txn.fromIdSafe === String(userId) &&
      txn.toIdSafe === String(userId)
    ) {
      return "Self";
    }

    if (txn.fromIdSafe === String(userId)) {
      return `To: ${txn.toIdSafe}`;
    }

    if (txn.toIdSafe === String(userId)) {
      return `From: ${txn.fromIdSafe}`;
    }

    if (
      txn.type === "topup" &&
      !txn.fromIdSafe &&
      txn.txnOwnerIdSafe === String(userId)
    ) {
      return "Self";
    }

    return "-";
  };

  const getDateParts = (value) => {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return { date: "-", time: "-" };
    }

    return {
      date: date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      time: date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    };
  };

  const getDetails = (description) => {
    return description
      ? description
          .replace(/leader settlement:?\s*/gi, "")
          .replace(/pool/gi, "Community Income")
          .replace(/\b(?:leader|free|showcase)\b/gi, "")
          .replace(/\s+/g, " ")
          .trim() || "-"
      : "-";
  };

  return (
    <div className="usdt-wallet-history w-full max-w-7xl mx-auto px-2 sm:px-4 lg:px-5 pb-8">
      <style>{`
        .usdt-wallet-history{color:#eaf2ff}
        .usdt-wallet-history *{box-sizing:border-box}
        .wh-panel{overflow:hidden;border:1px solid #d9ad3c88;border-radius:16px;background:linear-gradient(145deg,#103b70,#0a2d57)}
        .wh-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 15px;border-bottom:1px solid #ffffff17}
        .wh-control{height:39px;border:1px solid #32608b;border-radius:9px;background:#061a39;color:#eaf2ff;font-size:11px;outline:none}
        .wh-control:focus{border-color:#ffda75;box-shadow:0 0 0 2px #ffda7520}
        .wh-search{width:min(100%,410px);padding:0 12px 0 36px}
        .wh-select{min-width:130px;padding:0 10px}
        .wh-table-scroll{width:100%;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:thin;scrollbar-color:#806b56 #061a39}
        .wh-table-scroll::-webkit-scrollbar{height:7px}
        .wh-table-scroll::-webkit-scrollbar-track{background:#061a39}
        .wh-table-scroll::-webkit-scrollbar-thumb{background:#806b56;border-radius:20px}
        .wh-table{width:100%;min-width:850px;border-collapse:separate;border-spacing:0;text-align:left}
        .wh-table thead th{padding:13px 12px;background:#061a39;border-bottom:1px solid #d9ad3c66;color:#ffda75;font-size:9px;font-weight:950;letter-spacing:.8px;text-transform:uppercase;white-space:nowrap}
        .wh-table tbody td{padding:13px 12px;border-bottom:1px solid #ffffff17;color:#dce8f8;font-size:10px;vertical-align:middle}
        .wh-table tbody tr:last-child td{border-bottom:0}
        .wh-table tbody tr{background:rgba(25,22,20,.18);transition:background .15s}
        .wh-table tbody tr:hover{background:rgba(194,169,143,.07)}
        .wh-date{color:#e6d7c8;font:800 10px ui-monospace,monospace;white-space:nowrap}
        .wh-time{display:block;margin-top:4px;color:#8fa8c6;font:9px ui-monospace,monospace;white-space:nowrap}
        .wh-type{display:inline-flex;align-items:center;gap:6px;padding:5px 7px;border:1px solid #d9ad3c66;border-radius:6px;background:#103b70;color:#ffda75;font-size:8px;font-weight:900;white-space:nowrap}
        .wh-amount{font:900 11px ui-monospace,monospace;white-space:nowrap}
        .wh-balance{color:#ffffff;font:850 10px ui-monospace,monospace;white-space:nowrap}
        .wh-party{color:#c7b5a4;font-size:9px;white-space:nowrap}
        .wh-details{min-width:210px;max-width:360px;color:#c8d9ee;font-size:10px;line-height:1.5;overflow-wrap:anywhere}
        .wh-pagination{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 15px;border-top:1px solid #ffffff17;background:#0a2d57}
        .wh-page-btn{width:34px;height:34px;display:grid;place-items:center;border:1px solid #32608b;border-radius:8px;background:#103b70;color:#dce8f8}
        .wh-page-btn:disabled{opacity:.35;cursor:not-allowed}
        .wh-empty{padding:42px 15px!important;text-align:center;color:#9eb4cf!important}
        @media(max-width:640px){
          .wh-toolbar{align-items:stretch;flex-direction:column;padding:10px;gap:8px}
          .wh-search{width:100%}
          .wh-filter-row{display:grid;grid-template-columns:1fr auto;gap:7px}
          .wh-select{width:100%;min-width:0}
          .wh-table{min-width:790px}
          .wh-table thead th{padding:11px 9px;font-size:8px}
          .wh-table tbody td{padding:11px 9px;font-size:9px}
          .wh-pagination{padding:10px}
        }
      `}</style>

      {error && (
        <div className="mb-3 flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs" style={{borderColor:"#8c5360",background:"#16385f",color:"#ffd0a8"}}>
          <AlertCircle size={15}/><span>{error}</span>
          <button type="button" onClick={() => userId && fetchWalletHistory(userId)} className="ml-auto font-extrabold underline">Retry</button>
        </div>
      )}

      <section className="wh-panel">
        <div className="wh-toolbar">
          <div className="relative min-w-0 flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{color:"#9eb4cf"}}/>
            <input
              type="text"
              placeholder="Search ID, transaction type or details..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="wh-control wh-search"
            />
            {searchTerm && (
              <button type="button" onClick={() => setSearchTerm("")} className="absolute right-3 top-1/2 -translate-y-1/2" style={{color:"#ffda75"}} aria-label="Clear search">
                <X size={14}/>
              </button>
            )}
          </div>
          <div className="wh-filter-row flex items-center gap-2 shrink-0">
            <span className="wh-count text-[9px] font-bold whitespace-nowrap" style={{color:"#9eb4cf"}}>{filtered.length} records</span>
            <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="wh-control wh-select">
              {dropdownTypes.map((type) => (
                <option key={type} value={type}>{type === "all" ? "All Types" : type.replace(/_/g, " ")}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 px-4 py-2.5" style={{borderBottom:"1px solid #ffffff17"}}>
          <span className="text-[9px] font-bold" style={{color:"#9eb4cf"}}>Main wallet ledger · Balance calculated from transaction records</span>
          <span className="text-[10px] font-extrabold whitespace-nowrap" style={{color:"#ffda75"}}>Balance: ${currentWalletBalance}</span>
        </div>

        <div className="wh-table-scroll">
          <table className="wh-table">
            <thead>
              <tr>
                <th style={{width:48,textAlign:"center"}}>Sr.</th>
                <th style={{width:125}}>Date &amp; time</th>
                <th style={{width:135}}>Type</th>
                <th style={{width:115}}>Amount</th>
                <th style={{width:120}}>Main balance</th>
                <th style={{width:120}}>From / To</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="7" className="wh-empty"><RefreshCw size={19} className="animate-spin mx-auto mb-2" style={{color:"#ffda75"}}/>Loading wallet history...</td></tr>
              ) : error ? (
                <tr><td colSpan="7" className="wh-empty">Unable to load wallet records.</td></tr>
              ) : currentItems.length === 0 ? (
                <tr><td colSpan="7" className="wh-empty"><Wallet size={20} className="mx-auto mb-2" style={{color:"#9eb4cf"}}/>No transactions found.</td></tr>
              ) : currentItems.map((txn, idx) => {
                const serialNumber = indexOfFirstItem + idx + 1;
                const partyInfo = getPartyInfo(txn);
                const { date, time } = getDateParts(txn.date);
                const details = getDetails(txn.description);
                return (
                  <tr key={`${txn._id}-${txn.date}-${idx}`}>
                    <td className="text-center" style={{color:"#8e7d6d"}}>{serialNumber}</td>
                    <td><span className="wh-date">{date}</span><span className="wh-time">{time}</span></td>
                    <td><span className="wh-type">{txn.icon}{txn.displayTypeUI}</span></td>
                    <td className={`wh-amount ${txn.colorStyle}`}>{txn.formattedAmount} <span style={{fontSize:8}}>USDT</span></td>
                    <td className="wh-balance">${txn.balance}</td>
                    <td className="wh-party">{partyInfo}</td>
                    <td className="wh-details" title={details}>{details}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {!loading && !error && filtered.length > 0 && (
          <footer className="wh-pagination">
            <div className="text-[9px] font-bold" style={{color:"#9eb4cf"}}>
              Showing <span style={{color:"#ffffff"}}>{indexOfFirstItem + 1}–{Math.min(indexOfLastItem, filtered.length)}</span> of {filtered.length}
            </div>
            <div className="flex items-center gap-2">
              <select value={itemsPerPage} onChange={(e) => {setItemsPerPage(Number(e.target.value));setCurrentPage(1);}} className="wh-control px-2" aria-label="Rows per page">
                <option value={10}>10 rows</option>
                <option value={20}>20 rows</option>
                <option value={50}>50 rows</option>
                <option value={100}>100 rows</option>
              </select>
              <button type="button" onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="wh-page-btn" aria-label="Previous page"><ChevronLeft size={17}/></button>
              <span className="min-w-[55px] text-center text-[10px] font-extrabold" style={{color:"#ffda75"}}>{currentPage} / {totalPages}</span>
              <button type="button" onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages} className="wh-page-btn" aria-label="Next page"><ChevronRight size={17}/></button>
            </div>
          </footer>
        )}
      </section>
    </div>
  );
};

export default WalletHistory;
