 

// import React, { useEffect, useState } from "react";
// import api from "../../api/axios";
// import { getUserId } from "../../utils/authUtils";
// import {
//   Search,
//   ChevronLeft,
//   ChevronRight,
//   Wallet,
//   ArrowDownLeft,
//   AlertCircle,
//   ArrowRightLeft,
//   CalendarDays,
//   ArrowUpRight,
//   RefreshCw,
//   FileText,
//   X,
// } from "lucide-react";

// const CreditToWalletHistory = () => {
//   const userId = getUserId();

//   const [transactions, setTransactions] = useState([]);
//   const [filtered, setFiltered] = useState([]);
//   const [search, setSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [loading, setLoading] = useState(true);

//   // Format transaction source names
//   const formatSource = (src) => {
//     if (!src) return "-";

//     const s = String(src).toLowerCase().trim();

//     // Supports pool1, pool_1, pool 1, pool-1
//     const poolMatch = s.match(/^pool[\s_-]?(\d+)$/);

//     if (poolMatch) {
//       return `Community Level ${poolMatch[1]}`;
//     }

//     const sourceLabels = {
//       pool: "Community Income",
//       direct: "Direct Income",
//       level: "Level Income",
//       reward: "Team Reward",
//     };

//     return sourceLabels[s] || src;
//   };

//   // Safely read transaction amount
//   const getAmount = (txn) => {
//     let value = 0;

//     if (
//       txn.amount &&
//       typeof txn.amount === "object" &&
//       txn.amount.$numberDecimal
//     ) {
//       value = parseFloat(txn.amount.$numberDecimal);
//     } else if (txn.amount !== undefined && txn.amount !== null) {
//       value = parseFloat(txn.amount);
//     } else {
//       value = parseFloat(txn.grossAmount || 0);
//     }

//     return Number.isFinite(value) ? value : 0;
//   };

//   // Fetch transaction history
//   useEffect(() => {
//     if (!userId) {
//       setErrorMessage("User ID not found. Please log in again.");
//       setLoading(false);
//       return;
//     }

//     let isMounted = true;

//     const fetchHistory = async () => {
//       setLoading(true);
//       setErrorMessage("");

//       try {
//         const res = await api.get(
//           `/wallet/history/${userId}?t=${new Date().getTime()}`
//         );

//         const rawData = res.data.history
//           ? res.data.history
//           : Array.isArray(res.data)
//           ? res.data
//           : [];

//         const creditTxs = rawData
//           .filter(
//             (tx) =>
//               tx.type === "credit_to_wallet" ||
//               tx.type === "binary_income" ||
//               tx.type === "credit"
//           )
//           .filter((tx) => {
//             const desc = (tx.description || "").toLowerCase();
//             const source = (tx.source || "").toLowerCase();

//             // Preserve existing exclusions
//             if (
//               source === "system" ||
//               source === "pool" ||
//               source === "instant_leader_bonus" ||
//               source === "admin_bonus"
//             ) {
//               return false;
//             }

//             if (
//               desc.includes("single leg") ||
//               desc.includes("singel leg") ||
//               desc.includes("auto-pool") ||
//               desc.includes("unlocked") ||
//               desc.includes("community income") ||
//               desc.includes("instant leader bonus") ||
//               desc.includes("instant bonus")
//             ) {
//               return false;
//             }

//             return true;
//           })
//           .map((tx) => ({
//             ...tx,
//             source: formatSource(tx.source),
//           }))
//           .sort(
//             (a, b) =>
//               new Date(b.createdAt || b.date) -
//               new Date(a.createdAt || a.date)
//           );

//         if (isMounted) {
//           setTransactions(creditTxs);
//           setFiltered(creditTxs);
//         }
//       } catch (err) {
//         console.error("Failed to fetch wallet transactions", err);

