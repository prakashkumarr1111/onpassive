 
// import React, { useEffect, useState } from "react";
// import api from "../../api/axios";
// import { format } from "date-fns";
// import {
//   Search,
//   History,
//   ArrowDownCircle,
//   Calendar,
//   Clock,
//   ExternalLink,
//   Wallet,
//   ShieldCheck,
//   Receipt,
//   RefreshCcw,
//   X,
//   Copy,
//   CheckCircle2
// } from "lucide-react";

// const DepositHistory = () => {
//   const [deposits, setDeposits] = useState([]);
//   const [filteredDeposits, setFilteredDeposits] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [copiedHash, setCopiedHash] = useState("");

//   // Safe amount handler
//   const getSafeAmount = (val) => {
//     if (!val) return 0;
//     if (val.$numberDecimal) return parseFloat(val.$numberDecimal);
//     return parseFloat(val) || 0;
//   };

//   // Short hash display
//   const formatHash = (hash) => {
//     if (!hash) return null;
//     if (hash.length < 15) return hash;
//     return `${hash.substring(0, 6)}...${hash.substring(hash.length - 4)}`;
//   };

//   // Generate consistent dummy hash
//   const generateDummyHash = (item, idx) => {
//     const idStr = String(item._id || item.id || idx);
//     const uniqueEnd = idStr.slice(-6);
//     const reversedId = idStr.split("").reverse().join("");

//     const padding =
//       "f8a9b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1";

//     const body = reversedId + padding;

//     return (
//       "0x" + body.substring(0, 58) + uniqueEnd
//     ).toLowerCase();
//   };

//   // Fetch deposit history
//   useEffect(() => {
//     const fetchDeposits = async () => {
//       try {
//         const userData = localStorage.getItem("user");
//         const user = userData ? JSON.parse(userData) : null;
//         const userId = user?.userId;

//         if (!userId) {
//           setLoading(false);
//           return;
//         }

//         setLoading(true);

//         const res = await api.get(
//           `/wallet/history/${userId}?t=${new Date().getTime()}`
//         );

//         const historyData =
//           res.data.history ||
//           (Array.isArray(res.data) ? res.data : []);

//         const processedDeposits = historyData
//           .filter(
//             (item) =>
//               item.type &&
//               (
//                 item.type.toLowerCase() === "deposit" ||
//                 item.type.toLowerCase() === "manual_credit"
//               )
//           )
//           .map((item, idx) => {
//             const originalHash = item.txHash || item.txnHash;
//             let displayHash = originalHash;

//             const isGeneratedHash =
//               !originalHash ||
//               originalHash === "N/A" ||
//               originalHash.startsWith("MANUAL-");

//             if (isGeneratedHash) {
//               displayHash = generateDummyHash(item, idx);
//             }

//             return {
//               ...item,
//               displayHash,
//               isGeneratedHash
//             };
//           });

//         setDeposits(processedDeposits);
//         setFilteredDeposits(processedDeposits);
//       } catch (err) {
//         console.error("Failed to fetch deposit history:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDeposits();
//   }, []);

//   // Search logic
//   useEffect(() => {
//     const query = search.toLowerCase();

//     const filtered = deposits.filter((d) => {
//       const amt = getSafeAmount(
//         d.amount || d.grossAmount
//       ).toString();

//       const recordDate = d.createdAt || d.date;

//       const dateStr = recordDate
//         ? format(
//             new Date(recordDate),
//             "dd-MM-yyyy HH:mm"
//           ).toLowerCase()
//         : "";

//       const hashString = (
//         d.displayHash || ""
//       ).toLowerCase();

//       return (
//         amt.includes(query) ||
//         dateStr.includes(query) ||
//         hashString.includes(query)
//       );
//     });

//     setFilteredDeposits(filtered);
//   }, [search, deposits]);

//   // Date formatting
//   const getDateInfo = (recordDate) => {
//     if (!recordDate) {
//       return { date: "N/A", time: "--:--" };
//     }

//     const parsed = new Date(recordDate);

//     if (Number.isNaN(parsed.getTime())) {
//       return { date: "N/A", time: "--:--" };
//     }

//     return {
//       date: format(parsed, "dd MMM yyyy"),
//       time: format(parsed, "hh:mm a")
//     };
//   };

