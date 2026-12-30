 
// import React, { useEffect, useState } from "react";
// import api from "../../api/axios";
// import { getUserId } from "../../utils/authUtils";
// import {
//   Search,
//   DollarSign,
//   ChevronLeft,
//   ChevronRight,
//   UserCircle,
//   ListChecks,
//   CalendarDays,
//   Clock,
//   Users,
//   Wallet,
//   TrendingUp,
//   X,
//   RefreshCcw,
//   ArrowUpRight,
//   Package,
// } from "lucide-react";

// const DirectIncome = () => {
//   const userId = getUserId();

//   const [transactions, setTransactions] = useState([]);
//   const [filtered, setFiltered] = useState([]);
//   const [search, setSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [entriesPerPage, setEntriesPerPage] = useState(10);
//   const [loading, setLoading] = useState(true);

//   // Fetch direct income
//   useEffect(() => {
//     if (!userId) {
//       setLoading(false);
//       return;
//     }

//     setLoading(true);

//     api
//       .get(
//         `/transaction/transactions/${userId}?type=direct_income&t=${new Date().getTime()}`
//       )
//       .then((res) => {
//         const sorted = (res.data || [])
//           .filter(
//             (txn) => txn.fromUserId && txn.fromUserId !== userId
//           )
//           .sort(
//             (a, b) =>
//               new Date(b.createdAt) - new Date(a.createdAt)
//           );

//         setTransactions(sorted);
//         setFiltered(sorted);
//       })
//       .catch((err) => {
//         console.error("Failed to fetch direct income", err);
//         setTransactions([]);
//         setFiltered([]);
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   }, [userId]);

//   // Search
//   const handleSearch = (e) => {
//     const value = e.target.value.toLowerCase();

//     setSearch(value);
//     setCurrentPage(1);

//     if (!value) {
//       setFiltered(transactions);
//       return;
//     }

//     const result = transactions.filter(
//       (txn) =>
//         txn.description?.toLowerCase().includes(value) ||
//         String(txn.fromUserId).toLowerCase().includes(value)
//     );

//     setFiltered(result);
//   };

//   // Entries per page
//   const handleEntriesChange = (e) => {
//     setEntriesPerPage(Number(e.target.value));
//     setCurrentPage(1);
//   };

//   // Summary
//   const totalIncome = filtered.reduce(
//     (sum, t) => sum + (Number(t.amount) || 0),
//     0
//   );

//   const totalPages =
//     Math.ceil(filtered.length / entriesPerPage) || 1;

//   const indexOfLast = currentPage * entriesPerPage;
//   const indexOfFirst = indexOfLast - entriesPerPage;

//   const paginated = filtered.slice(indexOfFirst, indexOfLast);

//   const handlePrev = () =>
//     currentPage > 1 && setCurrentPage((p) => p - 1);

//   const handleNext = () =>
//     currentPage < totalPages &&
//     setCurrentPage((p) => p + 1);

//   // Safe date formatting
//   const getDateInfo = (value) => {
//     if (!value) {
//       return { date: "N/A", time: "--:--" };
//     }

//     const date = new Date(value);

//     if (Number.isNaN(date.getTime())) {
//       return { date: "N/A", time: "--:--" };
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

//   // Preserve original package fallback and description cleanup
//   const getPackageAmount = (txn) => {
//     return Number(txn.package) > 0
//       ? Number(txn.package)
//       : 30;
//   };

//   const getCleanDescription = (description) => {
//     return description
//       ? description.replace(/\s*\(Leader\)/gi, "")
//       : "Direct income";
//   };

//   const formatMoney = (value) => {
//     return (Number(value) || 0).toLocaleString("en-US", {
//       minimumFractionDigits: 2,
//       maximumFractionDigits: 2,
//     });
//   };

//   // Pagination component
//   const Pagination = () => (
//     <div className="flex items-center justify-between gap-2">
//       <button
//         type="button"
//         onClick={handlePrev}
//         disabled={currentPage === 1}
//         className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-100 bg-white text-emerald-800 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-35"
//       >
//         <ChevronLeft size={17} />
//       </button>

