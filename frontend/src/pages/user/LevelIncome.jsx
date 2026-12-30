 


// import React, { useEffect, useMemo, useState } from "react";
// import api from "../../api/axios";
// import { getUserId } from "../../utils/authUtils";
// import {
//   Search,
//   Users,
//   ChevronLeft,
//   ChevronRight,
//   UserCircle,
//   Wallet,
//   Package,
//   TrendingUp,
//   CalendarDays,
//   RefreshCw,
//   ArrowUpRight,
//   FileText,
// } from "lucide-react";

// const LevelIncome = () => {
//   const userId = getUserId();

//   const [transactions, setTransactions] = useState([]);
//   const [search, setSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [entriesPerPage, setEntriesPerPage] = useState(10);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!userId) {
//       setLoading(false);
//       return;
//     }

//     setLoading(true);

//     api
//       .get(
//         `/transaction/transactions/${userId}?type=level_income&t=${new Date().getTime()}`
//       )
//       .then((res) => {
//         const sorted = (res.data || [])
//           .filter((txn) => txn.fromUserId && txn.fromUserId !== userId)
//           .sort(
//             (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
//           );

//         setTransactions(sorted);
//       })
//       .catch((err) => {
//         console.error("Failed to fetch level income", err);
//         setTransactions([]);
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   }, [userId]);

//   const filtered = useMemo(() => {
//     const value = search.trim().toLowerCase();

//     if (!value) return transactions;

//     return transactions.filter(
//       (txn) =>
//         txn.description?.toLowerCase().includes(value) ||
//         String(txn.fromUserId || "").toLowerCase().includes(value)
//     );
//   }, [transactions, search]);

//   const totalIncome = filtered.reduce(
//     (sum, txn) => sum + (Number(txn.amount) || 0),
//     0
//   );

//   const totalPages = Math.max(
//     1,
//     Math.ceil(filtered.length / entriesPerPage)
//   );

//   const indexOfLast = currentPage * entriesPerPage;
//   const indexOfFirst = indexOfLast - entriesPerPage;
//   const paginated = filtered.slice(indexOfFirst, indexOfLast);

//   const formatAmount = (amount) =>
//     (Number(amount) || 0).toLocaleString("en-US", {
//       minimumFractionDigits: 2,
//       maximumFractionDigits: 2,
//     });

//   const formatDate = (dateValue) => {
//     const date = new Date(dateValue);

//     if (Number.isNaN(date.getTime())) {
//       return { date: "N/A", time: "--" };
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

//   const getPackageAmount = (txn) =>
//     Number(txn.package) > 0 ? Number(txn.package) : 30;

//   const getDescription = (description) =>
//     description
//       ? description.replace(/\s*\(Leader\)/gi, "").trim()
//       : "Level income";

//   const handleSearch = (e) => {
//     setSearch(e.target.value);
//     setCurrentPage(1);
//   };

//   const handleEntriesChange = (e) => {
//     setEntriesPerPage(Number(e.target.value));
//     setCurrentPage(1);
//   };

//   const handlePrev = () => {
//     setCurrentPage((page) => Math.max(1, page - 1));
//   };

//   const handleNext = () => {
//     setCurrentPage((page) => Math.min(totalPages, page + 1));
//   };

//   const firstEntry = filtered.length ? indexOfFirst + 1 : 0;
//   const lastEntry = Math.min(indexOfLast, filtered.length);

//   return (
//     <div className="level-income-page w-full max-w-7xl mx-auto pb-8">
//       <style>{`
//         .level-income-page {
//           color: #173b2b;
//         }

//         .level-income-page * {
//           box-sizing: border-box;
//         }

//         .level-income-page .green-scroll::-webkit-scrollbar {
//           height: 6px;
//           width: 6px;
//         }

//         .level-income-page .green-scroll::-webkit-scrollbar-track {
//           background: #edf4ef;
//         }

//         .level-income-page .green-scroll::-webkit-scrollbar-thumb {
//           background: #9bbba5;
//           border-radius: 20px;
//         }

//         .level-income-page .green-scroll::-webkit-scrollbar-thumb:hover {
//           background: #267348;
//         }

//         .level-income-page .income-card {
//           background: linear-gradient(145deg, #ffffff 0%, #f6faf7 100%);
//           border: 1px solid #e0ebe3;
//           box-shadow: 0 4px 16px rgba(22, 65, 42, 0.045);
//         }