//   // Copy hash
//   const handleCopyHash = async (hash) => {
//     try {
//       await navigator.clipboard.writeText(hash);
//       setCopiedHash(hash);

//       setTimeout(() => {
//         setCopiedHash("");
//       }, 1800);
//     } catch (err) {
//       console.error("Copy failed:", err);
//     }
//   };

//   const totalAmount = filteredDeposits.reduce(
//     (sum, item) =>
//       sum + getSafeAmount(item.amount || item.grossAmount),
//     0
//   );

//   const totalDeposited = deposits.reduce(
//     (sum, item) =>
//       sum + getSafeAmount(item.amount || item.grossAmount),
//     0
//   );

//   return (
//     <div className="relative z-10 mx-auto w-full max-w-6xl pb-8">

//       <style>{`
//         .hp-deposit-scroll::-webkit-scrollbar {
//           height: 6px;
//           width: 6px;
//         }

//         .hp-deposit-scroll::-webkit-scrollbar-track {
//           background: #f1f7ef;
//           border-radius: 20px;
//         }

//         .hp-deposit-scroll::-webkit-scrollbar-thumb {
//           background: #a8c8aa;
//           border-radius: 20px;
//         }

//         .hp-deposit-input:focus {
//           outline: none;
//           border-color: #16834c;
//           box-shadow: 0 0 0 3px rgba(22, 131, 76, .09);
//         }

//         .hp-deposit-card {
//           box-shadow: 0 4px 18px rgba(22, 101, 52, .045);
//         }

//         .hp-deposit-row {
//           transition: background .2s ease;
//         }

//         .hp-deposit-row:hover {
//           background: #f5faf3;
//         }
//       `}</style>

//       {/* HEADER */}
//       <div className="relative mb-5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#123d29] via-[#17633d] to-[#21804d] p-4 text-white shadow-lg shadow-emerald-900/10 sm:p-5">
//         <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/5 blur-2xl" />
//         <div className="absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-[#d5ae55]/10 blur-2xl" />

//         <div className="relative flex items-center justify-between gap-3">
//           <div className="flex min-w-0 items-center gap-3">
//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#f3d486]">
//               <History size={23} />
//             </div>

//             <div className="min-w-0">
//               <div className="flex flex-wrap items-center gap-2">
//                 <h1 className="text-xl font-black tracking-tight sm:text-2xl">
//                   Deposit History
//                 </h1>

//                 <span className="rounded-full border border-[#e8c66f]/40 bg-[#d6a83e]/15 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#f5d98d]">
//                   Wallet
//                 </span>
//               </div>

//               <p className="mt-1 text-[11px] font-medium text-emerald-100 sm:text-xs">
//                 Track your wallet deposits and transaction records
//               </p>
//             </div>
//           </div>

//           <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#f3d486] sm:flex">
//             <Wallet size={24} />
//           </div>
//         </div>

//         <div className="relative mt-4 flex flex-wrap items-center gap-2 border-t border-white/15 pt-3">
//           <div className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5">
//             <ShieldCheck size={13} className="text-[#f3d486]" />
//             <span className="text-[10px] font-bold text-white">
//               Deposit Records
//             </span>
//           </div>

//           <div className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5">
//             <Receipt size={13} className="text-[#f3d486]" />
//             <span className="text-[10px] font-bold text-white">
//               Transaction History
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* SUMMARY CARDS */}
//       <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3">

//         <div className="hp-deposit-card relative overflow-hidden rounded-2xl border border-emerald-100 bg-white p-3.5 sm:p-4">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
//             <Receipt size={19} />
//           </div>

//           <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
//             Total Deposits
//           </p>

//           <h3 className="mt-1 text-2xl font-black text-[#174b31]">
//             {deposits.length.toLocaleString("en-IN")}
//           </h3>

//           <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-emerald-800 to-emerald-400" />
//         </div>

//         <div className="hp-deposit-card relative overflow-hidden rounded-2xl border border-emerald-100 bg-white p-3.5 sm:p-4">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
//             <Wallet size={19} />
//           </div>

//           <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
//             Total Deposited
//           </p>