//         if (isMounted) {
//           setErrorMessage(
//             err.response?.data?.message ||
//               "Failed to load history. Please try again later."
//           );
//           setTransactions([]);
//           setFiltered([]);
//         }
//       } finally {
//         if (isMounted) {
//           setLoading(false);
//         }
//       }
//     };

//     fetchHistory();

//     return () => {
//       isMounted = false;
//     };
//   }, [userId]);

//   // Search transactions
//   const handleSearch = (e) => {
//     const value = e.target.value.toLowerCase();

//     setSearch(value);
//     setCurrentPage(1);

//     if (!value.trim()) {
//       setFiltered(transactions);
//       return;
//     }

//     const result = transactions.filter(
//       (txn) =>
//         txn.source?.toLowerCase().includes(value) ||
//         String(txn.userId || "").toLowerCase().includes(value) ||
//         String(txn.type || "").toLowerCase().includes(value)
//     );

//     setFiltered(result);
//   };

//   // Total credited amount
//   const totalCredit = filtered.reduce(
//     (acc, txn) => acc + getAmount(txn),
//     0
//   );

//   const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
//   const indexOfLast = currentPage * itemsPerPage;
//   const indexOfFirst = indexOfLast - itemsPerPage;
//   const paginated = filtered.slice(indexOfFirst, indexOfLast);

//   const handlePrev = () => {
//     if (currentPage > 1) {
//       setCurrentPage((p) => p - 1);
//     }
//   };

//   const handleNext = () => {
//     if (currentPage < totalPages) {
//       setCurrentPage((p) => p + 1);
//     }
//   };

//   const formatDate = (value) => {
//     if (!value) return { date: "-", time: "-" };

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

//   const getTransactionType = (txn) => {
//     return txn.type === "binary_income"
//       ? "Binary Income"
//       : "Credit";
//   };

//   const clearSearch = () => {
//     setSearch("");
//     setFiltered(transactions);
//     setCurrentPage(1);
//   };

//   return (
//     <div className="w-full max-w-7xl mx-auto px-2 sm:px-4 lg:px-5 pb-8 relative z-10 animate-in fade-in duration-500">
//       <style>{`
//         .credit-history-scroll::-webkit-scrollbar {
//           width: 6px;
//           height: 6px;
//         }

//         .credit-history-scroll::-webkit-scrollbar-track {
//           background: #f1f5f9;
//           border-radius: 20px;
//         }

//         .credit-history-scroll::-webkit-scrollbar-thumb {
//           background: #b8c99c;
//           border-radius: 20px;
//         }

//         .credit-history-scroll::-webkit-scrollbar-thumb:hover {
//           background: #78964c;
//         }

//         .credit-history-row {
//           transition: background 0.2s ease;
//         }

//         .credit-history-row:hover {
//           background: #f6faf3;
//         }

//         @media (max-width: 640px) {
//           .credit-history-mobile {
//             display: block;
//           }

//           .credit-history-desktop {
//             display: none;
//           }
//         }

//         @media (min-width: 641px) {
//           .credit-history-mobile {
//             display: none;
//           }

//           .credit-history-desktop {
//             display: block;
//           }
//         }
//       `}</style>

//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
//         <div className="flex items-center gap-3 min-w-0">
//           <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-green-700 to-green-500 flex items-center justify-center shadow-lg shadow-green-900/15 shrink-0">
//             <Wallet size={23} className="text-white" />
//           </div>

//           <div className="min-w-0">
//             <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
//               Credit To Wallet
//             </h2>
//             <div className="flex items-center gap-2 mt-1">
//               <span className="w-5 h-[2px] bg-yellow-500 rounded-full" />
//               <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[1.5px] text-slate-500">
//                 Transaction History
//               </span>
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center gap-2 text-xs font-semibold text-green-800 bg-green-50 border border-green-100 rounded-xl px-3 py-2 w-fit">
//           <span className="w-2 h-2 rounded-full bg-green-500" />
//           Wallet Records
//         </div>
//       </div>