//       <span className="rounded-xl border border-emerald-100 bg-white px-4 py-2 text-xs font-black text-[#174b31]">
//         {currentPage} / {totalPages}
//       </span>

//       <button
//         type="button"
//         onClick={handleNext}
//         disabled={currentPage === totalPages}
//         className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-100 bg-white text-emerald-800 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-35"
//       >
//         <ChevronRight size={17} />
//       </button>
//     </div>
//   );

//   return (
//     <div className="relative z-10 mx-auto w-full max-w-7xl pb-8">

//       <style>{`
//         .di-scroll::-webkit-scrollbar {
//           width: 6px;
//           height: 6px;
//         }

//         .di-scroll::-webkit-scrollbar-track {
//           background: #f1f7ef;
//           border-radius: 20px;
//         }

//         .di-scroll::-webkit-scrollbar-thumb {
//           background: #a8c8aa;
//           border-radius: 20px;
//         }

//         .di-search:focus {
//           outline: none;
//           border-color: #16834c;
//           box-shadow: 0 0 0 3px rgba(22, 131, 76, .09);
//         }

//         .di-row {
//           transition: background .2s ease;
//         }

//         .di-row:hover {
//           background: #f5faf3;
//         }

//         .di-card {
//           box-shadow: 0 4px 18px rgba(22, 101, 52, .045);
//         }
//       `}</style>

//       {/* HEADER */}
//       <div className="relative mb-5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#123d29] via-[#17633d] to-[#21804d] p-4 text-white shadow-lg shadow-emerald-900/10 sm:p-5">
//         <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/5 blur-2xl" />
//         <div className="pointer-events-none absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-[#d5ae55]/10 blur-2xl" />

//         <div className="relative flex items-center justify-between gap-3">
//           <div className="flex min-w-0 items-center gap-3">
//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#f3d486]">
//               <DollarSign size={24} />
//             </div>

//             <div className="min-w-0">
//               <div className="flex flex-wrap items-center gap-2">
//                 <h1 className="text-xl font-black tracking-tight sm:text-2xl">
//                   Direct Income
//                 </h1>

//                 <span className="rounded-full border border-[#e8c66f]/40 bg-[#d6a83e]/15 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#f5d98d]">
//                   Earnings
//                 </span>
//               </div>

//               <p className="mt-1 text-[11px] font-medium text-emerald-100 sm:text-xs">
//                 Track your earnings from direct referrals
//               </p>
//             </div>
//           </div>

//           <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#f3d486] sm:flex">
//             <TrendingUp size={24} />
//           </div>
//         </div>

//         <div className="relative mt-4 flex flex-wrap items-center gap-2 border-t border-white/15 pt-3">
//           <div className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5">
//             <Users size={13} className="text-[#f3d486]" />
//             <span className="text-[10px] font-bold text-white">
//               Referral Earnings
//             </span>
//           </div>

//           <div className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5">
//             <ListChecks size={13} className="text-[#f3d486]" />
//             <span className="text-[10px] font-bold text-white">
//               Income Records
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* SUMMARY */}
//       <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3">

//         <div className="di-card relative overflow-hidden rounded-2xl border border-emerald-100 bg-white p-3.5 sm:p-4">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
//             <Wallet size={19} />
//           </div>

//           <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
//             Total Income
//           </p>

//           <h3 className="mt-1 break-all text-xl font-black text-[#174b31] sm:text-2xl">
//             ${formatMoney(totalIncome)}
//           </h3>

//           <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-emerald-800 to-emerald-400" />
//         </div>

//         <div className="di-card relative overflow-hidden rounded-2xl border border-emerald-100 bg-white p-3.5 sm:p-4">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
//             <Users size={19} />
//           </div>

//           <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
//             Total Transactions
//           </p>

//           <h3 className="mt-1 text-2xl font-black text-[#174b31]">
//             {filtered.length.toLocaleString("en-IN")}
//           </h3>