//         .level-income-page .table-row:hover {
//           background: #f5faf6;
//         }

//         .level-income-page .page-btn {
//           transition: all 0.2s ease;
//         }

//         .level-income-page .page-btn:disabled {
//           opacity: 0.4;
//           cursor: not-allowed;
//         }

//         .level-income-page .mobile-transaction {
//           border: 1px solid #e2ece5;
//           background: #fff;
//           box-shadow: 0 3px 12px rgba(20, 65, 39, 0.04);
//         }

//         @media (max-width: 640px) {
//           .level-income-page .mobile-transaction {
//             border-radius: 14px;
//           }
//         }
//       `}</style>

//       {/* Header */}
//       <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#103d29] via-[#17633c] to-[#23804c] p-5 sm:p-6 mb-5 shadow-lg">
//         <div className="absolute -right-10 -top-16 w-56 h-56 rounded-full border-[28px] border-white/5 pointer-events-none" />
//         <div className="absolute right-28 -bottom-20 w-40 h-40 rounded-full bg-[#d9b65b]/10 blur-2xl pointer-events-none" />

//         <div className="relative z-10 flex items-center justify-between gap-4">
//           <div>
//             <div className="flex items-center gap-2 mb-2">
//               <span className="h-1 w-8 rounded-full bg-[#e6c66f]" />
//               <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[2px] text-green-100">
//                 Helping Pools
//               </span>
//             </div>

//             <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white flex items-center gap-2">
//               <Users size={25} className="text-[#e8c96f]" />
//               Level Income
//             </h2>

//             <p className="text-green-100/80 text-xs sm:text-sm mt-2">
//               Track your earnings from your team levels.
//             </p>
//           </div>

//           <div className="hidden sm:flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 border border-white/15">
//             <TrendingUp size={27} className="text-[#f0d27c]" />
//           </div>
//         </div>
//       </div>

//       {/* Summary Cards */}
//       <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
//         <div className="income-card rounded-xl p-4">
//           <div className="flex items-center justify-between gap-2">
//             <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500">
//               Total Level Income
//             </p>
//             <div className="h-8 w-8 rounded-lg bg-green-100 flex items-center justify-center">
//               <Wallet size={16} className="text-green-700" />
//             </div>
//           </div>

//           <p className="mt-3 text-xl sm:text-2xl font-black text-[#17613b] break-all">
//             ${formatAmount(totalIncome)}
//           </p>

//           <p className="text-[10px] text-slate-400 mt-1">
//             Based on filtered records
//           </p>
//         </div>

//         <div className="income-card rounded-xl p-4">
//           <div className="flex items-center justify-between gap-2">
//             <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500">
//               Total Transactions
//             </p>
//             <div className="h-8 w-8 rounded-lg bg-amber-50 flex items-center justify-center">
//               <FileText size={16} className="text-amber-600" />
//             </div>
//           </div>

//           <p className="mt-3 text-xl sm:text-2xl font-black text-slate-800">
//             {filtered.length}
//           </p>

//           <p className="text-[10px] text-slate-400 mt-1">
//             Matching records
//           </p>
//         </div>

//         <div className="income-card rounded-xl p-4 col-span-2 sm:col-span-1">
//           <div className="flex items-center justify-between gap-2">
//             <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500">
//               Team Contributors
//             </p>
//             <div className="h-8 w-8 rounded-lg bg-blue-50 flex items-center justify-center">
//               <Users size={16} className="text-blue-600" />
//             </div>
//           </div>

//           <p className="mt-3 text-xl sm:text-2xl font-black text-slate-800">
//             {new Set(filtered.map((txn) => txn.fromUserId)).size}
//           </p>

//           <p className="text-[10px] text-slate-400 mt-1">
//             Unique contributing users
//           </p>
//         </div>
//       </div>

//       {/* Search and Entries */}
//       <div className="bg-white border border-[#e0ebe3] rounded-xl p-3 sm:p-4 mb-4 shadow-sm">
//         <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
//           <div className="relative flex-1 max-w-md">
//             <Search
//               size={17}
//               className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//             />

//             <input
//               type="text"
//               value={search}
//               onChange={handleSearch}
//               placeholder="Search by User ID or details..."
//               className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-[#fbfdfb] text-sm text-slate-800 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition placeholder:text-slate-400"
//             />
//           </div>