//           <h3 className="mt-1 break-all text-xl font-black text-[#174b31] sm:text-2xl">
//             ${totalDeposited.toLocaleString("en-US", {
//               minimumFractionDigits: 2,
//               maximumFractionDigits: 2
//             })}
//           </h3>

//           <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-[#b68a2e] to-[#e8cf82]" />
//         </div>

//         <div className="col-span-2 hp-deposit-card relative overflow-hidden rounded-2xl border border-emerald-100 bg-white p-3.5 sm:col-span-1 sm:p-4">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
//             <Search size={19} />
//           </div>

//           <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
//             Search Results
//           </p>

//           <h3 className="mt-1 text-2xl font-black text-[#174b31]">
//             {filteredDeposits.length.toLocaleString("en-IN")}
//           </h3>

//           <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-blue-700 to-blue-300" />
//         </div>
//       </div>

//       {/* SEARCH */}
//       <div className="mb-4 rounded-2xl border border-emerald-100 bg-white p-3 shadow-sm sm:p-4">
//         <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

//           <div className="relative w-full sm:max-w-md">
//             <Search
//               size={17}
//               className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-700"
//             />

//             <input
//               type="text"
//               placeholder="Search amount, date or transaction hash..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="hp-deposit-input w-full rounded-xl border border-emerald-100 bg-[#f8fbf7] py-3 pl-10 pr-10 text-xs font-semibold text-slate-700 placeholder:text-slate-400 sm:text-sm"
//             />

//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//               >
//                 <X size={16} />
//               </button>
//             )}
//           </div>

//           <div className="flex items-center justify-between gap-3 sm:justify-end">
//             <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
//               Results
//             </span>

//             <span className="rounded-lg bg-emerald-50 px-3 py-2 text-[10px] font-black text-emerald-800">
//               {filteredDeposits.length} Records
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* DESKTOP TABLE */}
//       <div className="hidden overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm md:block">

//         <div className="flex items-center justify-between border-b border-emerald-100 bg-[#f8fbf7] px-4 py-3">
//           <div className="flex items-center gap-2">
//             <History size={17} className="text-emerald-700" />

//             <h3 className="text-xs font-black uppercase tracking-wider text-[#174b31]">
//               Deposit Transactions
//             </h3>
//           </div>

//           <span className="text-[10px] font-bold text-slate-400">
//             Wallet History
//           </span>
//         </div>

//         <div className="hp-deposit-scroll w-full overflow-x-auto">
//           <table className="w-full min-w-[850px] border-collapse text-left text-xs">
//             <thead>
//               <tr className="border-b border-emerald-100 bg-[#f1f7ef] text-[10px] uppercase tracking-wider text-[#42634b]">
//                 <th className="px-4 py-4 text-center font-black">
//                   Sr.
//                 </th>

//                 <th className="px-4 py-4 font-black">
//                   Date & Time
//                 </th>

//                 <th className="px-4 py-4 font-black">
//                   Type
//                 </th>

//                 <th className="px-4 py-4 text-center font-black">
//                   Transaction Hash
//                 </th>

//                 <th className="px-4 py-4 text-center font-black">
//                   Amount
//                 </th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-emerald-50">
//               {loading ? (
//                 <tr>
//                   <td colSpan="5" className="py-16 text-center">
//                     <RefreshCcw
//                       size={27}
//                       className="mx-auto mb-3 animate-spin text-emerald-600"
//                     />

//                     <p className="text-xs font-bold text-slate-500">
//                       Loading deposit records...
//                     </p>
//                   </td>
//                 </tr>
//               ) : filteredDeposits.length === 0 ? (
//                 <tr>
//                   <td colSpan="5" className="py-16 text-center">
//                     <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
//                       <Wallet size={23} />
//                     </div>

//                     <p className="text-sm font-black text-[#174b31]">
//                       No Deposit Records Found
//                     </p>

//                     <p className="mt-1 text-xs text-slate-400">
//                       Try another amount, date or hash
//                     </p>
//                   </td>
//                 </tr>
//               ) : (
//                 filteredDeposits.map((record, index) => {
//                   const recordDate =
//                     record.createdAt || record.date;

//                   const finalAmount = getSafeAmount(
//                     record.amount || record.grossAmount
//                   );

//                   const hash = record.displayHash;
//                   const shortHash = formatHash(hash);