//           <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-[#b68a2e] to-[#e8cf82]" />
//         </div>

//         <div className="col-span-2 di-card relative overflow-hidden rounded-2xl border border-emerald-100 bg-white p-3.5 sm:col-span-1 sm:p-4">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
//             <TrendingUp size={19} />
//           </div>

//           <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
//             Current Page
//           </p>

//           <h3 className="mt-1 text-2xl font-black text-[#174b31]">
//             {loading ? "—" : `${currentPage} / ${totalPages}`}
//           </h3>

//           <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-blue-700 to-blue-300" />
//         </div>
//       </div>

//       {/* SEARCH AND FILTERS */}
//       <div className="mb-4 rounded-2xl border border-emerald-100 bg-white p-3 shadow-sm sm:p-4">
//         <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

//           <div className="relative w-full sm:max-w-md">
//             <Search
//               size={17}
//               className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-700"
//             />

//             <input
//               type="text"
//               placeholder="Search by User ID or details..."
//               value={search}
//               onChange={handleSearch}
//               className="di-search w-full rounded-xl border border-emerald-100 bg-[#f8fbf7] py-3 pl-10 pr-10 text-xs font-semibold text-slate-700 placeholder:text-slate-400 sm:text-sm"
//             />

//             {search && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   setSearch("");
//                   setFiltered(transactions);
//                   setCurrentPage(1);
//                 }}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//               >
//                 <X size={16} />
//               </button>
//             )}
//           </div>

//           <div className="flex items-center justify-between gap-3 sm:justify-end">
//             <label
//               htmlFor="direct-income-entries"
//               className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-500"
//             >
//               <ListChecks size={14} />
//               Show
//             </label>

//             <select
//               id="direct-income-entries"
//               value={entriesPerPage}
//               onChange={handleEntriesChange}
//               className="rounded-lg border border-emerald-100 bg-[#f8fbf7] px-3 py-2 text-xs font-bold text-[#174b31] outline-none focus:border-emerald-600"
//             >
//               <option value={10}>10</option>
//               <option value={20}>20</option>
//               <option value={50}>50</option>
//             </select>

//             <span className="text-[10px] font-bold text-slate-400">
//               Entries
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* DESKTOP TABLE */}
//       <div className="hidden overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm md:block">

//         <div className="flex items-center justify-between border-b border-emerald-100 bg-[#f8fbf7] px-4 py-3">
//           <div className="flex items-center gap-2">
//             <DollarSign size={17} className="text-emerald-700" />

//             <h3 className="text-xs font-black uppercase tracking-wider text-[#174b31]">
//               Direct Income Transactions
//             </h3>
//           </div>

//           <span className="text-[10px] font-bold text-slate-400">
//             {filtered.length} Records
//           </span>
//         </div>

//         <div className="di-scroll w-full overflow-x-auto">
//           <table className="w-full min-w-[950px] border-collapse text-left text-xs">
//             <thead>
//               <tr className="border-b border-emerald-100 bg-[#f1f7ef] text-[10px] uppercase tracking-wider text-[#42634b]">
//                 <th className="px-4 py-4 text-center font-black">
//                   Sr.
//                 </th>

//                 <th className="px-4 py-4 font-black">
//                   Date & Time
//                 </th>

//                 <th className="px-4 py-4 font-black">
//                   From User
//                 </th>

//                 <th className="px-4 py-4 text-center font-black">
//                   Package
//                 </th>

//                 <th className="px-4 py-4 text-center font-black">
//                   Income
//                 </th>

//                 <th className="px-4 py-4 font-black">
//                   Description
//                 </th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-emerald-50">
//               {loading ? (
//                 <tr>
//                   <td colSpan="6" className="py-16 text-center">
//                     <RefreshCcw
//                       size={27}
//                       className="mx-auto mb-3 animate-spin text-emerald-600"
//                     />