//           <div className="flex items-center justify-between sm:justify-end gap-2">
//             <label className="text-xs font-semibold text-slate-500 whitespace-nowrap">
//               Show entries
//             </label>

//             <select
//               value={entriesPerPage}
//               onChange={handleEntriesChange}
//               className="bg-[#fbfdfb] border border-slate-200 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 outline-none focus:border-green-600"
//             >
//               <option value={10}>10</option>
//               <option value={20}>20</option>
//               <option value={50}>50</option>
//             </select>
//           </div>
//         </div>
//       </div>

//       {/* Transactions */}
//       <div className="bg-white rounded-xl border border-[#e0ebe3] shadow-sm overflow-hidden">
//         <div className="px-4 sm:px-5 py-4 border-b border-[#e7eee9] flex items-center justify-between gap-3">
//           <div>
//             <h3 className="font-extrabold text-sm sm:text-base text-[#173f2b]">
//               Level Income History
//             </h3>
//             <p className="text-[10px] sm:text-xs text-slate-400 mt-1">
//               Your latest level income transactions
//             </p>
//           </div>

//           <span className="text-[10px] sm:text-xs font-bold text-green-800 bg-green-50 border border-green-100 rounded-full px-3 py-1.5 whitespace-nowrap">
//             {filtered.length} Records
//           </span>
//         </div>

//         {/* Desktop Table */}
//         <div className="hidden md:block overflow-x-auto green-scroll">
//           <table className="w-full text-sm text-left">
//             <thead className="bg-[#f3f8f4] text-[#52735e] text-[10px] uppercase tracking-wider">
//               <tr>
//                 <th className="px-4 py-4 text-center font-extrabold">Sr.</th>
//                 <th className="px-4 py-4 font-extrabold">Date & Time</th>
//                 <th className="px-4 py-4 font-extrabold">From User</th>
//                 <th className="px-4 py-4 text-center font-extrabold">Package</th>
//                 <th className="px-4 py-4 text-center font-extrabold">Income</th>
//                 <th className="px-4 py-4 font-extrabold">Description</th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-slate-100">
//               {loading ? (
//                 <tr>
//                   <td colSpan="6" className="py-14 text-center">
//                     <div className="flex flex-col items-center gap-3">
//                       <RefreshCw
//                         size={25}
//                         className="animate-spin text-green-600"
//                       />
//                       <span className="text-xs font-semibold text-slate-400">
//                         Loading level income records...
//                       </span>
//                     </div>
//                   </td>
//                 </tr>
//               ) : paginated.length === 0 ? (
//                 <tr>
//                   <td colSpan="6" className="py-14 text-center">
//                     <div className="flex flex-col items-center gap-2">
//                       <div className="h-12 w-12 rounded-full bg-green-50 flex items-center justify-center">
//                         <FileText size={22} className="text-green-600" />
//                       </div>
//                       <p className="text-sm font-bold text-slate-600">
//                         No Level Income Records Found
//                       </p>
//                       <p className="text-xs text-slate-400">
//                         Try another search term.
//                       </p>
//                     </div>
//                   </td>
//                 </tr>
//               ) : (
//                 paginated.map((txn, idx) => {
//                   const date = formatDate(txn.createdAt);
//                   const packageAmount = getPackageAmount(txn);
//                   const cleanDescription = getDescription(txn.description);

//                   return (
//                     <tr
//                       key={txn._id || idx}
//                       className="table-row transition-colors"
//                     >
//                       <td className="px-4 py-4 text-center text-xs font-bold text-slate-400">
//                         {indexOfFirst + idx + 1}
//                       </td>

//                       <td className="px-4 py-4">
//                         <div className="flex flex-col gap-1">
//                           <span className="text-xs font-bold text-slate-700">
//                             {date.date}
//                           </span>
//                           <span className="text-[10px] text-slate-400">
//                             {date.time}
//                           </span>
//                         </div>
//                       </td>

//                       <td className="px-4 py-4">
//                         <div className="flex items-center gap-2">
//                           <div className="h-8 w-8 rounded-full bg-green-50 flex items-center justify-center shrink-0">
//                             <UserCircle
//                               size={17}
//                               className="text-green-700"
//                             />
//                           </div>
//                           <span className="text-xs font-bold text-slate-700">
//                             {txn.fromUserId || "N/A"}
//                           </span>
//                         </div>
//                       </td>

