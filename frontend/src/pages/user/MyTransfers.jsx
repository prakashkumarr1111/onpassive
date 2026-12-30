 

// import React, { useEffect, useState, useCallback } from "react";
// import api from "../../api/axios";
// import { useAuth } from "../../context/AuthContext";
// import {
//   Search,
//   ChevronLeft,
//   ChevronRight,
//   ArrowRightLeft,
//   ArrowUpRight,
//   ArrowDownLeft,
//   Wallet,
//   CalendarDays,
//   RefreshCw,
//   X,
//   Send,
//   Download,
//   Users,
//   FileText,
//   TrendingUp,
// } from "lucide-react";

// const MyTransfers = () => {
//   const { user } = useAuth();

//   const [transfers, setTransfers] = useState([]);
//   const [view, setView] = useState("sent");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [itemsPerPage, setItemsPerPage] = useState(10);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const userId = user?.userId;

//   const fetchTransfers = useCallback(async () => {
//     if (!userId) {
//       setTransfers([]);
//       setLoading(false);
//       return;
//     }

//     try {
//       setLoading(true);
//       setError("");

//       const res = await api.get(
//         `/transaction/transactions/${userId}?type=transfer&t=${new Date().getTime()}`
//       );

//       const rawData = Array.isArray(res.data) ? res.data : [];

//       // Remove duplicate entries of the same transfer within 10 seconds
//       const uniqueData = rawData.reduce((acc, current) => {
//         const isDuplicate = acc.find(
//           (item) =>
//             Number(item.amount) === Number(current.amount) &&
//             String(item.toUserId) === String(current.toUserId) &&
//             String(item.fromUserId) === String(current.fromUserId) &&
//             Math.abs(
//               new Date(item.createdAt).getTime() -
//                 new Date(current.createdAt).getTime()
//             ) < 10000
//         );

//         if (!isDuplicate) {
//           acc.push(current);
//         }

//         return acc;
//       }, []);

//       const sortedData = uniqueData.sort(
//         (a, b) =>
//           new Date(b.createdAt).getTime() -
//           new Date(a.createdAt).getTime()
//       );

//       setTransfers(sortedData);
//     } catch (err) {
//       console.error("Failed to fetch transfers", err);
//       setError(
//         err.response?.data?.message ||
//           "Unable to load transfer history. Please try again."
//       );
//       setTransfers([]);
//     } finally {
//       setLoading(false);
//     }
//   }, [userId]);

//   useEffect(() => {
//     fetchTransfers();
//   }, [fetchTransfers]);

//   const sentTransfers = transfers.filter(
//     (txn) => String(txn.fromUserId) === String(userId)
//   );

//   const receivedTransfers = transfers.filter(
//     (txn) => String(txn.toUserId) === String(userId)
//   );

//   const filtered = view === "sent" ? sentTransfers : receivedTransfers;

//   const totalSentAmount = sentTransfers.reduce(
//     (sum, txn) => sum + Number(txn.amount || 0),
//     0
//   );

//   const totalReceivedAmount = receivedTransfers.reduce(
//     (sum, txn) => sum + Number(txn.amount || 0),
//     0
//   );

//   const searchedTransfers = filtered.filter((txn) => {
//     const searchLower = searchTerm.toLowerCase().trim();

//     if (!searchLower) return true;

//     return view === "sent"
//       ? String(txn.toUserId || "").toLowerCase().includes(searchLower)
//       : String(txn.fromUserId || "").toLowerCase().includes(searchLower);
//   });

//   const totalPages =
//     Math.ceil(searchedTransfers.length / itemsPerPage) || 1;

//   const paginatedTransfers = searchedTransfers.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   const handlePrev = () => {
//     setCurrentPage((prev) => Math.max(prev - 1, 1));
//   };

//   const handleNext = () => {
//     setCurrentPage((prev) => Math.min(prev + 1, totalPages));
//   };

//   const handleViewChange = (newView) => {
//     setView(newView);
//     setSearchTerm("");
//     setCurrentPage(1);
//   };

//   const formatDate = (value) => {
//     const date = new Date(value);

//     if (!value || Number.isNaN(date.getTime())) {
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