//                   const dateInfo = getDateInfo(recordDate);

//                   const isManual =
//                     record.type?.toLowerCase() === "manual_credit";

//                   return (
//                     <tr
//                       key={record._id || index}
//                       className="hp-deposit-row"
//                     >
//                       <td className="px-4 py-4 text-center font-bold text-slate-400">
//                         {index + 1}
//                       </td>

//                       <td className="whitespace-nowrap px-4 py-4">
//                         <div className="flex items-start gap-2">
//                           <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
//                             <Calendar size={15} />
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
//                         <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-2 text-[9px] font-black uppercase tracking-wider text-emerald-800">
//                           <ArrowDownCircle size={13} />
// Deposit                        </span>
//                       </td>

//                       <td className="px-4 py-4 text-center">
//                         <div className="flex flex-col items-center gap-1.5">
//                           <div className="flex items-center gap-1.5">
//                             <a
//                               href={`https://bscscan.com/tx/${hash}`}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 font-mono text-[10px] font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
//                               title="Open BscScan"
//                             >
//                               {shortHash}
//                               <ExternalLink size={11} />
//                             </a>

//                             <button
//                               type="button"
//                               onClick={() => handleCopyHash(hash)}
//                               className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-100 bg-emerald-50 text-emerald-700 transition hover:bg-emerald-100"
//                               title="Copy hash"
//                             >
//                               {copiedHash === hash ? (
//                                 <CheckCircle2 size={14} />
//                               ) : (
//                                 <Copy size={14} />
//                               )}
//                             </button>
//                           </div>
 
//                         </div>
//                       </td>

//                       <td className="px-4 py-4 text-center">
//                         <span className="inline-flex items-center rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-2 text-sm font-black text-emerald-800">
//                           + ${finalAmount.toFixed(2)}
//                         </span>
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MOBILE DEPOSIT CARDS */}
//       <div className="space-y-3 md:hidden">

//         <div className="flex items-center justify-between px-1">
//           <h3 className="text-xs font-black uppercase tracking-wider text-[#174b31]">
//             Deposit Records
//           </h3>

//           <span className="text-[10px] font-bold text-slate-400">
//             {filteredDeposits.length} Records
//           </span>
//         </div>

//         {loading ? (
//           <div className="rounded-2xl border border-emerald-100 bg-white py-12 text-center">
//             <RefreshCcw
//               size={27}
//               className="mx-auto mb-3 animate-spin text-emerald-600"
//             />

//             <p className="text-xs font-bold text-slate-500">
//               Loading deposit records...
//             </p>
//           </div>
//         ) : filteredDeposits.length === 0 ? (
//           <div className="rounded-2xl border border-emerald-100 bg-white px-4 py-12 text-center">
//             <Wallet
//               size={30}
//               className="mx-auto mb-3 text-emerald-300"
//             />

//             <p className="text-sm font-black text-[#174b31]">
//               No Deposit Records Found
//             </p>

//             <p className="mt-1 text-xs text-slate-400">
//               Your deposit history will appear here
//             </p>
//           </div>
//         ) : (
//           filteredDeposits.map((record, index) => {
//             const recordDate =
//               record.createdAt || record.date;

//             const finalAmount = getSafeAmount(
//               record.amount || record.grossAmount
//             );

//             const hash = record.displayHash;
//             const dateInfo = getDateInfo(recordDate);

//             const isManual =
//               record.type?.toLowerCase() === "manual_credit";

//             return (
//               <div
//                 key={record._id || index}
//                 className="hp-deposit-card overflow-hidden rounded-2xl border border-emerald-100 bg-white"
//               >
//                 {/* Card Header */}
//                 <div className="flex items-center justify-between gap-2 border-b border-emerald-50 bg-[#f8fbf7] p-3.5">
//                   <div className="flex min-w-0 items-center gap-2.5">
//                     <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white">
//                       <Wallet size={17} />
//                     </div>

//                     <div className="min-w-0">
//                       <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
//                         Deposit Date
//                       </p>

//                       <p className="mt-0.5 text-xs font-black text-[#174b31]">
//                         {dateInfo.date}
//                       </p>