//                       <td className="px-4 py-4 text-center">
//                         <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-1 text-[10px] font-extrabold text-amber-800">
//                           <Package size={11} />
//                           ${formatAmount(packageAmount)}
//                         </span>
//                       </td>

//                       <td className="px-4 py-4 text-center">
//                         <span className="inline-flex items-center gap-1 font-black text-green-700 text-sm">
//                           <ArrowUpRight size={15} />
//                           ${formatAmount(txn.amount)}
//                         </span>
//                       </td>

//                       <td className="px-4 py-4 max-w-xs">
//                         <span className="text-xs font-medium text-slate-600 break-words">
//                           {cleanDescription}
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
//         <div className="md:hidden p-3 space-y-3">
//           {loading ? (
//             <div className="py-12 flex flex-col items-center gap-3">
//               <RefreshCw
//                 size={25}
//                 className="animate-spin text-green-600"
//               />
//               <p className="text-xs font-semibold text-slate-400">
//                 Loading level income records...
//               </p>
//             </div>
//           ) : paginated.length === 0 ? (
//             <div className="py-12 flex flex-col items-center gap-2">
//               <div className="h-12 w-12 rounded-full bg-green-50 flex items-center justify-center">
//                 <FileText size={22} className="text-green-600" />
//               </div>
//               <p className="text-sm font-bold text-slate-600">
//                 No Level Income Records Found
//               </p>
//               <p className="text-xs text-slate-400">
//                 Try another search term.
//               </p>
//             </div>
//           ) : (
//             paginated.map((txn, idx) => {
//               const date = formatDate(txn.createdAt);
//               const packageAmount = getPackageAmount(txn);
//               const cleanDescription = getDescription(txn.description);

//               return (
//                 <div
//                   key={txn._id || idx}
//                   className="mobile-transaction rounded-xl p-3.5"
//                 >
//                   <div className="flex items-start justify-between gap-3">
//                     <div className="flex items-center gap-2 min-w-0">
//                       <div className="h-9 w-9 rounded-full bg-green-50 flex items-center justify-center shrink-0">
//                         <UserCircle size={19} className="text-green-700" />
//                       </div>

//                       <div className="min-w-0">
//                         <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wide">
//                           From User
//                         </p>
//                         <p className="text-xs font-extrabold text-slate-800 break-all">
//                           {txn.fromUserId || "N/A"}
//                         </p>
//                       </div>
//                     </div>

//                     <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">
//                       #{indexOfFirst + idx + 1}
//                     </span>
//                   </div>

//                   <div className="grid grid-cols-2 gap-2 mt-3">
//                     <div className="rounded-lg bg-green-50/80 p-2.5">
//                       <p className="text-[10px] font-bold text-green-700/70 uppercase">
//                         Income
//                       </p>
//                       <p className="text-base font-black text-green-700 mt-1">
//                         +${formatAmount(txn.amount)}
//                       </p>
//                     </div>

//                     <div className="rounded-lg bg-amber-50/80 p-2.5">
//                       <p className="text-[10px] font-bold text-amber-700/70 uppercase">
//                         Package
//                       </p>
//                       <p className="text-base font-black text-amber-800 mt-1">
//                         ${formatAmount(packageAmount)}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-2 mt-3 text-slate-500">
//                     <CalendarDays size={13} className="text-green-700" />
//                     <span className="text-[11px] font-medium">
//                       {date.date} · {date.time}
//                     </span>
//                   </div>

//                   <div className="mt-2 pt-2 border-t border-slate-100">
//                     <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400 mb-1">
//                       Description
//                     </p>
//                     <p className="text-xs text-slate-600 break-words">
//                       {cleanDescription}
//                     </p>
//                   </div>
//                 </div>
//               );
//             })
//           )}
//         </div>

//         {/* Pagination */}
//         {!loading && filtered.length > 0 && (
//           <div className="border-t border-[#e7eee9] bg-[#fbfdfb] px-3 sm:px-5 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
//             <p className="text-[10px] sm:text-xs font-semibold text-slate-500 text-center sm:text-left">
//               Showing{" "}
//               <span className="text-slate-800">{firstEntry}</span> to{" "}
//               <span className="text-slate-800">{lastEntry}</span> of{" "}
//               <span className="text-slate-800">{filtered.length}</span>{" "}
//               entries
//             </p>