//       {/* Total credited card */}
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
//                 Total Credited
//               </p>
//             </div>

//             <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
//               + ${totalCredit.toFixed(2)}
//             </h3>

//             <p className="text-[10px] text-green-100/80 mt-1">
//               Based on currently displayed search results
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

//       {/* Error message */}
//       {errorMessage && (
//         <div className="mb-5 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-start gap-3">
//           <AlertCircle size={19} className="shrink-0 mt-0.5" />
//           <span className="font-semibold text-sm">{errorMessage}</span>
//         </div>
//       )}

//       {/* Search and filter bar */}
//       <div className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 mb-4 shadow-sm">
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
//           <div className="relative w-full sm:max-w-md">
//             <Search
//               size={17}
//               className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//             />

//             <input
//               type="text"
//               placeholder="Search by User ID, Source, or Type..."
//               value={search}
//               onChange={handleSearch}
//               className="w-full h-11 pl-10 pr-10 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm font-medium outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:border-green-600 focus:ring-4 focus:ring-green-600/10"
//             />

//             {search && (
//               <button
//                 type="button"
//                 onClick={clearSearch}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500 transition-colors"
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
//               value={itemsPerPage}
//               onChange={(e) => {
//                 setItemsPerPage(Number(e.target.value));
//                 setCurrentPage(1);
//               }}
//               className="h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 outline-none focus:border-green-600"
//               aria-label="Records per page"
//             >
//               <option value={10}>10 / Page</option>
//               <option value={25}>25 / Page</option>
//               <option value={50}>50 / Page</option>
//               <option value={100}>100 / Page</option>
//             </select>
//           </div>
//         </div>
//       </div>

//       {/* Transactions container */}
//       <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
//         <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-slate-100 bg-white">
//           <div>
//             <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
//               Wallet Transactions
//             </h3>
//             <p className="text-[10px] text-slate-400 font-medium mt-0.5">
//               Your credited wallet activity
//             </p>
//           </div>

//           <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
//             <CalendarDays size={16} className="text-green-700" />
//           </div>
//         </div>

//         {/* Desktop table */}
//         <div className="credit-history-desktop overflow-x-auto credit-history-scroll">
//           <table className="w-full text-sm text-left whitespace-nowrap">
//             <thead className="bg-[#f6f9f3] border-b border-green-100">
//               <tr>
//                 <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 text-center w-16">
//                   Sr.
//                 </th>
//                 <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
//                   Date & Time
//                 </th>
//                 <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
//                   Type
//                 </th>
//                 <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
//                   Source
//                 </th>
//                 <th className="px-4 py-4 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 text-right">
//                   Amount
//                 </th>
//               </tr>
//             </thead>

//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan="5" className="py-14 text-center">
//                     <RefreshCw
//                       size={25}
//                       className="animate-spin text-green-600 mx-auto mb-3"
//                     />
//                     <p className="text-xs font-bold text-slate-500">
//                       Loading records...
//                     </p>
//                   </td>
//                 </tr>
//               ) : paginated.length === 0 ? (
//                 <tr>
//                   <td colSpan="5" className="py-14 text-center">
//                     <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-3">
//                       <Wallet size={22} className="text-slate-400" />
//                     </div>
//                     <p className="text-sm font-bold text-slate-600">
//                       {errorMessage
//                         ? "Could not load data"
//                         : "No Transactions Found"}
//                     </p>
//                     <p className="text-xs text-slate-400 mt-1">
//                       {search
//                         ? "Try another search keyword."
//                         : "Your wallet credits will appear here."}
//                     </p>
//                   </td>
//                 </tr>
//               ) : (
//                 paginated.map((txn, idx) => {
//                   const date = formatDate(txn.createdAt || txn.date);
//                   const isBinary = txn.type === "binary_income";
//                   const amount = getAmount(txn);