//                     <p className="text-xs font-bold text-slate-500">
//                       Loading income records...
//                     </p>
//                   </td>
//                 </tr>
//               ) : paginated.length === 0 ? (
//                 <tr>
//                   <td colSpan="6" className="py-16 text-center">
//                     <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
//                       <DollarSign size={24} />
//                     </div>

//                     <p className="text-sm font-black text-[#174b31]">
//                       No Direct Income Records Found
//                     </p>

//                     <p className="mt-1 text-xs text-slate-400">
//                       Your referral earnings will appear here
//                     </p>
//                   </td>
//                 </tr>
//               ) : (
//                 paginated.map((txn, idx) => {
//                   const dateInfo = getDateInfo(txn.createdAt);
//                   const packageAmount = getPackageAmount(txn);
//                   const cleanDescription = getCleanDescription(
//                     txn.description
//                   );

//                   return (
//                     <tr
//                       key={txn._id || idx}
//                       className="di-row"
//                     >
//                       <td className="px-4 py-4 text-center font-bold text-slate-400">
//                         {indexOfFirst + idx + 1}
//                       </td>

//                       <td className="whitespace-nowrap px-4 py-4">
//                         <div className="flex items-start gap-2">
//                           <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
//                             <CalendarDays size={15} />
//                           </div>

//                           <div>
//                             <p className="text-xs font-black text-slate-700">
//                               {dateInfo.date}
//                             </p>

//                             <p className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-slate-400">
//                               <Clock size={10} />
//                               {dateInfo.time}
//                             </p>
//                           </div>
//                         </div>
//                       </td>

//                       <td className="px-4 py-4">
//                         <div className="flex items-center gap-2">
//                           <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
//                             <UserCircle size={17} />
//                           </div>

//                           <span className="font-black text-slate-800">
//                             {txn.fromUserId || "N/A"}
//                           </span>
//                         </div>
//                       </td>

//                       <td className="px-4 py-4 text-center">
//                         <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-2 text-[10px] font-black text-amber-800">
//                           <Package size={12} />
//                           ${packageAmount.toFixed(2)}
//                         </span>
//                       </td>

//                       <td className="px-4 py-4 text-center">
//                         <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-2 text-sm font-black text-emerald-800">
//                           <ArrowUpRight size={14} />
//                           ${formatMoney(txn.amount)}
//                         </span>
//                       </td>

//                       <td className="max-w-[260px] px-4 py-4">
//                         <p
//                           className="break-words text-[11px] font-semibold capitalize text-slate-600"
//                           title={cleanDescription}
//                         >
//                           {cleanDescription}
//                         </p>
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* DESKTOP PAGINATION */}
//         {!loading && filtered.length > 0 && (
//           <div className="flex flex-col gap-3 border-t border-emerald-100 bg-[#f8fbf7] p-4 sm:flex-row sm:items-center sm:justify-between">
//             <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
//               Showing {indexOfFirst + 1} to{" "}
//               {Math.min(indexOfLast, filtered.length)} of{" "}
//               {filtered.length} entries
//             </span>

//             <Pagination />
//           </div>
//         )}
//       </div>

//       {/* MOBILE CARDS */}
//       <div className="space-y-3 md:hidden">

//         <div className="flex items-center justify-between px-1">
//           <h3 className="text-xs font-black uppercase tracking-wider text-[#174b31]">
//             Income Records
//           </h3>

//           <span className="text-[10px] font-bold text-slate-400">
//             {filtered.length} Records
//           </span>
//         </div>

//         {loading ? (
//           <div className="rounded-2xl border border-emerald-100 bg-white py-12 text-center">
//             <RefreshCcw
//               size={27}
//               className="mx-auto mb-3 animate-spin text-emerald-600"
//             />

//             <p className="text-xs font-bold text-slate-500">
//               Loading income records...
//             </p>
//           </div>
//         ) : paginated.length === 0 ? (
//           <div className="rounded-2xl border border-emerald-100 bg-white px-4 py-12 text-center">
//             <DollarSign
//               size={30}
//               className="mx-auto mb-3 text-emerald-300"
//             />