//   const formatAmount = (amount) => {
//     const value = Number(amount || 0);
//     return Number.isFinite(value) ? value.toFixed(2) : "0.00";
//   };

//   return (
//     <div className="w-full max-w-7xl mx-auto px-2 sm:px-4 lg:px-5 pb-8 relative z-10 animate-in fade-in duration-500">
//       <style>{`
//         .transfer-history-scroll::-webkit-scrollbar {
//           width: 6px;
//           height: 6px;
//         }

//         .transfer-history-scroll::-webkit-scrollbar-track {
//           background: #f1f5f9;
//           border-radius: 20px;
//         }

//         .transfer-history-scroll::-webkit-scrollbar-thumb {
//           background: #b8c99c;
//           border-radius: 20px;
//         }

//         .transfer-history-scroll::-webkit-scrollbar-thumb:hover {
//           background: #78964c;
//         }

//         .transfer-history-row {
//           transition: background .2s ease;
//         }

//         .transfer-history-row:hover {
//           background: #f6faf3;
//         }

//         @media (max-width: 640px) {
//           .transfer-history-mobile { display: block; }
//           .transfer-history-desktop { display: none; }
//         }

//         @media (min-width: 641px) {
//           .transfer-history-mobile { display: none; }
//           .transfer-history-desktop { display: block; }
//         }
//       `}</style>

//       {/* Page Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
//         <div className="flex items-center gap-3 min-w-0">
//           <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-green-800 to-green-500 flex items-center justify-center shadow-lg shadow-green-900/15 shrink-0">
//             <ArrowRightLeft size={23} className="text-white" />
//           </div>

//           <div className="min-w-0">
//             <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
//               P2P Transfers
//             </h2>

//             <div className="flex items-center gap-2 mt-1">
//               <span className="w-5 h-[2px] bg-yellow-500 rounded-full" />
//               <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[1.5px] text-slate-500">
//                 Transfer History
//               </span>
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center gap-2 text-xs font-semibold text-green-800 bg-green-50 border border-green-100 rounded-xl px-3 py-2 w-fit">
//           <span className="w-2 h-2 rounded-full bg-green-500" />
//           Transfers
//         </div>
//       </div>

//       {/* Summary Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-5">
//         {/* Sent */}
//         <div className="relative overflow-hidden rounded-2xl bg-white border border-red-100 p-4 sm:p-5 shadow-sm">
//           <div className="absolute -right-7 -top-8 w-28 h-28 rounded-full bg-red-50" />

//           <div className="relative z-10 flex items-center justify-between gap-3">
//             <div>
//               <div className="flex items-center gap-2 mb-2">
//                 <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
//                   <Send size={16} className="text-red-500" />
//                 </div>
//                 <p className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-500">
//                   Total Sent
//                 </p>
//               </div>

//               <h3 className="text-2xl sm:text-3xl font-black text-red-600 tracking-tight">
//                 ${formatAmount(totalSentAmount)}
//               </h3>

//               <p className="text-[10px] text-slate-400 mt-1">
//                 {sentTransfers.length} sent transactions
//               </p>
//             </div>

//             <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
//               <ArrowUpRight size={24} className="text-red-500" />
//             </div>
//           </div>

//           <div className="absolute bottom-0 left-0 h-1 w-full bg-red-50">
//             <div className="h-full w-1/3 bg-red-400 rounded-r-full" />
//           </div>
//         </div>

//         {/* Received */}
//         <div className="relative overflow-hidden rounded-2xl bg-white border border-green-100 p-4 sm:p-5 shadow-sm">
//           <div className="absolute -right-7 -top-8 w-28 h-28 rounded-full bg-green-50" />

//           <div className="relative z-10 flex items-center justify-between gap-3">
//             <div>
//               <div className="flex items-center gap-2 mb-2">
//                 <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
//                   <Download size={16} className="text-green-700" />
//                 </div>
//                 <p className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-500">
//                   Total Received
//                 </p>
//               </div>

//               <h3 className="text-2xl sm:text-3xl font-black text-green-700 tracking-tight">
//                 ${formatAmount(totalReceivedAmount)}
//               </h3>

//               <p className="text-[10px] text-slate-400 mt-1">
//                 {receivedTransfers.length} received transactions
//               </p>
//             </div>