//             <div className="flex items-center gap-2">
//               <button
//                 type="button"
//                 onClick={handlePrev}
//                 disabled={currentPage === 1}
//                 className="page-btn h-9 w-9 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-green-50 hover:border-green-300 hover:text-green-700 disabled:hover:bg-white"
//                 aria-label="Previous page"
//               >
//                 <ChevronLeft size={18} />
//               </button>

//               <span className="min-w-[76px] text-center text-xs font-extrabold text-[#17613b] bg-green-50 border border-green-100 rounded-lg px-3 py-2">
//                 {currentPage} / {totalPages}
//               </span>

//               <button
//                 type="button"
//                 onClick={handleNext}
//                 disabled={currentPage === totalPages}
//                 className="page-btn h-9 w-9 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-green-50 hover:border-green-300 hover:text-green-700 disabled:hover:bg-white"
//                 aria-label="Next page"
//               >
//                 <ChevronRight size={18} />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Footer Total */}
//       {!loading && filtered.length > 0 && (
//         <div className="mt-4 rounded-xl border border-[#dce9df] bg-gradient-to-r from-[#f1f8f3] to-[#fffdf6] px-4 py-3 flex items-center justify-between gap-3">
//           <div>
//             <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
//               Filtered Income Total
//             </p>
//             <p className="text-[10px] text-slate-400 mt-0.5">
//               Total of matching level income records
//             </p>
//           </div>

//           <p className="text-lg sm:text-xl font-black text-[#17613b] whitespace-nowrap">
//             ${formatAmount(totalIncome)}
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default LevelIncome;


import React, { useEffect, useMemo, useState } from "react";
import api from "../../api/axios";
import { getUserId } from "../../utils/authUtils";
import {
  Search,
  Users,
  ChevronLeft,
  ChevronRight,
  UserCircle,
  Wallet,
  Package,
  CalendarDays,
  RefreshCw,
  ArrowUpRight,
  FileText,
  X,
} from "lucide-react";