//             <p className="text-sm font-black text-[#174b31]">
//               No Direct Income Records Found
//             </p>

//             <p className="mt-1 text-xs text-slate-400">
//               Your referral earnings will appear here
//             </p>
//           </div>
//         ) : (
//           paginated.map((txn, idx) => {
//             const dateInfo = getDateInfo(txn.createdAt);
//             const packageAmount = getPackageAmount(txn);
//             const cleanDescription = getCleanDescription(
//               txn.description
//             );

//             return (
//               <div
//                 key={txn._id || idx}
//                 className="di-card overflow-hidden rounded-2xl border border-emerald-100 bg-white"
//               >
//                 {/* Mobile Card Header */}
//                 <div className="flex items-center justify-between gap-2 border-b border-emerald-50 bg-[#f8fbf7] p-3.5">
//                   <div className="flex min-w-0 items-center gap-2.5">
//                     <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white">
//                       <UserCircle size={18} />
//                     </div>

//                     <div className="min-w-0">
//                       <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
//                         From User
//                       </p>

//                       <p className="mt-0.5 truncate text-xs font-black text-[#174b31]">
//                         {txn.fromUserId || "N/A"}
//                       </p>
//                     </div>
//                   </div>

//                   <span className="shrink-0 text-[10px] font-bold text-slate-400">
//                     #{indexOfFirst + idx + 1}
//                   </span>
//                 </div>

//                 {/* Mobile Card Body */}
//                 <div className="p-3.5">

//                   <div className="flex items-center justify-between gap-2">
//                     <div>
//                       <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
//                         Income Earned
//                       </p>

//                       <p className="mt-0.5 text-xl font-black text-emerald-800">
//                         + ${formatMoney(txn.amount)}
//                       </p>
//                     </div>

//                     <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-right">
//                       <p className="text-[9px] font-bold uppercase tracking-wider text-amber-700">
//                         Package
//                       </p>

//                       <p className="mt-0.5 text-sm font-black text-amber-800">
//                         ${packageAmount.toFixed(2)}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="mt-3 grid grid-cols-2 gap-2">
//                     <div className="rounded-xl bg-[#f8fbf7] p-2.5">
//                       <div className="flex items-center gap-1.5 text-slate-400">
//                         <CalendarDays size={12} />
//                         <span className="text-[9px] font-bold uppercase">
//                           Date
//                         </span>
//                       </div>

//                       <p className="mt-1 text-[11px] font-black text-slate-700">
//                         {dateInfo.date}
//                       </p>
//                     </div>

//                     <div className="rounded-xl bg-[#f8fbf7] p-2.5">
//                       <div className="flex items-center gap-1.5 text-slate-400">
//                         <Clock size={12} />
//                         <span className="text-[9px] font-bold uppercase">
//                           Time
//                         </span>
//                       </div>

//                       <p className="mt-1 text-[11px] font-black text-slate-700">
//                         {dateInfo.time}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="mt-3 rounded-xl border border-emerald-100 bg-emerald-50/50 p-3">
//                     <p className="mb-1 text-[9px] font-black uppercase tracking-wider text-emerald-800">
//                       Description
//                     </p>

//                     <p className="break-words text-[11px] font-semibold capitalize text-slate-600">
//                       {cleanDescription}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             );
//           })
//         )}

//         {/* MOBILE PAGINATION */}
//         {!loading && filtered.length > 0 && (
//           <div className="rounded-2xl border border-emerald-100 bg-[#f8fbf7] p-3">
//             <p className="mb-3 text-center text-[10px] font-bold text-slate-500">
//               Showing {indexOfFirst + 1} to{" "}
//               {Math.min(indexOfLast, filtered.length)} of{" "}
//               {filtered.length} entries
//             </p>

//             <div className="flex justify-center">
//               <Pagination />
//             </div>
//           </div>
//         )}
//       </div>