//             <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
//               <ArrowDownLeft size={24} className="text-green-700" />
//             </div>
//           </div>

//           <div className="absolute bottom-0 left-0 h-1 w-full bg-green-50">
//             <div className="h-full w-1/3 bg-green-500 rounded-r-full" />
//           </div>
//         </div>
//       </div>

//       {/* Sent / Received Tabs */}
//       <div className="bg-white border border-slate-200 rounded-2xl p-2 mb-4 shadow-sm">
//         <div className="grid grid-cols-2 gap-2">
//           <button
//             type="button"
//             onClick={() => handleViewChange("sent")}
//             className={`flex items-center justify-center gap-2 px-3 py-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
//               view === "sent"
//                 ? "bg-gradient-to-r from-green-800 to-green-600 text-white shadow-md shadow-green-900/15"
//                 : "bg-slate-50 text-slate-500 hover:bg-green-50 hover:text-green-800"
//             }`}
//           >
//             <ArrowUpRight size={17} />
//             Sent Transfers
//             <span
//               className={`px-2 py-0.5 rounded-md text-[10px] ${
//                 view === "sent"
//                   ? "bg-white/20 text-white"
//                   : "bg-white text-slate-500"
//               }`}
//             >
//               {sentTransfers.length}
//             </span>
//           </button>

//           <button
//             type="button"
//             onClick={() => handleViewChange("received")}
//             className={`flex items-center justify-center gap-2 px-3 py-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
//               view === "received"
//                 ? "bg-gradient-to-r from-green-800 to-green-600 text-white shadow-md shadow-green-900/15"
//                 : "bg-slate-50 text-slate-500 hover:bg-green-50 hover:text-green-800"
//             }`}
//           >
//             <ArrowDownLeft size={17} />
//             Received
//             <span
//               className={`px-2 py-0.5 rounded-md text-[10px] ${
//                 view === "received"
//                   ? "bg-white/20 text-white"
//                   : "bg-white text-slate-500"
//               }`}
//             >
//               {receivedTransfers.length}
//             </span>
//           </button>
//         </div>
//       </div>

//       {/* Search and Entries */}
//       <div className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 mb-4 shadow-sm">
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
//           <div className="relative w-full sm:max-w-md">
//             <Search
//               size={17}
//               className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//             />

//             <input
//               type="text"
//               placeholder={
//                 view === "sent"
//                   ? "Search Receiver ID..."
//                   : "Search Sender ID..."
//               }
//               value={searchTerm}
//               onChange={(e) => {
//                 setSearchTerm(e.target.value);
//                 setCurrentPage(1);
//               }}
//               className="w-full h-11 pl-10 pr-10 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm font-medium outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:border-green-600 focus:ring-4 focus:ring-green-600/10"
//             />

//             {searchTerm && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   setSearchTerm("");
//                   setCurrentPage(1);
//                 }}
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
//               <span>{searchedTransfers.length} Records</span>
//             </div>

//             <select
//               value={itemsPerPage}
//               onChange={(e) => {
//                 setItemsPerPage(Number(e.target.value));
//                 setCurrentPage(1);
//               }}
//               className="h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 outline-none focus:border-green-600"
//               aria-label="Rows per page"
//             >
//               <option value={10}>10 / Page</option>
//               <option value={20}>20 / Page</option>
//               <option value={50}>50 / Page</option>
//               <option value={100}>100 / Page</option>
//             </select>
//           </div>
//         </div>
//       </div>

//       {/* Transfer Table */}
//       <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
//         <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-slate-100 bg-white">
//           <div>
//             <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
//               {view === "sent" ? "Sent Transactions" : "Received Transactions"}
//             </h3>
//             <p className="text-[10px] text-slate-400 font-medium mt-0.5">
//               {view === "sent"
//                 ? "Transfers sent to other users"
//                 : "Transfers received from other users"}
//             </p>
//           </div>

//           <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
//             <Users size={16} className="text-green-700" />
//           </div>
//         </div>