//                   return (
//                     <tr
//                       key={txn._id || idx}
//                       className="credit-history-row border-b border-slate-100 last:border-0"
//                     >
//                       <td className="px-4 py-4 text-center text-xs font-bold text-slate-400">
//                         {indexOfFirst + idx + 1}
//                       </td>

//                       <td className="px-4 py-4">
//                         <div className="flex flex-col">
//                           <span className="text-xs font-bold text-slate-700">
//                             {date.date}
//                           </span>
//                           <span className="text-[10px] text-slate-400 mt-1">
//                             {date.time}
//                           </span>
//                         </div>
//                       </td>

//                       <td className="px-4 py-4">
//                         <span
//                           className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10px] font-extrabold border ${
//                             isBinary
//                               ? "bg-purple-50 text-purple-700 border-purple-100"
//                               : "bg-blue-50 text-blue-700 border-blue-100"
//                           }`}
//                         >
//                           {isBinary ? (
//                             <ArrowRightLeft size={12} />
//                           ) : (
//                             <ArrowDownLeft size={12} />
//                           )}
//                           {getTransactionType(txn)}
//                         </span>
//                       </td>

//                       <td className="px-4 py-4">
//                         <span className="text-xs font-bold text-slate-700 capitalize">
//                           {txn.source || "-"}
//                         </span>
//                       </td>

//                       <td className="px-4 py-4 text-right">
//                         <span className="inline-flex items-center gap-1 text-sm font-extrabold text-green-700">
//                           + ${amount.toFixed(2)}
//                         </span>
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Mobile transaction cards */}
//         <div className="credit-history-mobile p-3 space-y-2.5">
//           {loading ? (
//             <div className="py-12 text-center">
//               <RefreshCw
//                 size={25}
//                 className="animate-spin text-green-600 mx-auto mb-3"
//               />
//               <p className="text-xs font-bold text-slate-500">
//                 Loading records...
//               </p>
//             </div>
//           ) : paginated.length === 0 ? (
//             <div className="py-12 text-center">
//               <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-3">
//                 <Wallet size={22} className="text-slate-400" />
//               </div>
//               <p className="text-sm font-bold text-slate-600">
//                 {errorMessage
//                   ? "Could not load data"
//                   : "No Transactions Found"}
//               </p>
//               <p className="text-xs text-slate-400 mt-1">
//                 {search
//                   ? "Try another search keyword."
//                   : "Your wallet credits will appear here."}
//               </p>
//             </div>
//           ) : (
//             paginated.map((txn, idx) => {
//               const date = formatDate(txn.createdAt || txn.date);
//               const isBinary = txn.type === "binary_income";
//               const amount = getAmount(txn);

//               return (
//                 <div
//                   key={txn._id || idx}
//                   className="border border-slate-200 rounded-xl p-3.5 bg-white hover:border-green-200 transition-colors"
//                 >
//                   <div className="flex items-start justify-between gap-3">
//                     <div className="flex items-center gap-2.5 min-w-0">
//                       <div
//                         className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
//                           isBinary
//                             ? "bg-purple-50 text-purple-600"
//                             : "bg-green-50 text-green-700"
//                         }`}
//                       >
//                         {isBinary ? (
//                           <ArrowRightLeft size={17} />
//                         ) : (
//                           <ArrowDownLeft size={17} />
//                         )}
//                       </div>

//                       <div className="min-w-0">
//                         <p className="text-xs font-extrabold text-slate-800 truncate">
//                           {getTransactionType(txn)}
//                         </p>
//                         <p className="text-[10px] text-slate-400 mt-1 truncate">
//                           {txn.source || "-"}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="text-right shrink-0">
//                       <p className="text-sm font-extrabold text-green-700">
//                         + ${amount.toFixed(2)}
//                       </p>
//                       <span className="text-[9px] font-bold text-slate-400">
//                         CREDITED
//                       </span>
//                     </div>
//                   </div>

