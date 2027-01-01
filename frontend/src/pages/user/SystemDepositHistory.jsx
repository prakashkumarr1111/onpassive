// import React, { useState, useEffect } from "react";
// import api from "../../api/axios";
// import { useAuth } from "../../context/AuthContext";
// import TopNav from "../../components/navbar/TopNav";
// import Sidebar from "../../components/sidebar/Sidebar";
// import SpinnerOverlay from "../../components/common/SpinnerOverlay";

// const DepositHistory = () => {
//   const { token, user } = useAuth();
//   const [deposits, setDeposits] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showSidebar, setShowSidebar] = useState(false);

//   // --- Pagination States ---
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10); // Default 10 items per page

//   // Formats addresses and hashes to look clean (e.g., 0xabcd...1234)
//   const formatString = (str) => {
//     if (!str) return "0x***...***";
//     return `${str.substring(0, 6)}...${str.substring(str.length - 4)}`;
//   };

//   useEffect(() => {
//     const fetchDeposits = async () => {
//       try {
//         const res = await api.get("/transactions/deposits/live-feed", {
//           headers: { Authorization: `Bearer ${token}` }
//         });
        
//         // 🟢 FIX: Yahan humne filter laga diya hai. Sirf wahi array me jayega jiska amount 1 ya usse bada hai.
//         const allDeposits = res.data.deposits || [];
//         const validDeposits = allDeposits.filter(dep => Number(dep.amount) >= 1);
        
//         setDeposits(validDeposits);
//       } catch (err) {
//         console.error("Error fetching live deposits", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDeposits();
//     const interval = setInterval(fetchDeposits, 180000); // Refreshes every 3 minutes
//     return () => clearInterval(interval);
//   }, [token]);

//   // --- Pagination Logic ---
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentItems = deposits.slice(indexOfFirstItem, indexOfLastItem);
//   const totalPages = Math.ceil(deposits.length / itemsPerPage);

//   const handleNextPage = () => {
//     if (currentPage < totalPages) setCurrentPage(currentPage + 1);
//   };

//   const handlePrevPage = () => {
//     if (currentPage > 1) setCurrentPage(currentPage - 1);
//   };

//   const handleItemsPerPageChange = (e) => {
//     setItemsPerPage(Number(e.target.value));
//     setCurrentPage(1); // Reset to page 1 when changing items per page
//   };

//   return (
//     <div className="relative min-h-screen bg-slate-950 text-slate-900 overflow-x-hidden font-sans">
//       <TopNav onHamburgerClick={() => setShowSidebar(true)} />
//       <div className="pt-1 p-2 md:p-0 flex gap-1 h-screen box-border">
//         <Sidebar user={user} isOpen={showSidebar} onClose={() => setShowSidebar(false)} />
//         <main className="flex-1 w-full max-w-full overflow-y-auto pb-20 custom-scroll rounded-2xl bg-slate-900/40 p-4 md:p-6 lg:mt-2">
          
//           <h1 className="text-2xl font-bold pt-16 text-slate-900 mb-2">Live USDT (BEP-20) Deposits</h1>
//           <p className="text-slate-900 mb-6 pt-2 font-bold text-sm italic opacity-80">Real-time platform deposit activity</p>
          
//           {loading ? <SpinnerOverlay /> : (
//             <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
              
//               {/* Pagination Controls - Top */}
//               <div className="flex justify-between items-center mb-4">
//                 <div className="flex items-center gap-2">
//                   <span className="text-sm text-slate-900">Show</span>
//                   <select 
//                     value={itemsPerPage} 
//                     onChange={handleItemsPerPageChange}
//                     className="bg-slate-900 border border-slate-600 text-black text-sm rounded focus:ring-blue-500 focus:border-blue-500 block p-1.5"
//                   >
//                     <option value={10}>10</option>
//                     <option value={20}>20</option>
//                     <option value={50}>50</option>
//                     <option value={100}>100</option>
//                   </select>
//                   <span className="text-sm text-slate-400">entries</span>
//                 </div>
//               </div>