//         {/* Desktop Table */}
//         <div className="transfer-history-desktop overflow-x-auto transfer-history-scroll">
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
//                   {view === "sent" ? "Receiver ID" : "Sender ID"}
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
//                       Loading transfers...
//                     </p>
//                   </td>
//                 </tr>
//               ) : error ? (
//                 <tr>
//                   <td colSpan="5" className="py-14 text-center">
//                     <p className="text-sm font-bold text-red-600">{error}</p>
//                     <button
//                       type="button"
//                       onClick={fetchTransfers}
//                       className="mt-3 text-xs font-bold text-green-700 hover:underline"
//                     >
//                       Try Again
//                     </button>
//                   </td>
//                 </tr>
//               ) : paginatedTransfers.length === 0 ? (
//                 <tr>
//                   <td colSpan="5" className="py-14 text-center">
//                     <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-3">
//                       <ArrowRightLeft
//                         size={22}
//                         className="text-slate-400"
//                       />
//                     </div>
//                     <p className="text-sm font-bold text-slate-600">
//                       No {view} transfers found
//                     </p>
//                     <p className="text-xs text-slate-400 mt-1">
//                       {searchTerm
//                         ? "Try another user ID."
//                         : "Your transfer records will appear here."}
//                     </p>
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedTransfers.map((txn, idx) => {
//                   const isSent = view === "sent";
//                   const date = formatDate(txn.createdAt);
//                   const counterparty = isSent
//                     ? txn.toUserId
//                     : txn.fromUserId;

//                   return (
//                     <tr
//                       key={txn._id || idx}
//                       className="transfer-history-row border-b border-slate-100 last:border-0"
//                     >
//                       <td className="px-4 py-4 text-center text-xs font-bold text-slate-400">
//                         {(currentPage - 1) * itemsPerPage + idx + 1}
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
//                             isSent
//                               ? "bg-red-50 text-red-600 border-red-100"
//                               : "bg-green-50 text-green-700 border-green-100"
//                           }`}
//                         >
//                           {isSent ? (
//                             <ArrowUpRight size={12} />
//                           ) : (
//                             <ArrowDownLeft size={12} />
//                           )}
//                           {isSent ? "Sent" : "Received"}
//                         </span>
//                       </td>

//                       <td className="px-4 py-4">
//                         <span className="inline-flex items-center gap-2 text-xs font-extrabold text-slate-700 bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg">
//                           <Users size={13} className="text-green-700" />
//                           {counterparty || "-"}
//                         </span>
//                       </td>

//                       <td className="px-4 py-4 text-right">
//                         <span
//                           className={`text-sm font-extrabold ${
//                             isSent ? "text-red-600" : "text-green-700"
//                           }`}
//                         >
//                           {isSent ? "-" : "+"} $
//                           {formatAmount(txn.amount)}
//                         </span>
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Mobile Cards */}
//         <div className="transfer-history-mobile p-3 space-y-2.5">
//           {loading ? (
//             <div className="py-12 text-center">
//               <RefreshCw
//                 size={25}
//                 className="animate-spin text-green-600 mx-auto mb-3"
//               />
//               <p className="text-xs font-bold text-slate-500">
//                 Loading transfers...
//               </p>
//             </div>
//           ) : error ? (
//             <div className="py-10 text-center">
//               <p className="text-sm font-bold text-red-600">{error}</p>
//               <button
//                 type="button"
//                 onClick={fetchTransfers}
//                 className="mt-3 text-xs font-bold text-green-700 hover:underline"
//               >
//                 Try Again
//               </button>
//             </div>
//           ) : paginatedTransfers.length === 0 ? (
//             <div className="py-12 text-center">
//               <ArrowRightLeft
//                 size={24}
//                 className="text-slate-400 mx-auto mb-3"
//               />
//               <p className="text-sm font-bold text-slate-600">
//                 No {view} transfers found
//               </p>
//               <p className="text-xs text-slate-400 mt-1">
//                 {searchTerm
//                   ? "Try another user ID."
//                   : "Your transfer records will appear here."}
//               </p>
//             </div>
//           ) : (
//             paginatedTransfers.map((txn, idx) => {
//               const isSent = view === "sent";
//               const date = formatDate(txn.createdAt);
//               const counterparty = isSent
//                 ? txn.toUserId
//                 : txn.fromUserId;

//               return (
//                 <div
//                   key={txn._id || idx}
//                   className="border border-slate-200 rounded-xl p-3.5 bg-white"
//                 >
//                   <div className="flex items-start justify-between gap-3">
//                     <div className="flex items-center gap-2.5 min-w-0">
//                       <div
//                         className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
//                           isSent
//                             ? "bg-red-50 text-red-500"
//                             : "bg-green-50 text-green-700"
//                         }`}
//                       >
//                         {isSent ? (
//                           <ArrowUpRight size={18} />
//                         ) : (
//                           <ArrowDownLeft size={18} />
//                         )}
//                       </div>

//                       <div className="min-w-0">
//                         <p className="text-xs font-extrabold text-slate-800">
//                           {isSent ? "Sent Transfer" : "Received Transfer"}
//                         </p>
//                         <p className="text-[10px] text-slate-400 mt-1">
//                           {isSent ? "Receiver ID" : "Sender ID"}:{" "}
//                           <span className="font-bold text-slate-600">
//                             {counterparty || "-"}
//                           </span>
//                         </p>
//                       </div>
//                     </div>

//                     <div
//                       className={`text-sm font-extrabold shrink-0 ${
//                         isSent ? "text-red-600" : "text-green-700"
//                       }`}
//                     >
//                       {isSent ? "-" : "+"} ${formatAmount(txn.amount)}
//                     </div>
//                   </div>

//                   <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
//                     <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
//                       <CalendarDays
//                         size={12}
//                         className="text-green-700"
//                       />
//                       <span>{date.date}</span>
//                       <span className="text-slate-300">•</span>
//                       <span>{date.time}</span>
//                     </div>

//                     <span className="text-[10px] font-bold text-slate-400">
//                       #{(currentPage - 1) * itemsPerPage + idx + 1}
//                     </span>
//                   </div>
//                 </div>
//               );
//             })
//           )}
//         </div>

//         {/* Pagination */}
//         {!loading && !error && searchedTransfers.length > 0 && (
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
//                 {(currentPage - 1) * itemsPerPage + 1}
//               </span>{" "}
//               to{" "}
//               <span className="font-extrabold text-slate-800">
//                 {Math.min(
//                   currentPage * itemsPerPage,
//                   searchedTransfers.length
//                 )}
//               </span>{" "}
//               of{" "}
//               <span className="font-extrabold text-slate-800">
//                 {searchedTransfers.length}
//               </span>
//             </p>

//             <div className="flex items-center gap-2">
//               <button
//                 type="button"
//                 onClick={handlePrev}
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
//                 type="button"
//                 onClick={handleNext}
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

//       {/* Footer */}
//       <div className="mt-3 flex items-start gap-2 px-1">
//         <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-1.5 shrink-0" />
//         <p className="text-[10px] text-slate-400 leading-relaxed">
//           Transfer records are displayed according to the available transaction history.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default MyTransfers;


 
import React, { useEffect, useState, useCallback } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  ArrowRightLeft,
  ArrowUpRight,
  ArrowDownLeft,
  Wallet,
  CalendarDays,
  RefreshCw,
  X,
  Send,
  Download,
  Users,
  FileText,
  TrendingUp,
} from "lucide-react";