//                   <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
//                     <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
//                       <CalendarDays size={12} className="text-green-700" />
//                       <span>{date.date}</span>
//                       <span className="text-slate-300">•</span>
//                       <span>{date.time}</span>
//                     </div>

//                     <span className="text-[10px] font-bold text-slate-400">
//                       #{indexOfFirst + idx + 1}
//                     </span>
//                   </div>
//                 </div>
//               );
//             })
//           )}
//         </div>

//         {/* Pagination */}
//         {!loading && !errorMessage && filtered.length > 0 && (
//           <div className="px-3 sm:px-5 py-3.5 border-t border-slate-100 bg-[#fbfcfa] flex flex-col sm:flex-row items-center justify-between gap-3">
//             <p className="text-[10px] sm:text-xs font-semibold text-slate-500 text-center sm:text-left">
//               Showing{" "}
//               <span className="text-slate-800 font-extrabold">
//                 {indexOfFirst + 1}
//               </span>{" "}
//               to{" "}
//               <span className="text-slate-800 font-extrabold">
//                 {Math.min(indexOfLast, filtered.length)}
//               </span>{" "}
//               of{" "}
//               <span className="text-slate-800 font-extrabold">
//                 {filtered.length}
//               </span>{" "}
//               entries
//             </p>

//             <div className="flex items-center gap-2">
//               <button
//                 type="button"
//                 onClick={handlePrev}
//                 disabled={currentPage === 1}
//                 className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-green-50 hover:text-green-700 hover:border-green-200 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
//                 aria-label="Previous page"
//               >
//                 <ChevronLeft size={18} />
//               </button>

//               <span className="min-w-[76px] text-center px-3 py-2 rounded-xl bg-green-50 border border-green-100 text-xs font-extrabold text-green-800">
//                 {currentPage} / {totalPages}
//               </span>

//               <button
//                 type="button"
//                 onClick={handleNext}
//                 disabled={currentPage === totalPages}
//                 className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-green-50 hover:text-green-700 hover:border-green-200 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
//                 aria-label="Next page"
//               >
//                 <ChevronRight size={18} />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Footer note */}
//       <div className="mt-3 flex items-start gap-2 px-1">
//         <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-1.5 shrink-0" />
//         <p className="text-[10px] text-slate-400 leading-relaxed">
//           Transaction amounts and records are displayed according to the
//           available wallet history.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default CreditToWalletHistory;


import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { getUserId } from "../../utils/authUtils";
import {
  Search, ChevronLeft, ChevronRight, Wallet, ArrowDownLeft,
  AlertCircle, ArrowRightLeft, CalendarDays, ArrowUpRight,
  RefreshCw, FileText, X,
} from "lucide-react";