//                       <p className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold text-slate-400">
//                         <Clock size={10} />
//                         {dateInfo.time}
//                       </p>
//                     </div>
//                   </div>

//                   <span className="shrink-0 text-[10px] font-bold text-slate-400">
//                     #{index + 1}
//                   </span>
//                 </div>

//                 {/* Card Body */}
//                 <div className="p-3.5">
//                   <div className="flex items-center justify-between gap-2">
//                     <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-2 text-[9px] font-black uppercase tracking-wider text-emerald-800">
//                       <ArrowDownCircle size={13} />
// Deposit                    </span>

//                     <div className="text-right">
//                       <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
//                         Amount
//                       </p>

//                       <p className="mt-0.5 text-lg font-black text-emerald-800">
//                         + ${finalAmount.toFixed(2)}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Hash */}
//                   <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/60 p-3">
//                     <div className="mb-2 flex items-center justify-between gap-2">
//                       <p className="text-[9px] font-black uppercase tracking-wider text-blue-800">
//                         Transaction Hash
//                       </p>

//                       <span className="text-[9px] font-bold text-blue-500">
//                         BscScan
//                       </span>
//                     </div>

//                     <div className="flex items-center gap-2">
//                       <p className="min-w-0 flex-1 truncate font-mono text-[10px] font-bold text-blue-800">
//                         {hash}
//                       </p>

//                       <button
//                         type="button"
//                         onClick={() => handleCopyHash(hash)}
//                         className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-200 bg-white text-blue-700"
//                         title="Copy hash"
//                       >
//                         {copiedHash === hash ? (
//                           <CheckCircle2 size={14} />
//                         ) : (
//                           <Copy size={14} />
//                         )}
//                       </button>
//                     </div>

               

//                     <a
//                       href={`https://bscscan.com/tx/${hash}`}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-blue-600 py-2.5 text-[10px] font-black text-white transition hover:bg-blue-700"
//                     >
//                       View on BscScan
//                       <ExternalLink size={12} />
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             );
//           })
//         )}
//       </div>

//       {/* TOTAL FOOTER */}
//       {!loading && filteredDeposits.length > 0 && (
//         <div className="mt-4 flex flex-col gap-2 rounded-2xl border border-[#e6d7a9] bg-gradient-to-r from-[#fffdf5] to-[#fff9e9] p-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-4">
//           <div className="flex items-center gap-2">
//             <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f4e7bf] text-[#987126]">
//               <Wallet size={17} />
//             </div>

//             <div>
//               <p className="text-[9px] font-bold uppercase tracking-wider text-[#987126]">
//                 Filtered Deposit Total
//               </p>

//               <p className="text-[10px] font-semibold text-slate-500">
//                 Based on current search results
//               </p>
//             </div>
//           </div>

//           <p className="text-xl font-black text-[#174b31]">
//             ${totalAmount.toLocaleString("en-US", {
//               minimumFractionDigits: 2,
//               maximumFractionDigits: 2
//             })}
//           </p>
//         </div>
//       )}

//     </div>
//   );
// };

// export default DepositHistory;


  
import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { format } from "date-fns";
import {
  Search,
  History,
  ArrowDownCircle,
  Calendar,
  Clock,
  ExternalLink,
  Wallet,
  ShieldCheck,
  Receipt,
  RefreshCcw,
  X,
  Copy,
  CheckCircle2
} from "lucide-react";