const MyTransfers = () => {
  const { user } = useAuth();

  const [transfers, setTransfers] = useState([]);
  const [view, setView] = useState("sent");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const userId = user?.userId;

  const fetchTransfers = useCallback(async () => {
    if (!userId) {
      setTransfers([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await api.get(
        `/transaction/transactions/${userId}?type=transfer&t=${new Date().getTime()}`
      );

      const rawData = Array.isArray(res.data) ? res.data : [];

      // Remove duplicate entries of the same transfer within 10 seconds
      const uniqueData = rawData.reduce((acc, current) => {
        const isDuplicate = acc.find(
          (item) =>
            Number(item.amount) === Number(current.amount) &&
            String(item.toUserId) === String(current.toUserId) &&
            String(item.fromUserId) === String(current.fromUserId) &&
            Math.abs(
              new Date(item.createdAt).getTime() -
                new Date(current.createdAt).getTime()
            ) < 10000
        );

        if (!isDuplicate) {
          acc.push(current);
        }

        return acc;
      }, []);

      const sortedData = uniqueData.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      );

      setTransfers(sortedData);
    } catch (err) {
      console.error("Failed to fetch transfers", err);
      setError(
        err.response?.data?.message ||
          "Unable to load transfer history. Please try again."
      );
      setTransfers([]);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchTransfers();
  }, [fetchTransfers]);

  const sentTransfers = transfers.filter(
    (txn) => String(txn.fromUserId) === String(userId)
  );

  const receivedTransfers = transfers.filter(
    (txn) => String(txn.toUserId) === String(userId)
  );

  const filtered = view === "sent" ? sentTransfers : receivedTransfers;

  const totalSentAmount = sentTransfers.reduce(
    (sum, txn) => sum + Number(txn.amount || 0),
    0
  );

  const totalReceivedAmount = receivedTransfers.reduce(
    (sum, txn) => sum + Number(txn.amount || 0),
    0
  );

  const searchedTransfers = filtered.filter((txn) => {
    const searchLower = searchTerm.toLowerCase().trim();

    if (!searchLower) return true;

    return view === "sent"
      ? String(txn.toUserId || "").toLowerCase().includes(searchLower)
      : String(txn.fromUserId || "").toLowerCase().includes(searchLower);
  });

  const totalPages =
    Math.ceil(searchedTransfers.length / itemsPerPage) || 1;

  const paginatedTransfers = searchedTransfers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePrev = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const handleViewChange = (newView) => {
    setView(newView);
    setSearchTerm("");
    setCurrentPage(1);
  };

  const formatDate = (value) => {
    const date = new Date(value);

    if (!value || Number.isNaN(date.getTime())) {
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

  const formatAmount = (amount) => {
    const value = Number(amount || 0);
    return Number.isFinite(value) ? value.toFixed(2) : "0.00";
  };

  return (
    <div className="usdt-transfer-history w-full max-w-7xl mx-auto px-2 sm:px-4 lg:px-5 pb-8">
      <style>{`
        .usdt-transfer-history{color:#eaf2ff}
        .usdt-transfer-history *{box-sizing:border-box}
        .tr-panel{overflow:hidden;border:1px solid #d9ad3c88;border-radius:16px;background:linear-gradient(145deg,#103b70,#0a2d57)}
        .tr-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 15px;border-bottom:1px solid #ffffff17}
        .tr-control{height:40px;border:1px solid #32608b;border-radius:9px;background:#061a39;color:#eaf2ff;font-size:11px;outline:none}
        .tr-control:focus{border-color:#ffda75;box-shadow:0 0 0 2px #ffda7520}
        .tr-search{width:min(100%,420px);padding:0 12px 0 36px}
        .tr-stat{padding:13px 14px;border:1px solid #32608b;border-radius:12px;background:linear-gradient(135deg,#103b70,#241e19)}
        .tr-stat-label{color:#9eb4cf;font-size:8px;font-weight:900;letter-spacing:.7px;text-transform:uppercase}
        .tr-stat-value{margin-top:6px;font:950 clamp(16px,2vw,22px) ui-monospace,monospace;overflow-wrap:anywhere}
        .tr-tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:6px;border:1px solid #d9ad3c88;border-radius:12px;background:#0a2d57}
        .tr-tab{display:flex;align-items:center;justify-content:center;gap:8px;min-height:40px;padding:8px;border:1px solid transparent;border-radius:8px;color:#9eb4cf;font-size:10px;font-weight:900}
        .tr-tab.active{background:linear-gradient(110deg,#ffda75,#987b61);color:#061a39}
        .tr-table-scroll{width:100%;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:thin;scrollbar-color:#47729e #061a39}
        .tr-table-scroll::-webkit-scrollbar{height:7px}
        .tr-table-scroll::-webkit-scrollbar-track{background:#061a39}
        .tr-table-scroll::-webkit-scrollbar-thumb{background:#47729e;border-radius:20px}
        .tr-table{width:100%;min-width:680px;border-collapse:separate;border-spacing:0;text-align:left}
        .tr-table thead th{padding:13px 12px;background:#061a39;border-bottom:1px solid #d9ad3c66;color:#ffda75;font-size:9px;font-weight:950;letter-spacing:.8px;text-transform:uppercase;white-space:nowrap}
        .tr-table tbody td{padding:13px 12px;border-bottom:1px solid #ffffff17;color:#dce8f8;font-size:10px;vertical-align:middle}
        .tr-table tbody tr:last-child td{border-bottom:0}
        .tr-table tbody tr{background:rgba(25,22,20,.18);transition:background .15s}
        .tr-table tbody tr:hover{background:rgba(194,169,143,.07)}
        .tr-date{color:#eaf2ff;font:800 10px ui-monospace,monospace;white-space:nowrap}
        .tr-time{display:block;margin-top:4px;color:#8fa8c6;font:9px ui-monospace,monospace;white-space:nowrap}
        .tr-type{display:inline-flex;align-items:center;gap:6px;padding:5px 8px;border:1px solid #d9ad3c66;border-radius:6px;background:#103b70;font-size:8px;font-weight:950;white-space:nowrap}
        .tr-party{display:inline-flex;align-items:center;gap:6px;padding:6px 8px;border:1px solid #32608b;border-radius:7px;background:#061a39;color:#dce8f8;font:800 9px ui-monospace,monospace;white-space:nowrap}
        .tr-amount{font:950 11px ui-monospace,monospace;white-space:nowrap}
        .tr-pagination{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 15px;border-top:1px solid #ffffff17;background:#0a2d57}
        .tr-page-btn{width:34px;height:34px;display:grid;place-items:center;border:1px solid #32608b;border-radius:8px;background:#103b70;color:#dce8f8}
        .tr-page-btn:disabled{opacity:.35;cursor:not-allowed}
        .tr-empty{padding:40px 15px!important;text-align:center;color:#9eb4cf!important}
        @media(max-width:640px){
          .tr-toolbar{align-items:stretch;flex-direction:column;padding:10px;gap:8px}
          .tr-search{width:100%}
          .tr-table{min-width:650px}
          .tr-table thead th{padding:11px 9px;font-size:8px}
          .tr-table tbody td{padding:11px 9px;font-size:9px}
          .tr-pagination{padding:10px}
        }
      `}</style>

      <section className="grid grid-cols-2 gap-2.5 mb-3">
        <div className="tr-stat">
          <div className="tr-stat-label">Total sent</div>
          <div className="tr-stat-value" style={{color:"#ffb4a8"}}>${formatAmount(totalSentAmount)}</div>
          <div className="mt-1 text-[8px]" style={{color:"#8fa8c6"}}>{sentTransfers.length} transactions</div>
        </div>
        <div className="tr-stat">
          <div className="tr-stat-label">Total received</div>
          <div className="tr-stat-value" style={{color:"#ffda75"}}>${formatAmount(totalReceivedAmount)}</div>
          <div className="mt-1 text-[8px]" style={{color:"#8fa8c6"}}>{receivedTransfers.length} transactions</div>
        </div>
      </section>

      <div className="tr-tabs mb-3">
        <button type="button" onClick={() => handleViewChange("sent")} className={`tr-tab ${view==="sent"?"active":""}`}>
          <ArrowUpRight size={15}/> Sent <span className="opacity-75">({sentTransfers.length})</span>
        </button>
        <button type="button" onClick={() => handleViewChange("received")} className={`tr-tab ${view==="received"?"active":""}`}>
          <ArrowDownLeft size={15}/> Received <span className="opacity-75">({receivedTransfers.length})</span>
        </button>
      </div>

      <section className="tr-panel">
        <div className="tr-toolbar">
          <div className="relative min-w-0 flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{color:"#9eb4cf"}}/>
            <input
              type="text"
              placeholder={view==="sent"?"Search receiver ID...":"Search sender ID..."}
              value={searchTerm}
              onChange={(e)=>{setSearchTerm(e.target.value);setCurrentPage(1);}}
              className="tr-control tr-search"
            />
            {searchTerm && <button type="button" onClick={()=>{setSearchTerm("");setCurrentPage(1);}} className="absolute right-3 top-1/2 -translate-y-1/2" style={{color:"#ffda75"}} aria-label="Clear search"><X size={14}/></button>}
          </div>
          <div className="flex items-center justify-between sm:justify-end gap-2">
            <span className="text-[9px] font-bold whitespace-nowrap" style={{color:"#9eb4cf"}}>{searchedTransfers.length} records</span>
            <select value={itemsPerPage} onChange={(e)=>{setItemsPerPage(Number(e.target.value));setCurrentPage(1);}} className="tr-control px-2" aria-label="Rows per page">
              <option value={10}>10 / page</option><option value={20}>20 / page</option><option value={50}>50 / page</option><option value={100}>100 / page</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="flex items-center justify-between gap-3 px-4 py-3 text-[10px]" style={{color:"#ffb4a8",background:"#30211d",borderBottom:"1px solid #d9ad3c66"}}>
            <span>{error}</span><button type="button" onClick={fetchTransfers} className="font-extrabold underline">Retry</button>
          </div>
        )}

        <div className="tr-table-scroll">
          <table className="tr-table">
            <thead>
              <tr>
                <th style={{width:48,textAlign:"center"}}>Sr.</th>
                <th style={{width:145}}>Date &amp; time</th>
                <th style={{width:125}}>Direction</th>
                <th style={{width:155}}>{view==="sent"?"Receiver ID":"Sender ID"}</th>
                <th style={{width:145,textAlign:"right"}}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" className="tr-empty"><RefreshCw size={20} className="animate-spin mx-auto mb-2" style={{color:"#ffda75"}}/>Loading transfers...</td></tr>
              ) : error ? (
                <tr><td colSpan="5" className="tr-empty">Unable to load transfer records.</td></tr>
              ) : paginatedTransfers.length===0 ? (
                <tr><td colSpan="5" className="tr-empty"><ArrowRightLeft size={21} className="mx-auto mb-2" style={{color:"#9eb4cf"}}/>No {view} transfers found.</td></tr>
              ) : paginatedTransfers.map((txn,idx)=>{
                const isSent=view==="sent";
                const date=formatDate(txn.createdAt);
                const counterparty=isSent?txn.toUserId:txn.fromUserId;
                return (
                  <tr key={txn._id||idx}>
                    <td className="text-center" style={{color:"#8fa8c6"}}>{(currentPage-1)*itemsPerPage+idx+1}</td>
                    <td><span className="tr-date">{date.date}</span><span className="tr-time">{date.time}</span></td>
                    <td><span className="tr-type" style={{color:isSent?"#ffb4a8":"#ffda75"}}>{isSent?<ArrowUpRight size={12}/>:<ArrowDownLeft size={12}/>} {isSent?"Sent":"Received"}</span></td>
                    <td><span className="tr-party"><Users size={11}/>{counterparty||"-"}</span></td>
                    <td className="text-right"><span className="tr-amount" style={{color:isSent?"#ffb4a8":"#ffda75"}}>{isSent?"−":"+"} ${formatAmount(txn.amount)}</span><span className="block mt-1 text-[8px]" style={{color:"#8fa8c6"}}>USDT</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {!loading && !error && searchedTransfers.length>0 && (
          <footer className="tr-pagination">
            <span className="text-[9px] font-bold" style={{color:"#9eb4cf"}}>
              Showing {(currentPage-1)*itemsPerPage+1}–{Math.min(currentPage*itemsPerPage,searchedTransfers.length)} of {searchedTransfers.length}
            </span>
            <div className="flex items-center gap-2">
              <button type="button" onClick={handlePrev} disabled={currentPage===1} className="tr-page-btn" aria-label="Previous page"><ChevronLeft size={17}/></button>
              <span className="min-w-[55px] text-center text-[10px] font-extrabold" style={{color:"#ffda75"}}>{currentPage} / {totalPages}</span>
              <button type="button" onClick={handleNext} disabled={currentPage===totalPages} className="tr-page-btn" aria-label="Next page"><ChevronRight size={17}/></button>
            </div>
          </footer>
        )}
      </section>

      <p className="mt-3 px-1 text-[9px] leading-relaxed" style={{color:"#8fa8c6"}}>
        Transfer records are displayed according to the available transaction history.
      </p>
    </div>
  );
};

export default MyTransfers;