const LevelIncome = () => {
  const userId = getUserId();
  const [transactions, setTransactions] = useState([]);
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
      .get(`/transaction/transactions/${userId}?type=level_income&t=${new Date().getTime()}`)
      .then((res) => {
        const sorted = (res.data || [])
          .filter((txn) => txn.fromUserId && txn.fromUserId !== userId)
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setTransactions(sorted);
      })
      .catch((err) => {
        console.error("Failed to fetch level income", err);
        setTransactions([]);
      })
      .finally(() => setLoading(false));
  }, [userId]);

  const filtered = useMemo(() => {
    const value = search.trim().toLowerCase();
    if (!value) return transactions;
    return transactions.filter(
      (txn) =>
        txn.description?.toLowerCase().includes(value) ||
        String(txn.fromUserId || "").toLowerCase().includes(value)
    );
  }, [transactions, search]);

  const totalIncome = filtered.reduce((sum, txn) => sum + (Number(txn.amount) || 0), 0);
  const totalPages = Math.max(1, Math.ceil(filtered.length / entriesPerPage));
  const indexOfLast = currentPage * entriesPerPage;
  const indexOfFirst = indexOfLast - entriesPerPage;
  const paginated = filtered.slice(indexOfFirst, indexOfLast);
  const firstEntry = filtered.length ? indexOfFirst + 1 : 0;
  const lastEntry = Math.min(indexOfLast, filtered.length);

  const formatAmount = (amount) =>
    (Number(amount) || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const formatDate = (dateValue) => {
    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) return { date: "N/A", time: "--" };
    return {
      date: date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
      time: date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }),
    };
  };

  const getPackageAmount = (txn) => (Number(txn.package) > 0 ? Number(txn.package) : 30);
  const getDescription = (description) =>
    description ? description.replace(/\s*\(Leader\)/gi, "").trim() : "Level income";

  const handlePrev = () => setCurrentPage((page) => Math.max(1, page - 1));
  const handleNext = () => setCurrentPage((page) => Math.min(totalPages, page + 1));

  const Pagination = () => (
    <div className="flex items-center justify-center gap-2">
      <button type="button" onClick={handlePrev} disabled={currentPage === 1} aria-label="Previous page" className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#554638] bg-[#241e19] text-[#c2a98f] transition hover:bg-[#30251f] disabled:cursor-not-allowed disabled:opacity-35">
        <ChevronLeft size={17} />
      </button>
      <span className="min-w-[76px] rounded-lg border border-[#554638] bg-[#30251f] px-3 py-2 text-center text-xs font-extrabold text-[#d6c1aa]">{currentPage} / {totalPages}</span>
      <button type="button" onClick={handleNext} disabled={currentPage === totalPages} aria-label="Next page" className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#554638] bg-[#241e19] text-[#c2a98f] transition hover:bg-[#30251f] disabled:cursor-not-allowed disabled:opacity-35">
        <ChevronRight size={17} />
      </button>
    </div>
  );

  return (
    <div className="level-income-page mx-auto w-full max-w-7xl pb-8 text-[#eee5dc]">
      <style>{`
        .level-income-page * { box-sizing: border-box; }
        .level-income-page .li-scroll::-webkit-scrollbar { height: 7px; width: 7px; }
        .level-income-page .li-scroll::-webkit-scrollbar-track { background: #191614; border-radius: 20px; }
        .level-income-page .li-scroll::-webkit-scrollbar-thumb { background: #705b48; border-radius: 20px; }
        .level-income-page .li-row { transition: background .18s ease; }
        .level-income-page .li-row:hover { background: #30251f; }
        .level-income-page .li-input:focus { outline: none; border-color: #c2a98f; box-shadow: 0 0 0 3px rgba(194,169,143,.12); }
      `}</style>

      {/* Compact summary */}
      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="relative overflow-hidden rounded-xl border border-[#493a2e] bg-[#241e19] p-3.5 sm:p-4">
          <div className="flex items-center justify-between gap-2"><p className="text-[10px] font-bold uppercase tracking-wider text-[#a99580]">Total Level Income</p><Wallet size={17} className="text-[#c2a98f]" /></div>
          <p className="mt-3 break-all text-xl font-black text-[#d7bd9e] sm:text-2xl">${formatAmount(totalIncome)}</p>
          <p className="mt-1 text-[10px] text-[#938170]">Based on filtered records</p>
          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#c2a98f] to-[#705b48]" />
        </div>
        <div className="relative overflow-hidden rounded-xl border border-[#493a2e] bg-[#241e19] p-3.5 sm:p-4">
          <div className="flex items-center justify-between gap-2"><p className="text-[10px] font-bold uppercase tracking-wider text-[#a99580]">Total Transactions</p><FileText size={17} className="text-[#c2a98f]" /></div>
          <p className="mt-3 text-xl font-black text-[#eee5dc] sm:text-2xl">{filtered.length.toLocaleString("en-IN")}</p>
          <p className="mt-1 text-[10px] text-[#938170]">Matching records</p>
          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#987b61] to-[#c2a98f]" />
        </div>
        <div className="relative col-span-2 overflow-hidden rounded-xl border border-[#493a2e] bg-[#241e19] p-3.5 sm:col-span-1 sm:p-4">
          <div className="flex items-center justify-between gap-2"><p className="text-[10px] font-bold uppercase tracking-wider text-[#a99580]">Team Contributors</p><Users size={17} className="text-[#c2a98f]" /></div>
          <p className="mt-3 text-xl font-black text-[#eee5dc] sm:text-2xl">{new Set(filtered.map((txn) => txn.fromUserId)).size.toLocaleString("en-IN")}</p>
          <p className="mt-1 text-[10px] text-[#938170]">Unique contributing users</p>
          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#705b48] to-[#c2a98f]" />
        </div>
      </div>

      {/* Search */}
      <div className="mb-4 rounded-xl border border-[#493a2e] bg-[#241e19] p-3 sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a99580]" />
            <input type="text" value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }} placeholder="Search by User ID or details..." className="li-input w-full rounded-lg border border-[#554638] bg-[#191614] py-2.5 pl-10 pr-10 text-sm font-medium text-[#eee5dc] placeholder:text-[#857363]" />
            {search && <button type="button" onClick={() => { setSearch(""); setCurrentPage(1); }} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a99580] hover:text-[#e6cdb0]"><X size={16} /></button>}
          </div>
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#a99580]">Show entries</label>
            <select value={entriesPerPage} onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }} className="rounded-lg border border-[#554638] bg-[#191614] px-3 py-2.5 text-sm font-semibold text-[#d7bd9e] outline-none focus:border-[#c2a98f]">
              <option value={10}>10</option><option value={20}>20</option><option value={50}>50</option>
            </select>
          </div>
        </div>
      </div>

      {/* One responsive row-table for desktop and mobile */}
      <div className="overflow-hidden rounded-xl border border-[#493a2e] bg-[#241e19]">
        <div className="flex items-center justify-between gap-3 border-b border-[#493a2e] px-4 py-3">
          <div className="flex items-center gap-2"><Users size={16} className="text-[#c2a98f]" /><h3 className="text-xs font-black uppercase tracking-wider text-[#d7bd9e]">Level Income History</h3></div>
          <span className="whitespace-nowrap rounded-md border border-[#554638] bg-[#30251f] px-2.5 py-1.5 text-[10px] font-bold text-[#bca58c]">{filtered.length} Records</span>
        </div>

        <div className="li-scroll w-full overflow-x-auto">
          <table className="w-full min-w-[850px] border-collapse text-left text-xs">
            <thead className="bg-[#30251f] text-[10px] uppercase tracking-wider text-[#bba58e]">
              <tr>
                <th className="px-4 py-4 text-center font-extrabold">Sr.</th>
                <th className="px-4 py-4 font-extrabold">Date &amp; Time</th>
                <th className="px-4 py-4 font-extrabold">From User</th>
                <th className="px-4 py-4 text-center font-extrabold">Package</th>
                <th className="px-4 py-4 text-center font-extrabold">Income</th>
                <th className="px-4 py-4 font-extrabold">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#403329]">
              {loading ? (
                <tr><td colSpan="6" className="py-14 text-center"><RefreshCw size={24} className="mx-auto mb-3 animate-spin text-[#c2a98f]" /><p className="text-xs font-semibold text-[#a99580]">Loading level income records...</p></td></tr>
              ) : paginated.length === 0 ? (
                <tr><td colSpan="6" className="py-14 text-center"><FileText size={25} className="mx-auto mb-3 text-[#806b57]" /><p className="text-sm font-bold text-[#d7bd9e]">No Level Income Records Found</p><p className="mt-1 text-xs text-[#938170]">Try another search term.</p></td></tr>
              ) : paginated.map((txn, idx) => {
                const date = formatDate(txn.createdAt);
                const packageAmount = getPackageAmount(txn);
                return (
                  <tr key={txn._id || idx} className="li-row">
                    <td className="px-4 py-4 text-center text-xs font-bold text-[#887563]">{indexOfFirst + idx + 1}</td>
                    <td className="whitespace-nowrap px-4 py-4"><div className="flex flex-col gap-1"><span className="text-xs font-bold text-[#eee5dc]">{date.date}</span><span className="text-[10px] text-[#938170]">{date.time}</span></div></td>
                    <td className="px-4 py-4"><div className="flex items-center gap-2"><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#554638] bg-[#30251f]"><UserCircle size={16} className="text-[#c2a98f]" /></div><span className="text-xs font-bold text-[#e4d5c4]">{txn.fromUserId || "N/A"}</span></div></td>
                    <td className="px-4 py-4 text-center"><span className="inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-[#665039] bg-[#35291e] px-2.5 py-1.5 text-[10px] font-extrabold text-[#d7bd9e]"><Package size={11} />${formatAmount(packageAmount)}</span></td>
                    <td className="px-4 py-4 text-center"><span className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-black text-[#d6bd9e]"><ArrowUpRight size={14} />${formatAmount(txn.amount)}</span></td>
                    <td className="max-w-[300px] px-4 py-4"><span className="break-words text-xs font-medium text-[#b9aa9b]">{getDescription(txn.description)}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {!loading && filtered.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-[#493a2e] bg-[#201a16] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-center text-[10px] font-semibold text-[#a99580] sm:text-left">Showing <span className="font-black text-[#e4d5c4]">{firstEntry}</span> to <span className="font-black text-[#e4d5c4]">{lastEntry}</span> of <span className="font-black text-[#e4d5c4]">{filtered.length}</span> entries</p>
            <Pagination />
          </div>
        )}
      </div>

      {!loading && filtered.length > 0 && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#554638] bg-[#241e19] px-4 py-3">
          <div><p className="text-[10px] font-bold uppercase tracking-wider text-[#a99580]">Filtered Income Total</p><p className="mt-0.5 text-[10px] text-[#938170]">Total of matching level income records</p></div>
          <p className="whitespace-nowrap text-lg font-black text-[#d7bd9e] sm:text-xl">${formatAmount(totalIncome)}</p>
        </div>
      )}
    </div>
  );
};

export default LevelIncome;