//       {/* TOTAL FOOTER */}
//       {!loading && filtered.length > 0 && (
//         <div className="mt-4 flex flex-col gap-2 rounded-2xl border border-[#e6d7a9] bg-gradient-to-r from-[#fffdf5] to-[#fff9e9] p-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-4">
//           <div className="flex items-center gap-2">
//             <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f4e7bf] text-[#987126]">
//               <Wallet size={17} />
//             </div>

//             <div>
//               <p className="text-[9px] font-bold uppercase tracking-wider text-[#987126]">
//                 Filtered Income Total
//               </p>

//               <p className="text-[10px] font-semibold text-slate-500">
//                 Based on current search results
//               </p>
//             </div>
//           </div>

//           <p className="text-xl font-black text-[#174b31]">
//             ${formatMoney(totalIncome)}
//           </p>
//         </div>
//       )}

//     </div>
//   );
// };

// export default DirectIncome;


import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { getUserId } from "../../utils/authUtils";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  UserCircle,
  ListChecks,
  CalendarDays,
  Clock,
  Users,
  Wallet,
  DollarSign,
  TrendingUp,
  X,
  RefreshCcw,
  ArrowUpRight,
  Package,
} from "lucide-react";

const DirectIncome = () => {
  const userId = getUserId();
  const [transactions, setTransactions] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    api
      .get(`/transaction/transactions/${userId}?type=direct_income&t=${new Date().getTime()}`)
      .then((res) => {
        const sorted = (res.data || [])
          .filter((txn) => txn.fromUserId && txn.fromUserId !== userId)
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setTransactions(sorted);
        setFiltered(sorted);
      })
      .catch((err) => {
        console.error("Failed to fetch direct income", err);
        setTransactions([]);
        setFiltered([]);
      })
      .finally(() => setLoading(false));
  }, [userId]);

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);
    setCurrentPage(1);
    if (!value) {
      setFiltered(transactions);
      return;
    }
    setFiltered(
      transactions.filter(
        (txn) =>
          txn.description?.toLowerCase().includes(value) ||
          String(txn.fromUserId).toLowerCase().includes(value)
      )
    );
  };

  const handleEntriesChange = (e) => {
    setEntriesPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  const totalIncome = filtered.reduce((sum, txn) => sum + (Number(txn.amount) || 0), 0);
  const totalPages = Math.ceil(filtered.length / entriesPerPage) || 1;
  const indexOfLast = currentPage * entriesPerPage;
  const indexOfFirst = indexOfLast - entriesPerPage;
  const paginated = filtered.slice(indexOfFirst, indexOfLast);
  const handlePrev = () => currentPage > 1 && setCurrentPage((page) => page - 1);
  const handleNext = () => currentPage < totalPages && setCurrentPage((page) => page + 1);

  const getDateInfo = (value) => {
    if (!value) return { date: "N/A", time: "--:--" };
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return { date: "N/A", time: "--:--" };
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

  const getPackageAmount = (txn) =>
    Number(txn.package) > 0 ? Number(txn.package) : 30;

  const getCleanDescription = (description) =>
    description ? description.replace(/\s*\(Leader\)/gi, "") : "Direct income";

  const formatMoney = (value) =>
    (Number(value) || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const Pagination = () => (
    <div className="flex items-center justify-between gap-2">
      <button
        type="button"
        onClick={handlePrev}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#514237] bg-[#30251f] text-[#d6c2ad] transition hover:border-[#a98b6c] hover:text-[#f1dfc9] disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronLeft size={17} />
      </button>
      <span className="rounded-xl border border-[#514237] bg-[#30251f] px-4 py-2 text-xs font-black tabular-nums text-[#e0c9ad]">
        {currentPage} / {totalPages}
      </span>
      <button
        type="button"
        onClick={handleNext}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#514237] bg-[#30251f] text-[#d6c2ad] transition hover:border-[#a98b6c] hover:text-[#f1dfc9] disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronRight size={17} />
      </button>
    </div>
  );

  return (
    <div className="relative z-10 mx-auto w-full max-w-7xl pb-8 text-[#e8ddd1]">
      <style>{`
        .di-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
        .di-scroll::-webkit-scrollbar-track { background: #211b17; border-radius: 20px; }
        .di-scroll::-webkit-scrollbar-thumb { background: #705b49; border-radius: 20px; }
        .di-search:focus { outline: none; border-color: #b69a7e; box-shadow: 0 0 0 3px rgba(194,169,143,.12); }
        .di-row { transition: background .18s ease; }
        .di-row:hover { background: #302720; }
        .di-card { box-shadow: 0 8px 24px rgba(0,0,0,.14); }
      `}</style>

      {/* Summary */}
      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="di-card relative overflow-hidden rounded-2xl border border-[#49392e] bg-[#241e19] p-3.5 sm:p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#5b4938] bg-[#33271f] text-[#d0b18e]"><Wallet size={18} /></div>
          <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-[#9f8c7b]">Total Income</p>
          <h3 className="mt-1 break-all text-xl font-black text-[#e2c5a2] sm:text-2xl">${formatMoney(totalIncome)}</h3>
          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-[#b69a7e]" />
        </div>
        <div className="di-card relative overflow-hidden rounded-2xl border border-[#49392e] bg-[#241e19] p-3.5 sm:p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#5b4938] bg-[#33271f] text-[#d0b18e]"><Users size={18} /></div>
          <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-[#9f8c7b]">Total Transactions</p>
          <h3 className="mt-1 text-2xl font-black text-[#e8ddd1]">{filtered.length.toLocaleString("en-IN")}</h3>
          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-[#80664e]" />
        </div>
        <div className="di-card col-span-2 relative overflow-hidden rounded-2xl border border-[#49392e] bg-[#241e19] p-3.5 sm:col-span-1 sm:p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#5b4938] bg-[#33271f] text-[#d0b18e]"><TrendingUp size={18} /></div>
          <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-[#9f8c7b]">Current Page</p>
          <h3 className="mt-1 text-2xl font-black text-[#e8ddd1]">{loading ? "—" : `${currentPage} / ${totalPages}`}</h3>
          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-[#80664e]" />
        </div>
      </div>

      {/* Search and page size */}
      <div className="mb-4 rounded-2xl border border-[#49392e] bg-[#241e19] p-3 shadow-sm sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#b69a7e]" />
            <input
              type="text"
              placeholder="Search by User ID or details..."
              value={search}
              onChange={handleSearch}
              className="di-search w-full rounded-xl border border-[#514237] bg-[#191614] py-3 pl-10 pr-10 text-xs font-semibold text-[#eee2d5] placeholder:text-[#857365] sm:text-sm"
            />
            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => { setSearch(""); setFiltered(transactions); setCurrentPage(1); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9f8c7b] hover:text-[#e2c5a2]"
              ><X size={16} /></button>
            )}
          </div>
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <label htmlFor="direct-income-entries" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#9f8c7b]"><ListChecks size={14} />Show</label>
            <select
              id="direct-income-entries"
              value={entriesPerPage}
              onChange={handleEntriesChange}
              className="rounded-lg border border-[#514237] bg-[#191614] px-3 py-2 text-xs font-bold text-[#e0c9ad] outline-none focus:border-[#b69a7e]"
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
            <span className="text-[10px] font-bold text-[#857365]">Entries</span>
          </div>
        </div>
      </div>

      {/* One row-table layout for desktop and mobile */}
      <div className="overflow-hidden rounded-2xl border border-[#49392e] bg-[#241e19] shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-[#49392e] bg-[#2b211b] px-3 py-3 sm:px-4">
          <div className="flex items-center gap-2"><DollarSign size={17} className="text-[#c2a98f]" /><h3 className="text-[11px] font-black uppercase tracking-wider text-[#e0c9ad]">Direct Income Transactions</h3></div>
          <span className="shrink-0 text-[10px] font-bold text-[#9f8c7b]">{filtered.length} Records</span>
        </div>
        <div className="di-scroll w-full overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#49392e] bg-[#30251f] text-[10px] uppercase tracking-wider text-[#b9a38e]">
                <th className="px-4 py-4 text-center font-black">Sr.</th>
                <th className="px-4 py-4 font-black">Date &amp; Time</th>
                <th className="px-4 py-4 font-black">From User</th>
                <th className="px-4 py-4 text-center font-black">Package</th>
                <th className="px-4 py-4 text-center font-black">Income</th>
                <th className="px-4 py-4 font-black">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3b2e25]">
              {loading ? (
                <tr><td colSpan="6" className="py-16 text-center"><RefreshCcw size={26} className="mx-auto mb-3 animate-spin text-[#b69a7e]" /><p className="text-xs font-bold text-[#a99583]">Loading income records...</p></td></tr>
              ) : paginated.length === 0 ? (
                <tr><td colSpan="6" className="py-16 text-center"><DollarSign size={28} className="mx-auto mb-3 text-[#80664e]" /><p className="text-sm font-black text-[#e0c9ad]">No Direct Income Records Found</p><p className="mt-1 text-xs text-[#8e7b6a]">Your referral earnings will appear here</p></td></tr>
              ) : (
                paginated.map((txn, idx) => {
                  const dateInfo = getDateInfo(txn.createdAt);
                  const packageAmount = getPackageAmount(txn);
                  const cleanDescription = getCleanDescription(txn.description);
                  return (
                    <tr key={txn._id || idx} className="di-row">
                      <td className="px-4 py-4 text-center font-bold text-[#8e7b6a]">{indexOfFirst + idx + 1}</td>
                      <td className="whitespace-nowrap px-4 py-4"><div className="flex items-start gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#514237] bg-[#33271f] text-[#c2a98f]"><CalendarDays size={15} /></div><div><p className="text-xs font-black text-[#e8ddd1]">{dateInfo.date}</p><p className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-[#9f8c7b]"><Clock size={10} />{dateInfo.time}</p></div></div></td>
                      <td className="px-4 py-4"><div className="flex items-center gap-2"><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#514237] bg-[#33271f] text-[#c2a98f]"><UserCircle size={17} /></div><span className="font-black text-[#e8ddd1]">{txn.fromUserId || "N/A"}</span></div></td>
                      <td className="px-4 py-4 text-center"><span className="inline-flex items-center gap-1.5 rounded-lg border border-[#6a5239] bg-[#392b20] px-2.5 py-2 text-[10px] font-black text-[#dfbd8e]"><Package size={12} />${packageAmount.toFixed(2)}</span></td>
                      <td className="px-4 py-4 text-center"><span className="inline-flex items-center gap-1 rounded-lg border border-[#66513b] bg-[#33291f] px-3 py-2 text-sm font-black text-[#d9bd99]"><ArrowUpRight size={14} />${formatMoney(txn.amount)}</span></td>
                      <td className="max-w-[260px] px-4 py-4"><p className="break-words text-[11px] font-semibold capitalize text-[#b9a99a]" title={cleanDescription}>{cleanDescription}</p></td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        {!loading && filtered.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-[#49392e] bg-[#2b211b] p-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#9f8c7b]">Showing {indexOfFirst + 1} to {Math.min(indexOfLast, filtered.length)} of {filtered.length} entries</span>
            <Pagination />
          </div>
        )}
      </div>

      {/* Filtered total */}
      {!loading && filtered.length > 0 && (
        <div className="mt-4 flex flex-col gap-2 rounded-2xl border border-[#66513b] bg-[#2b211b] p-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-4">
          <div className="flex items-center gap-2"><div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#66513b] bg-[#392b20] text-[#d0b18e]"><Wallet size={17} /></div><div><p className="text-[9px] font-bold uppercase tracking-wider text-[#d0b18e]">Filtered Income Total</p><p className="text-[10px] font-semibold text-[#9f8c7b]">Based on current search results</p></div></div>
          <p className="text-xl font-black text-[#e2c5a2]">${formatMoney(totalIncome)}</p>
        </div>
      )}
    </div>
  );
};

export default DirectIncome;