//               <div className="overflow-x-auto">
//                 {deposits.length === 0 ? (
//                   <p className="text-black p-4 text-center">Waiting for live transactions...</p>
//                 ) : (
//                   <table className="w-full text-left min-w-[900px]">
//                     <thead>
//                       <tr className="border-b border-slate-700 text-yellow-500 text-sm">
//                         <th className="py-3 px-2">Sr. No.</th>
//                         {/* ✅ Header Update */}
//                         <th className="py-3 px-2">Date </th>
//                         <th className="py-3 px-2">Txn Hash</th>
//                         <th className="py-3 px-2">From Address</th>
//                         <th className="py-3 px-2">Amount (USDT)</th>
//                         <th className="py-3 px-2">Status</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {currentItems.map((dep, idx) => {
//                         const dateObj = new Date(dep.createdAt);
//                         const formattedDate = dateObj.toLocaleDateString('en-GB'); // Ex: 25/12/2026

//                         return (
//                           <tr key={idx} className="border-b border-slate-700/50 text-sm hover:bg-slate-800/30 transition-colors">
                            
//                             <td className="py-4 px-2 text-slate-400 font-medium">
//                               {indexOfFirstItem + idx + 1}
//                             </td>

//                             {/* ✅ Date & Time Cells stacked */}
//                             <td className="py-4 px-2 text-slate-900">
//                                <div className="flex flex-col">
//                                   <span className="font-semibold">{formattedDate}</span>
//                                 </div>
//                             </td>

//                             <td className="py-4 px-2 font-mono">
//                               <a 
//                                 href={`https://bscscan.com/tx/${dep.hash}`} 
//                                 target="_blank" 
//                                 rel="noopener noreferrer"
//                                 className="text-blue-400 hover:text-blue-300 underline transition-colors"
//                               >
//                                 {formatString(dep.hash)}
//                               </a>
//                             </td>
//                             <td className="py-4 px-2 text-slate-900 font-mono">
//                               {formatString(dep.fromAddress)}
//                             </td>
//                             <td className="py-4 px-2 text-green-400 font-bold">
//                               + {dep.amount}
//                             </td>
//                             <td className="py-4 px-2">
//                               <span className="bg-green-500/10 text-green-500 px-2 py-1 rounded text-xs border border-slate-200">
//                                 Success
//                               </span>
//                             </td>
//                           </tr>
//                         );
//                       })}
//                     </tbody>
//                   </table>
//                 )}
//               </div>

//               {/* Pagination Controls - Bottom */}
//               {deposits.length > 0 && (
//                 <div className="flex justify-between items-center mt-4">
//                   <div className="text-sm text-slate-400">
//                     Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, deposits.length)} of {deposits.length} entries
//                   </div>
//                   <div className="flex gap-2">
//                     <button 
//                       onClick={handlePrevPage} 
//                       disabled={currentPage === 1}
//                       className={`px-3 py-1 text-sm rounded ${currentPage === 1 ? 'bg-slate-700 text-black cursor-not-allowed' : 'bg-slate-600 text-slate-900 hover:bg-slate-500 transition-colors'}`}
//                     >
//                       Previous
//                     </button>
//                     <button 
//                       onClick={handleNextPage} 
//                       disabled={currentPage === totalPages || totalPages === 0}
//                       className={`px-3 py-1 text-sm rounded ${currentPage === totalPages || totalPages === 0 ? 'bg-slate-700 text-black cursor-not-allowed' : 'bg-slate-600 text-slate-900 hover:bg-slate-500 transition-colors'}`}
//                     >
//                       Next
//                     </button>
//                   </div>
//                 </div>
//               )}

//             </div>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default DepositHistory;


import React, {
  useState,
  useEffect,
  useMemo,
  useCallback
} from "react";

import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import TopNav from "../../components/navbar/TopNav";
import Sidebar from "../../components/sidebar/Sidebar";
import SpinnerOverlay from "../../components/common/SpinnerOverlay";