const CreditToWalletHistory = () => {
  const userId = getUserId();

  const [transactions, setTransactions] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // Format transaction source names
  const formatSource = (src) => {
    if (!src) return "-";

    const s = String(src).toLowerCase().trim();

    // Supports pool1, pool_1, pool 1, pool-1
    const poolMatch = s.match(/^pool[\s_-]?(\d+)$/);

    if (poolMatch) {
      return `Community Level ${poolMatch[1]}`;
    }

    const sourceLabels = {
      pool: "Community Income",
      direct: "Direct Income",
      level: "Level Income",
      reward: "Team Reward",
    };

    return sourceLabels[s] || src;
  };

  // Safely read transaction amount
  const getAmount = (txn) => {
    let value = 0;

    if (
      txn.amount &&
      typeof txn.amount === "object" &&
      txn.amount.$numberDecimal
    ) {
      value = parseFloat(txn.amount.$numberDecimal);
    } else if (txn.amount !== undefined && txn.amount !== null) {
      value = parseFloat(txn.amount);
    } else {
      value = parseFloat(txn.grossAmount || 0);
    }

    return Number.isFinite(value) ? value : 0;
  };

  // Fetch transaction history
  useEffect(() => {
    if (!userId) {
      setErrorMessage("User ID not found. Please log in again.");
      setLoading(false);
      return;
    }

    let isMounted = true;

    const fetchHistory = async () => {
      setLoading(true);
      setErrorMessage("");

      try {
        const res = await api.get(
          `/wallet/history/${userId}?t=${new Date().getTime()}`
        );

        const rawData = res.data.history
          ? res.data.history
          : Array.isArray(res.data)
          ? res.data
          : [];

        const creditTxs = rawData
          .filter(
            (tx) =>
              tx.type === "credit_to_wallet" ||
              tx.type === "binary_income" ||
              tx.type === "credit"
          )
          .filter((tx) => {
            const desc = (tx.description || "").toLowerCase();
            const source = (tx.source || "").toLowerCase();

            // Preserve existing exclusions
            if (
              source === "system" ||
              source === "pool" ||
              source === "instant_leader_bonus" ||
              source === "admin_bonus"
            ) {
              return false;
            }

            if (
              desc.includes("single leg") ||
              desc.includes("singel leg") ||
              desc.includes("auto-pool") ||
              desc.includes("unlocked") ||
              desc.includes("community income") ||
              desc.includes("instant leader bonus") ||
              desc.includes("instant bonus")
            ) {
              return false;
            }

            return true;
          })
          .map((tx) => ({
            ...tx,
            source: formatSource(tx.source),
          }))
          .sort(
            (a, b) =>
              new Date(b.createdAt || b.date) -
              new Date(a.createdAt || a.date)
          );

        if (isMounted) {
          setTransactions(creditTxs);
          setFiltered(creditTxs);
        }
      } catch (err) {
        console.error("Failed to fetch wallet transactions", err);

        if (isMounted) {
          setErrorMessage(
            err.response?.data?.message ||
              "Failed to load history. Please try again later."
          );
          setTransactions([]);
          setFiltered([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchHistory();

    return () => {
      isMounted = false;
    };
  }, [userId]);

  // Search transactions
  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();

    setSearch(value);
    setCurrentPage(1);

    if (!value.trim()) {
      setFiltered(transactions);
      return;
    }

    const result = transactions.filter(
      (txn) =>
        txn.source?.toLowerCase().includes(value) ||
        String(txn.userId || "").toLowerCase().includes(value) ||
        String(txn.type || "").toLowerCase().includes(value)
    );

    setFiltered(result);
  };

  // Total credited amount
  const totalCredit = filtered.reduce(
    (acc, txn) => acc + getAmount(txn),
    0
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const paginated = filtered.slice(indexOfFirst, indexOfLast);

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage((p) => p - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((p) => p + 1);
    }
  };

  const formatDate = (value) => {
    if (!value) return { date: "-", time: "-" };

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

  const getTransactionType = (txn) => {
    return txn.type === "binary_income"
      ? "Binary Income"
      : "Credit";
  };

  const clearSearch = () => {
    setSearch("");
    setFiltered(transactions);
    setCurrentPage(1);
  };

  return (
    <div className="relative z-10 mx-auto w-full max-w-7xl px-2 pb-8 sm:px-4 lg:px-5">
      <style>{`
        .cwh-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
        .cwh-scroll::-webkit-scrollbar-track { background: #241e19; border-radius: 20px; }
        .cwh-scroll::-webkit-scrollbar-thumb { background: #806b56; border-radius: 20px; }
        .cwh-row { transition: background .18s ease; }
        .cwh-row:hover { background: #302720; }
        .cwh-input:focus { outline: none; border-color: #b69a7e; box-shadow: 0 0 0 3px rgba(194,169,143,.12); }
      `}</style>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#6b5745] bg-[#30251f] text-[#d6bd9f]">
            <Wallet size={20} />
          </div>
          <div>
            <h1 className="text-base font-black tracking-wide text-[#eee3d6] sm:text-lg">Credit To Wallet</h1>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#9b8978]">Transaction History</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-2 rounded-lg border border-[#594a3d] bg-[#241e19] px-3 py-2 text-[10px] font-bold text-[#c2a98f]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#c2a98f]" /> Wallet Records
        </span>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[#514235] bg-[#241e19] p-3.5 sm:p-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3a2d23] text-[#d2b99b]"><Wallet size={17}/></div>
          <p className="mt-3 text-[9px] font-bold uppercase tracking-wider text-[#a89582]">Total Credited</p>
          <p className="mt-1 break-all text-lg font-black text-[#e5d3bd] sm:text-xl">+ ${totalCredit.toFixed(2)}</p>
        </div>
        <div className="rounded-xl border border-[#514235] bg-[#241e19] p-3.5 sm:p-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3a2d23] text-[#d2b99b]"><FileText size={17}/></div>
          <p className="mt-3 text-[9px] font-bold uppercase tracking-wider text-[#a89582]">Transactions</p>
          <p className="mt-1 text-lg font-black text-[#e5d3bd] sm:text-xl">{filtered.length.toLocaleString("en-IN")}</p>
        </div>
        <div className="col-span-2 rounded-xl border border-[#514235] bg-[#241e19] p-3.5 sm:col-span-1 sm:p-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3a2d23] text-[#d2b99b]"><ArrowUpRight size={17}/></div>
          <p className="mt-3 text-[9px] font-bold uppercase tracking-wider text-[#a89582]">Current Page</p>
          <p className="mt-1 text-lg font-black text-[#e5d3bd] sm:text-xl">{loading ? "—" : `${currentPage} / ${totalPages}`}</p>
        </div>
      </div>

      {errorMessage && (
        <div className="mb-4 flex items-start gap-3 rounded-xl border border-[#70443d] bg-[#35231f] px-4 py-3 text-[#e8a99d]">
          <AlertCircle size={18} className="mt-0.5 shrink-0"/>
          <span className="text-xs font-semibold">{errorMessage}</span>
        </div>
      )}

      <div className="mb-4 rounded-xl border border-[#514235] bg-[#241e19] p-3 sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a89582]"/>
            <input type="text" placeholder="Search by User ID, Source, or Type..." value={search} onChange={handleSearch}
              className="cwh-input h-11 w-full rounded-lg border border-[#594a3d] bg-[#191614] pl-10 pr-10 text-xs font-semibold text-[#eee3d6] placeholder:text-[#827365] sm:text-sm"/>
            {search && <button type="button" onClick={clearSearch} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a89582] hover:text-[#e5c9a8]"><X size={16}/></button>}
          </div>
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#a89582]"><FileText size={14}/>{filtered.length} Records</span>
            <select value={itemsPerPage} onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
              className="rounded-lg border border-[#594a3d] bg-[#191614] px-3 py-2.5 text-xs font-bold text-[#d9c7b2] outline-none">
              <option value={10}>10 / Page</option><option value={25}>25 / Page</option><option value={50}>50 / Page</option><option value={100}>100 / Page</option>
            </select>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#514235] bg-[#241e19]">
        <div className="flex items-center justify-between border-b border-[#493b30] px-4 py-3">
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-[#e5d3bd]">Wallet Transactions</h3>
            <p className="mt-0.5 text-[10px] text-[#958372]">Your credited wallet activity</p>
          </div>
          <CalendarDays size={17} className="text-[#c2a98f]"/>
        </div>
        <div className="cwh-scroll w-full overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#514235] bg-[#30251f] text-[9px] uppercase tracking-wider text-[#b9a58f]">
                <th className="px-3 py-3 text-center font-black sm:px-4">Sr.</th>
                <th className="px-3 py-3 font-black sm:px-4">Date &amp; Time</th>
                <th className="px-3 py-3 font-black sm:px-4">Type</th>
                <th className="px-3 py-3 font-black sm:px-4">Source</th>
                <th className="px-3 py-3 text-right font-black sm:px-4">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#40342b]">
              {loading ? (
                <tr><td colSpan="5" className="py-14 text-center"><RefreshCw size={23} className="mx-auto mb-3 animate-spin text-[#c2a98f]"/><p className="text-xs font-semibold text-[#a89582]">Loading records...</p></td></tr>
              ) : paginated.length === 0 ? (
                <tr><td colSpan="5" className="py-14 text-center"><Wallet size={25} className="mx-auto mb-3 text-[#806b56]"/><p className="text-sm font-bold text-[#d8c7b4]">{errorMessage ? "Could not load data" : "No Transactions Found"}</p><p className="mt-1 text-xs text-[#958372]">{search ? "Try another search keyword." : "Your wallet credits will appear here."}</p></td></tr>
              ) : paginated.map((txn, idx) => {
                const date = formatDate(txn.createdAt || txn.date);
                const isBinary = txn.type === "binary_income";
                const amount = getAmount(txn);
                return (
                  <tr key={txn._id || idx} className="cwh-row">
                    <td className="px-3 py-3.5 text-center text-[10px] font-bold text-[#887766] sm:px-4">{indexOfFirst + idx + 1}</td>
                    <td className="whitespace-nowrap px-3 py-3.5 sm:px-4"><p className="text-[11px] font-bold text-[#e0d2c2]">{date.date}</p><p className="mt-1 text-[10px] text-[#958372]">{date.time}</p></td>
                    <td className="px-3 py-3.5 sm:px-4"><span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-1.5 text-[9px] font-extrabold ${isBinary ? "border-[#665078] bg-[#34283d] text-[#d0b5e5]" : "border-[#62513f] bg-[#382d23] text-[#d9bd9b]"}`}>{isBinary ? <ArrowRightLeft size={11}/> : <ArrowDownLeft size={11}/>}{getTransactionType(txn)}</span></td>
                    <td className="px-3 py-3.5 text-[11px] font-bold text-[#d1c0ad] sm:px-4">{txn.source || "-"}</td>
                    <td className="whitespace-nowrap px-3 py-3.5 text-right sm:px-4"><span className="inline-flex items-center gap-1 text-xs font-black text-[#d8bd9b]"><ArrowUpRight size={13}/>+ ${amount.toFixed(2)}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {!loading && !errorMessage && filtered.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-[#493b30] bg-[#211b17] px-3 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-center text-[10px] font-semibold text-[#a89582] sm:text-left">Showing <span className="font-black text-[#e2d2c0]">{indexOfFirst + 1}</span> to <span className="font-black text-[#e2d2c0]">{Math.min(indexOfLast, filtered.length)}</span> of <span className="font-black text-[#e2d2c0]">{filtered.length}</span> entries</p>
            <div className="flex items-center justify-center gap-2">
              <button type="button" onClick={handlePrev} disabled={currentPage === 1} aria-label="Previous page" className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#594a3d] bg-[#30251f] text-[#d4c1aa] hover:border-[#b69a7e] disabled:cursor-not-allowed disabled:opacity-35"><ChevronLeft size={17}/></button>
              <span className="min-w-[76px] rounded-lg border border-[#66513e] bg-[#382d23] px-3 py-2 text-center text-xs font-black text-[#dfc5a7]">{currentPage} / {totalPages}</span>
              <button type="button" onClick={handleNext} disabled={currentPage === totalPages} aria-label="Next page" className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#594a3d] bg-[#30251f] text-[#d4c1aa] hover:border-[#b69a7e] disabled:cursor-not-allowed disabled:opacity-35"><ChevronRight size={17}/></button>
            </div>
          </div>
        )}
      </div>
      <p className="mt-3 px-1 text-[10px] leading-relaxed text-[#88796b]">Transaction amounts and records are displayed according to the available wallet history.</p>
    </div>
  );
};

export default CreditToWalletHistory;