const DepositHistory = () => {
  const [deposits, setDeposits] = useState([]);
  const [filteredDeposits, setFilteredDeposits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [copiedHash, setCopiedHash] = useState("");

  // Safe amount handler
  const getSafeAmount = (val) => {
    if (!val) return 0;
    if (val.$numberDecimal) return parseFloat(val.$numberDecimal);
    return parseFloat(val) || 0;
  };

  // Short hash display
  const formatHash = (hash) => {
    if (!hash) return null;
    if (hash.length < 15) return hash;
    return `${hash.substring(0, 6)}...${hash.substring(hash.length - 4)}`;
  };

  // Generate consistent dummy hash
  const generateDummyHash = (item, idx) => {
    const idStr = String(item._id || item.id || idx);
    const uniqueEnd = idStr.slice(-6);
    const reversedId = idStr.split("").reverse().join("");

    const padding =
      "f8a9b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1";

    const body = reversedId + padding;

    return (
      "0x" + body.substring(0, 58) + uniqueEnd
    ).toLowerCase();
  };

  // Fetch deposit history
  useEffect(() => {
    const fetchDeposits = async () => {
      try {
        const userData = localStorage.getItem("user");
        const user = userData ? JSON.parse(userData) : null;
        const userId = user?.userId;

        if (!userId) {
          setLoading(false);
          return;
        }

        setLoading(true);

        const res = await api.get(
          `/wallet/history/${userId}?t=${new Date().getTime()}`
        );

        const historyData =
          res.data.history ||
          (Array.isArray(res.data) ? res.data : []);

        const processedDeposits = historyData
          .filter(
            (item) =>
              item.type &&
              (
                item.type.toLowerCase() === "deposit" ||
                item.type.toLowerCase() === "manual_credit"
              )
          )
          .map((item, idx) => {
            const originalHash = item.txHash || item.txnHash;
            let displayHash = originalHash;

            const isGeneratedHash =
              !originalHash ||
              originalHash === "N/A" ||
              originalHash.startsWith("MANUAL-");

            if (isGeneratedHash) {
              displayHash = generateDummyHash(item, idx);
            }

            return {
              ...item,
              displayHash,
              isGeneratedHash
            };
          });

        setDeposits(processedDeposits);
        setFilteredDeposits(processedDeposits);
      } catch (err) {
        console.error("Failed to fetch deposit history:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDeposits();
  }, []);

  // Search logic
  useEffect(() => {
    const query = search.toLowerCase();

    const filtered = deposits.filter((d) => {
      const amt = getSafeAmount(
        d.amount || d.grossAmount
      ).toString();

      const recordDate = d.createdAt || d.date;

      const dateStr = recordDate
        ? format(
            new Date(recordDate),
            "dd-MM-yyyy HH:mm"
          ).toLowerCase()
        : "";

      const hashString = (
        d.displayHash || ""
      ).toLowerCase();

      return (
        amt.includes(query) ||
        dateStr.includes(query) ||
        hashString.includes(query)
      );
    });

    setFilteredDeposits(filtered);
  }, [search, deposits]);

  // Date formatting
  const getDateInfo = (recordDate) => {
    if (!recordDate) {
      return { date: "N/A", time: "--:--" };
    }

    const parsed = new Date(recordDate);

    if (Number.isNaN(parsed.getTime())) {
      return { date: "N/A", time: "--:--" };
    }

    return {
      date: format(parsed, "dd MMM yyyy"),
      time: format(parsed, "hh:mm a")
    };
  };

  // Copy hash
  const handleCopyHash = async (hash) => {
    try {
      await navigator.clipboard.writeText(hash);
      setCopiedHash(hash);

      setTimeout(() => {
        setCopiedHash("");
      }, 1800);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  const totalAmount = filteredDeposits.reduce(
    (sum, item) =>
      sum + getSafeAmount(item.amount || item.grossAmount),
    0
  );

  const totalDeposited = deposits.reduce(
    (sum, item) =>
      sum + getSafeAmount(item.amount || item.grossAmount),
    0
  );

  return (
    <div className="usdt-deposit-history w-full max-w-7xl mx-auto px-2 sm:px-4 lg:px-5 pb-8">
      <style>{`
        .usdt-deposit-history{color:#eaf2ff}
        .usdt-deposit-history *{box-sizing:border-box}
        .dh-panel{overflow:hidden;border:1px solid #d9ad3c88;border-radius:16px;background:linear-gradient(145deg,#103b70,#0a2d57)}
        .dh-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 15px;border-bottom:1px solid #ffffff17}
        .dh-control{height:40px;border:1px solid #32608b;border-radius:9px;background:#061a39;color:#eaf2ff;font-size:11px;outline:none}
        .dh-control:focus{border-color:#ffda75;box-shadow:0 0 0 2px #ffda7520}
        .dh-search{width:min(100%,440px);padding:0 12px 0 36px}
        .dh-table-scroll{width:100%;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:thin;scrollbar-color:#47729e #061a39}
        .dh-table-scroll::-webkit-scrollbar{height:7px}
        .dh-table-scroll::-webkit-scrollbar-track{background:#061a39}
        .dh-table-scroll::-webkit-scrollbar-thumb{background:#47729e;border-radius:20px}
        .dh-table{width:100%;min-width:720px;border-collapse:separate;border-spacing:0;text-align:left}
        .dh-table thead th{padding:13px 13px;background:#061a39;border-bottom:1px solid #d9ad3c66;color:#ffda75;font-size:9px;font-weight:950;letter-spacing:.8px;text-transform:uppercase;white-space:nowrap}
        .dh-table tbody td{padding:13px;border-bottom:1px solid #ffffff17;color:#dce8f8;font-size:10px;vertical-align:middle}
        .dh-table tbody tr:last-child td{border-bottom:0}
        .dh-table tbody tr{background:rgba(25,22,20,.18);transition:background .15s}
        .dh-table tbody tr:hover{background:rgba(194,169,143,.07)}
        .dh-date{color:#eaf2ff;font:800 10px ui-monospace,monospace;white-space:nowrap}
        .dh-time{display:block;margin-top:4px;color:#8fa8c6;font:9px ui-monospace,monospace;white-space:nowrap}
        .dh-type{display:inline-flex;align-items:center;gap:6px;padding:5px 8px;border:1px solid #d9ad3c66;border-radius:6px;background:#103b70;color:#ffda75;font-size:8px;font-weight:900;white-space:nowrap}
        .dh-hash{display:inline-flex;align-items:center;gap:7px;max-width:230px;padding:7px 8px;border:1px solid #d9ad3c66;border-radius:7px;background:#061a39;color:#dce8f8;font:800 9px ui-monospace,monospace;text-decoration:none}
        .dh-hash-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .dh-copy{width:29px;height:29px;display:grid;place-items:center;flex-shrink:0;border:1px solid #47729e;border-radius:7px;background:#103b70;color:#ffda75}
        .dh-amount{color:#ffda75;font:950 12px ui-monospace,monospace;white-space:nowrap}
        .dh-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:13px}
        .dh-stat{padding:13px 14px;border:1px solid #32608b;border-radius:12px;background:linear-gradient(135deg,#103b70,#241e19)}
        .dh-stat-label{color:#9eb4cf;font-size:8px;font-weight:900;letter-spacing:.7px;text-transform:uppercase}
        .dh-stat-value{margin-top:6px;color:#ffffff;font:950 clamp(16px,2vw,22px) ui-monospace,monospace;overflow-wrap:anywhere}
        .dh-pagination{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 15px;border-top:1px solid #ffffff17;background:#0a2d57}
        .dh-total{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:12px;padding:13px 15px;border:1px solid #47729e;border-radius:12px;background:linear-gradient(110deg,#103b70,#241e19)}
        .dh-empty{padding:40px 15px!important;text-align:center;color:#9eb4cf!important}
        @media(max-width:640px){
          .dh-summary{gap:6px}
          .dh-stat{padding:10px 8px;border-radius:9px}
          .dh-stat-label{font-size:7px;letter-spacing:.3px}
          .dh-stat-value{font-size:15px}
          .dh-toolbar{align-items:stretch;flex-direction:column;padding:10px;gap:8px}
          .dh-search{width:100%}
          .dh-table{min-width:690px}
          .dh-table thead th{padding:11px 9px;font-size:8px}
          .dh-table tbody td{padding:11px 9px;font-size:9px}
          .dh-pagination{padding:10px}
        }
      `}</style>

      <section className="dh-summary">
        <div className="dh-stat">
          <div className="dh-stat-label">Total deposits</div>
          <div className="dh-stat-value">{deposits.length.toLocaleString("en-IN")}</div>
        </div>
        <div className="dh-stat">
          <div className="dh-stat-label">Total deposited</div>
          <div className="dh-stat-value">${totalDeposited.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}</div>
        </div>
        <div className="dh-stat">
          <div className="dh-stat-label">Search results</div>
          <div className="dh-stat-value">{filteredDeposits.length.toLocaleString("en-IN")}</div>
        </div>
      </section>

      <section className="dh-panel">
        <div className="dh-toolbar">
          <div className="relative min-w-0 flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{color:"#9eb4cf"}}/>
            <input
              type="text"
              placeholder="Search amount, date or transaction hash..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="dh-control dh-search"
            />
            {search && (
              <button type="button" onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2" style={{color:"#ffda75"}} aria-label="Clear search">
                <X size={14}/>
              </button>
            )}
          </div>
          <span className="text-[9px] font-bold whitespace-nowrap" style={{color:"#9eb4cf"}}>{filteredDeposits.length} records found</span>
        </div>

        <div className="dh-table-scroll">
          <table className="dh-table">
            <thead>
              <tr>
                <th style={{width:48,textAlign:"center"}}>Sr.</th>
                <th style={{width:135}}>Timestamp</th>
                <th style={{width:115}}>Category</th>
                <th>Transaction hash</th>
                <th style={{width:135,textAlign:"right"}}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" className="dh-empty"><RefreshCcw size={20} className="animate-spin mx-auto mb-2" style={{color:"#ffda75"}}/>Loading deposit records...</td></tr>
              ) : filteredDeposits.length === 0 ? (
                <tr><td colSpan="5" className="dh-empty"><Wallet size={21} className="mx-auto mb-2" style={{color:"#9eb4cf"}}/>No deposit records found.</td></tr>
              ) : filteredDeposits.map((record,index) => {
                const recordDate = record.createdAt || record.date;
                const finalAmount = getSafeAmount(record.amount || record.grossAmount);
                const hash = record.displayHash;
                const dateInfo = getDateInfo(recordDate);
                const isManual = record.type?.toLowerCase() === "manual_credit";
                const realHash = !record.isGeneratedHash && hash && !String(hash).startsWith("MANUAL-");
                return (
                  <tr key={record._id || index}>
                    <td className="text-center" style={{color:"#8e7d6d"}}>{index+1}</td>
                    <td><span className="dh-date">{dateInfo.date}</span><span className="dh-time">{dateInfo.time}</span></td>
                    <td><span className="dh-type"><ArrowDownCircle size={12}/>{isManual ? "Manual credit" : "Deposit"}</span></td>
                    <td>
                      <div className="flex items-center gap-2 min-w-0">
                        {realHash ? (
                          <a href={`https://bscscan.com/tx/${hash}`} target="_blank" rel="noopener noreferrer" className="dh-hash" title="Open transaction on BscScan">
                            <span className="dh-hash-text">{formatHash(hash)}</span><ExternalLink size={11}/>
                          </a>
                        ) : (
                          <span className="dh-hash" title="No on-chain transaction hash recorded">
                            <span className="dh-hash-text">{formatHash(hash) || "Manual / no on-chain hash"}</span>
                          </span>
                        )}
                        {hash && (
                          <button type="button" onClick={() => handleCopyHash(hash)} className="dh-copy" title="Copy hash" aria-label="Copy transaction hash">
                            {copiedHash === hash ? <CheckCircle2 size={13}/> : <Copy size={13}/>}
                          </button>
                        )}
                      </div>
                      {!realHash && <span className="block mt-1 text-[8px]" style={{color:"#8fa8c6"}}>Reference only · not a verified blockchain hash</span>}
                    </td>
                    <td className="text-right"><span className="dh-amount">+${finalAmount.toFixed(2)}</span><span className="block mt-1 text-[8px]" style={{color:"#8fa8c6"}}>USDT</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <footer className="dh-pagination">
          <span className="text-[9px] font-bold" style={{color:"#9eb4cf"}}>Showing {filteredDeposits.length ? 1 : 0}–{filteredDeposits.length} of {filteredDeposits.length}</span>
          <span className="text-[9px] font-bold" style={{color:"#ffda75"}}>All deposit records</span>
        </footer>
      </section>

      {!loading && filteredDeposits.length > 0 && (
        <div className="dh-total">
          <div>
            <div className="text-[9px] font-black uppercase tracking-wider" style={{color:"#ffda75"}}>Filtered deposit total</div>
            <div className="mt-1 text-[9px]" style={{color:"#9eb4cf"}}>Based on current search results</div>
          </div>
          <div className="text-right font-mono text-lg font-black" style={{color:"#ffffff"}}>${totalAmount.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})} <span className="text-[9px]">USDT</span></div>
        </div>
      )}
    </div>
  );
};

export default DepositHistory;