const SystemDepositHistory = () => {
  const { token, user } = useAuth();

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const fetchTransactions = useCallback(async (manual = false) => {
    if (!token) {
      setLoading(false);
      return;
    }

    if (manual) setRefreshing(true);

    try {
      const res = await api.get("/live-transactions?limit=1000", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (res.data?.success) {
        setTransactions(res.data.transactions || []);
      }
    } catch (error) {
      console.error("System deposit history error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [token]);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    fetchTransactions();

    const interval = setInterval(() => {
      fetchTransactions();
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [token, fetchTransactions]);

  const totalPages = Math.ceil(
    transactions.length / itemsPerPage
  );

  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;

    return transactions.slice(
      start,
      start + itemsPerPage
    );
  }, [transactions, currentPage, itemsPerPage]);

  const handleItemsPerPageChange = (value) => {
    setItemsPerPage(Number(value));
    setCurrentPage(1);
  };

  const goToNextPage = () => {
    setCurrentPage((page) =>
      Math.min(page + 1, totalPages)
    );
  };

  const goToPreviousPage = () => {
    setCurrentPage((page) =>
      Math.max(page - 1, 1)
    );
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) return "N/A";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const formatAmount = (amount) =>
    Number(amount || 0).toLocaleString("en-US", {
      maximumFractionDigits: 8
    });

    const formatTxHash = (hash) => {
  if (!hash || typeof hash !== "string") return "Hash unavailable";
  if (hash.length <= 18) return hash;

  return `${hash.slice(0, 10)}...${hash.slice(-8)}`;
};

  // Keep current page valid when refreshed data changes.
  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  return (
    <div className="relative min-h-screen bg-[#f5f8ff] text-[#102b59] overflow-x-hidden font-sans">

      <TopNav
        onHamburgerClick={() => setShowSidebar(true)}
      />

      <div className="pt-1 p-2 md:p-0 flex gap-1 min-h-screen">

        <Sidebar
          user={user}
          isOpen={showSidebar}
          setIsOpen={setShowSidebar}
        />

<main className="flex-1 min-w-0 pb-[160px] sm:pb-20 rounded-2xl bg-transparent p-2 sm:p-4 md:p-6 mt-2">
          {/* Page Heading */}
          <div className="pt-10 sm:pt-12 mb-4 sm:mb-5">

            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#123b7a]">
              System Deposit History
            </h1>

            <p className="text-[#64748b] text-sm sm:text-base mt-1">
              Live USDT Blockchain Transactions
            </p>

          </div>

          {loading ? (
            <SpinnerOverlay />
          ) : (

            <div className="w-full bg-white rounded-xl sm:rounded-2xl border border-[#e5d28a] shadow-[0_4px_18px_rgba(18,59,122,0.08)] p-2 sm:p-3 md:p-5">

              {/* Controls */}
              <div className="flex justify-between items-center flex-wrap gap-3 mb-3 sm:mb-4">

                <div className="flex items-center gap-2">

                  <span className="text-sm sm:text-base text-[#64748b]">
                    Show
                  </span>

                  <select
                    value={itemsPerPage}
                    onChange={(e) =>
                      handleItemsPerPageChange(e.target.value)
                    }
                    className="bg-[#f5f8ff] border border-[#cbd5e1] text-[#123b7a] rounded-lg px-3 py-2 text-sm sm:text-base outline-none"
                  >
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                  </select>

                  <span className="text-sm sm:text-base text-[#64748b]">
                    entries
                  </span>

                </div>

                <button
                  onClick={() => fetchTransactions(true)}
                  disabled={refreshing}
                  className="px-4 py-2.5 rounded-lg bg-[#174b9b] hover:bg-[#103b80] disabled:opacity-60 text-white text-sm sm:text-base font-bold shadow-sm whitespace-nowrap"
                >
                  {refreshing ? "Refreshing..." : "↻ Refresh"}
                </button>
                

              </div>

              {/* Transaction Table */}
              <div className="w-full overflow-x-auto">

                <table className="w-full table-fixed text-left">

                  <colgroup>
                    <col className="w-[34%]" />
                    <col className="w-[33%]" />
                    <col className="w-[33%]" />
                  </colgroup>

                  <thead>
                    <tr className="border-b-2 border-[#d9b94e] text-[#174b9b]">

                      <th className="py-3 px-1 sm:px-3 text-xs sm:text-base font-extrabold">
                        Date
                      </th>

                      <th className="py-3 px-1 sm:px-3 text-xs sm:text-base font-extrabold text-center">
                        Transaction Link
                      </th>

                      <th className="py-3 px-1 sm:px-3 text-xs sm:text-base font-extrabold text-right">
                        Amount (USDT)
                      </th>

                    </tr>
                  </thead>

                  <tbody>

                    {currentItems.length === 0 ? (

                      <tr>
                        <td
                          colSpan="3"
                          className="text-center text-[#64748b] py-8 text-sm sm:text-base"
                        >
                          Waiting for live transactions...
                        </td>
                      </tr>

                    ) : (

                      currentItems.map((tx) => (

                        <tr
                          key={`${tx.txHash}-${tx.logIndex}`}
                          className="border-b border-[#e2e8f0] hover:bg-[#f5f8ff] transition-colors"
                        >

                          <td className="py-3 px-1 sm:px-3 text-[#334155] text-xs sm:text-base font-semibold whitespace-nowrap">
                            {formatDate(tx.transactionDate)}
                          </td>

                          <td className="py-3 px-1 sm:px-3 text-center">

                            <a
                              href={
                                tx.transactionUrl ||
                                `https://bscscan.com/tx/${tx.txHash}`
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#1765c1] hover:text-[#0d3f87] underline font-bold text-xs sm:text-base whitespace-nowrap"
                            >
                              {/* <span className="sm:hidden">
                                View Tx ↗
                              </span>

                              <span className="hidden sm:inline">
                                View Transaction ↗
                              </span> */}
                              {formatTxHash(tx.txHash)} ↗
                            </a>

                          </td>

                          <td className="py-3 px-1 sm:px-3 text-right text-[#079455] font-extrabold text-xs sm:text-base whitespace-nowrap">
                            +{formatAmount(tx.amount)}
                          </td>

                        </tr>

                      ))

                    )}

                  </tbody>

                </table>

              </div>

              {/* Pagination */}
              {transactions.length > 0 && (

<div className="sticky bottom-[105px] z-30 bg-white flex flex-col sm:flex-row justify-between items-center gap-3 mt-3 mb-3 px-2 py-4 border-t border-[#e2e8f0] shadow-[0_-4px_12px_rgba(18,59,122,0.06)] rounded-b-xl">

                  <p className="text-[#64748b] text-xs sm:text-sm">
                    Showing{" "}
                    {(currentPage - 1) * itemsPerPage + 1}
                    {" "}to{" "}
                    {Math.min(
                      currentPage * itemsPerPage,
                      transactions.length
                    )}
                    {" "}of {transactions.length} entries
                  </p>

                  <div className="flex items-center gap-2">

                 <button
  disabled={currentPage === 1}
  onClick={goToPreviousPage}
  className="min-w-[85px] px-4 py-2.5 rounded-lg bg-[#edf2fa] text-[#174b9b] text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed"
>
  Previous
</button>

                    <span className="text-[#b18a13] font-bold text-sm whitespace-nowrap">
                      {currentPage} / {Math.max(totalPages, 1)}
                    </span>
<button
  disabled={currentPage >= totalPages}
  onClick={goToNextPage}
  className="min-w-[85px] px-4 py-2.5 rounded-lg bg-[#174b9b] text-white text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed"
>
  Next
</button>

                  </div>

                </div>

              )}

            </div>

          )}

        </main>

      </div>

    </div>
  );
};

export default SystemDepositHistory;
