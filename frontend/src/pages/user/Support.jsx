 


// import React, { useState, useEffect, useCallback, useMemo } from "react";
// import api from "../../api/axios";
// import { useAuth } from "../../context/AuthContext";
// import SuccessModal from "../../components/modals/SuccessModal";
// import {
//   LifeBuoy,
//   Send,
//   MessageSquare,
//   Wallet,
//   Info,
//   Clock3,
//   CheckCircle2,
//   XCircle,
//   AlertCircle,
//   RefreshCw,
//   Headphones,
//   ShieldCheck,
//   CalendarDays,
//   Ticket,
//   Sparkles,
//   Search,
//   ArrowUpRight,
//   CircleHelp,
//   Inbox,
// } from "lucide-react";

// const cn = (...classes) => classes.filter(Boolean).join(" ");

// const Support = () => {
//   const { user, token } = useAuth();

//   const [message, setMessage] = useState("");
//   const [walletAddress, setWalletAddress] = useState("");
//   const [optional, setOptional] = useState("");
//   const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });
//   const [loading, setLoading] = useState(false);
//   const [userMessages, setUserMessages] = useState([]);
//   const [fetching, setFetching] = useState(true);
//   const [filter, setFilter] = useState("all");
//   const [search, setSearch] = useState("");
//   const [showModal, setShowModal] = useState(false);
//   const [submittedMessage, setSubmittedMessage] = useState(null);

//   const fetchMessages = useCallback(async () => {
//     if (!token) {
//       setFetching(false);
//       return;
//     }

//     try {
//       setFetching(true);
//       const res = await api.get(`/support/me?t=${Date.now()}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setUserMessages(
//         Array.isArray(res.data?.supports) ? res.data.supports : []
//       );
//     } catch (err) {
//       console.error("Fetch messages error:", err);
//     } finally {
//       setFetching(false);
//     }
//   }, [token]);

//   useEffect(() => {
//     fetchMessages();
//   }, [fetchMessages]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!message.trim()) {
//       setStatusMsg({
//         type: "error",
//         text: "Please enter your message.",
//       });
//       return;
//     }

//     setLoading(true);
//     setStatusMsg({ type: "", text: "" });

//     try {
//       const payload = {
//         message: message.trim(),
//         email: user?.email || "unknown",
//         walletAddress: walletAddress.trim(),
//         optional: optional.trim(),
//       };

//       const res = await api.post("/support/create", payload, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (res.data?.success) {
//         setSubmittedMessage(payload);
//         setShowModal(true);
//         setMessage("");
//         setWalletAddress("");
//         setOptional("");
//         await fetchMessages();
//       } else {
//         setStatusMsg({
//           type: "error",
//           text:
//             res.data?.error ||
//             "Your request could not be submitted. Please try again.",
//         });
//       }
//     } catch (err) {
//       setStatusMsg({
//         type: "error",
//         text:
//           err.response?.data?.error ||
//           "Failed to send message. Please try again.",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getStatus = (value = "Pending") => {
//     const normalized = String(value).toLowerCase();

//     if (normalized === "resolved" || normalized === "closed") {
//       return {
//         label: value,
//         icon: CheckCircle2,
//         className: "bg-emerald-50 text-emerald-700 ring-emerald-200",
//         dot: "bg-emerald-500",
//       };
//     }

//     if (normalized === "rejected") {
//       return {
//         label: value,
//         icon: XCircle,
//         className: "bg-rose-50 text-rose-700 ring-rose-200",
//         dot: "bg-rose-500",
//       };
//     }

//     if (normalized === "pending") {
//       return {
//         label: value,
//         icon: Clock3,
//         className: "bg-amber-50 text-amber-700 ring-amber-200",
//         dot: "bg-amber-500",
//       };
//     }

//     return {
//       label: value,
//       icon: Clock3,
//       className: "bg-slate-100 text-slate-600 ring-slate-200",
//       dot: "bg-slate-400",
//     };
//   };

//   const formatDate = (value) => {
//     const date = new Date(value);

//     if (!value || Number.isNaN(date.getTime())) {
//       return "Date unavailable";
//     }

//     return date.toLocaleString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   const pendingCount = userMessages.filter(
//     (item) => String(item.status || "Pending").toLowerCase() === "pending"
//   ).length;

//   const resolvedCount = userMessages.filter((item) =>
//     ["resolved", "closed"].includes(
//       String(item.status || "").toLowerCase()
//     )
//   ).length;

//   const filteredMessages = useMemo(() => {
//     const term = search.trim().toLowerCase();

//     return userMessages.filter((item) => {
//       const status = String(item.status || "Pending").toLowerCase();

//       const matchesFilter =
//         filter === "all" ||
//         (filter === "pending" && status === "pending") ||
//         (filter === "resolved" &&
//           ["resolved", "closed"].includes(status)) ||
//         (filter === "rejected" && status === "rejected");

//       const matchesSearch =
//         !term ||
//         [item.message, item.walletAddress, item.optional, item.adminReply]
//           .filter(Boolean)
//           .some((value) => String(value).toLowerCase().includes(term));

//       return matchesFilter && matchesSearch;
//     });
//   }, [userMessages, filter, search]);

//   return (
//     <main className="relative mx-auto w-full max-w-[1440px] px-3 pb-10 pt-3 sm:px-5 lg:px-7">
//       <style>{`
//         .support-page {
//           color: #172b25;
//         }

//         .support-scroll {
//           scrollbar-width: thin;
//           scrollbar-color: #b8cfc2 transparent;
//         }

//         .support-scroll::-webkit-scrollbar {
//           width: 6px;
//         }

//         .support-scroll::-webkit-scrollbar-thumb {
//           background: #b8cfc2;
//           border-radius: 20px;
//         }

//         .support-field {
//           transition:
//             border-color .2s ease,
//             box-shadow .2s ease,
//             background .2s ease;
//         }

//         .support-field:focus {
//           outline: none;
//           border-color: #168653;
//           background: #fff;
//           box-shadow: 0 0 0 4px rgba(22,134,83,.10);
//         }

//         .support-card {
//           transition: transform .2s ease, box-shadow .2s ease;
//         }

//         .support-card:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 14px 34px rgba(17,54,39,.08);
//         }
//       `}</style>

//       <div className="support-page">

    

//         {/* Summary Cards */}
//         <section className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">

//           {[
//             {
//               label: "Total tickets",
//               value: userMessages.length,
//               icon: Ticket,
//               iconClass: "bg-emerald-50 text-emerald-700",
//               accent: "from-emerald-500 to-teal-400",
//             },
//             {
//               label: "Awaiting response",
//               value: pendingCount,
//               icon: Clock3,
//               iconClass: "bg-amber-50 text-amber-700",
//               accent: "from-amber-400 to-orange-300",
//             },
//             {
//               label: "Resolved tickets",
//               value: resolvedCount,
//               icon: CheckCircle2,
//               iconClass: "bg-green-50 text-green-700",
//               accent: "from-green-500 to-lime-400",
//             },
//           ].map((stat) => {
//             const Icon = stat.icon;

//             return (
//               <div
//                 key={stat.label}
//                 className="support-card relative overflow-hidden rounded-2xl border border-[#e5eee8] bg-white p-4 shadow-[0_5px_20px_rgba(17,54,39,.035)] sm:p-5"
//               >
//                 <div
//                   className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${stat.accent}`}
//                 />

//                 <div className="flex items-center justify-between gap-3">

//                   <div>
//                     <p className="text-[10px] font-extrabold uppercase tracking-[.15em] text-slate-400">
//                       {stat.label}
//                     </p>

//                     <p className="mt-2 text-3xl font-black tracking-tight text-[#17372b]">
//                       {stat.value}
//                     </p>
//                   </div>

//                   <div
//                     className={cn(
//                       "flex h-12 w-12 items-center justify-center rounded-2xl",
//                       stat.iconClass
//                     )}
//                   >
//                     <Icon size={22} />
//                   </div>

//                 </div>
//               </div>
//             );
//           })}

//         </section>

//         {/* Main Content */}
//         <section className="flex flex-col gap-5">

//           {/* Create Ticket Form */}
//           <div className="overflow-hidden rounded-[24px] border border-[#dfeae3] bg-white shadow-[0_12px_36px_rgba(17,54,39,.055)]">

//             <div className="relative overflow-hidden border-b border-[#e8f0eb] bg-gradient-to-r from-[#f2faf5] via-white to-[#f8fbf8] px-5 py-5 sm:px-7 sm:py-6">

//               <div className="absolute -right-8 -top-16 h-44 w-44 rounded-full border-[22px] border-emerald-900/[0.035]" />

//               <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

//                 <div className="flex items-center gap-3">

                 

//                   <div>
//                     <h2 className="text-lg font-black tracking-tight text-[#153b2b] sm:text-xl">
//                       Support request
//                     </h2>

//                     <p className="mt-1 text-xs text-slate-500">
//                       Share the details below. Our support team will review
//                       your request.
//                     </p>
//                   </div>

//                 </div>

//                 <div className="flex w-fit items-center gap-2 rounded-full border border-emerald-100 bg-white/90 px-3 py-2 text-[10px] font-bold text-emerald-800 shadow-sm">
//                   <span className="h-2 w-2 rounded-full bg-emerald-500" />
//                   Secure request form
//                 </div>

//               </div>
//             </div>

//             <form
//               onSubmit={handleSubmit}
//               className="grid grid-cols-1 gap-x-6 gap-y-5 p-5 sm:p-7 lg:grid-cols-2"
//             >

//               {/* Message */}
//               <div className="lg:col-span-2">

//                 <label
//                   htmlFor="support-message"
//                   className="mb-2 block text-[11px] font-extrabold uppercase tracking-[.12em] text-slate-600"
//                 >
//                   Your message <span className="text-rose-500">*</span>
//                 </label>

//                 <textarea
//                   id="support-message"
//                   value={message}
//                   onChange={(e) => setMessage(e.target.value)}
//                   placeholder="Explain the issue you are experiencing. Add relevant dates, steps, or error messages..."
//                   className="support-field min-h-[150px] w-full resize-y rounded-xl border border-slate-200 bg-[#f8faf9] px-4 py-3 text-sm leading-6 text-slate-800 placeholder:text-slate-400"
//                   rows={6}
//                   required
//                   disabled={loading}
//                   maxLength={5000}
//                 />

//                 <div className="mt-1.5 flex flex-wrap justify-between gap-2 text-[10px] text-slate-400">
//                   <span>
//                     Include the steps you took and what happened.
//                   </span>

//                   <span>{message.length}/5000</span>
//                 </div>

//               </div>

//               {/* Wallet Address */}
//               <div>

//                 <label
//                   htmlFor="support-wallet"
//                   className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[.12em] text-slate-600"
//                 >
//                   <Wallet size={13} />
//                   Wallet address

//                   <span className="font-medium normal-case tracking-normal text-slate-400">
//                     (optional)
//                   </span>
//                 </label>

//                 <input
//                   id="support-wallet"
//                   type="text"
//                   value={walletAddress}
//                   onChange={(e) => setWalletAddress(e.target.value)}
//                   placeholder="Paste your wallet address (if relevant)"
//                   disabled={loading}
//                   className="support-field h-12 w-full rounded-xl border border-slate-200 bg-[#f8faf9] px-4 text-sm text-slate-800 placeholder:text-slate-400"
//                 />

//               </div>

//               {/* Additional Information */}
//               <div>

//                 <label
//                   htmlFor="support-extra"
//                   className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[.12em] text-slate-600"
//                 >
//                   <Info size={13} />
//                   Additional information

//                   <span className="font-medium normal-case tracking-normal text-slate-400">
//                     (optional)
//                   </span>
//                 </label>

//                 <input
//                   id="support-extra"
//                   type="text"
//                   value={optional}
//                   onChange={(e) => setOptional(e.target.value)}
//                   placeholder="Add a transaction ID, reference number, or context"
//                   disabled={loading}
//                   className="support-field h-12 w-full rounded-xl border border-slate-200 bg-[#f8faf9] px-4 text-sm text-slate-800 placeholder:text-slate-400"
//                 />

//               </div>

//               {/* Error Message */}
//               {statusMsg.text && statusMsg.type === "error" && (
//                 <div
//                   role="alert"
//                   className="lg:col-span-2 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-rose-700"
//                 >
//                   <AlertCircle size={17} className="mt-0.5 shrink-0" />

//                   <p className="text-xs font-semibold leading-5">
//                     {statusMsg.text}
//                   </p>
//                 </div>
//               )}

//               {/* Submit Button */}
//               <div className="lg:col-span-2 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">

//                 <p className="max-w-xl text-[10px] leading-5 text-slate-500">
//                   By submitting, your request will be securely linked to your
//                   account. You can follow its progress and read replies in the
//                   ticket history below.
//                 </p>

//                 <button
//                   type="submit"
//                   disabled={loading || !message.trim()}
//                   className="group flex min-h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#147447] to-[#15945a] px-6 py-3 text-xs font-extrabold uppercase tracking-[.12em] text-white shadow-[0_8px_18px_rgba(20,116,71,.18)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(20,116,71,.24)] active:translate-y-0 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:bg-none disabled:text-slate-400 disabled:shadow-none sm:w-auto"
//                 >
//                   {loading ? (
//                     <RefreshCw size={17} className="animate-spin" />
//                   ) : (
//                     <Send size={16} />
//                   )}

//                   {loading ? "Sending request..." : "Send support request"}

//                   {!loading && (
//                     <ArrowUpRight
//                       size={16}
//                       className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//                     />
//                   )}
//                 </button>

//               </div>
//             </form>
//           </div>

//           {/* Ticket History - Below Create Ticket */}
//           <div className="min-w-0 overflow-hidden rounded-[22px] border border-[#e3ece6] bg-white shadow-[0_8px_30px_rgba(17,54,39,.045)]">

//             {/* History Header */}
//             <div className="border-b border-[#edf2ee] bg-[#fbfdfb] px-5 py-5 sm:px-6">

//               <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

//                 <div className="flex items-center gap-3">

//                   <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e8f5ed] text-[#168653]">
//                     <Headphones size={20} />
//                   </div>

//                   <div>
//                     <h2 className="text-base font-extrabold text-[#18382b]">
//                       Ticket history
//                     </h2>

//                     <p className="mt-1 text-[11px] text-slate-500">
//                       Updates and replies from our team
//                     </p>
//                   </div>

//                 </div>

//                 <button
//                   type="button"
//                   onClick={fetchMessages}
//                   disabled={fetching}
//                   className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-xl border border-[#dce9e0] bg-white px-3.5 text-[11px] font-bold text-[#24764c] transition hover:bg-[#f0f8f2] disabled:opacity-50 sm:self-auto"
//                 >
//                   <RefreshCw
//                     size={14}
//                     className={fetching ? "animate-spin" : ""}
//                   />
//                   Refresh
//                 </button>

//               </div>

//               {/* Search & Filters */}
//               <div className="mt-5 flex flex-col gap-3 sm:flex-row">

//                 <div className="relative min-w-0 flex-1">

//                   <Search
//                     size={15}
//                     className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//                   />

//                   <input
//                     type="search"
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                     placeholder="Search your tickets..."
//                     className="support-field h-10 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-xs text-slate-700 placeholder:text-slate-400"
//                   />

//                 </div>

//                 <div className="flex gap-1 overflow-x-auto rounded-xl bg-[#edf4ef] p-1">

//                   {[
//                     ["all", "All"],
//                     ["pending", "Pending"],
//                     ["resolved", "Resolved"],
//                     ["rejected", "Rejected"],
//                   ].map(([value, label]) => (
//                     <button
//                       key={value}
//                       type="button"
//                       onClick={() => setFilter(value)}
//                       className={cn(
//                         "shrink-0 rounded-lg px-3 py-2 text-[10px] font-bold transition",
//                         filter === value
//                           ? "bg-white text-[#176b43] shadow-sm"
//                           : "text-slate-500 hover:text-slate-800"
//                       )}
//                     >
//                       {label}
//                     </button>
//                   ))}

//                 </div>
//               </div>
//             </div>

//             {/* Ticket List */}
//             <div className="support-scroll max-h-[760px] space-y-3 overflow-y-auto p-4 sm:p-5">

//               {fetching ? (
//                 <div className="flex min-h-[260px] flex-col items-center justify-center text-center">

//                   <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
//                     <RefreshCw size={22} className="animate-spin" />
//                   </div>

//                   <p className="text-xs font-bold text-slate-600">
//                     Loading your tickets...
//                   </p>

//                   <p className="mt-1 text-[10px] text-slate-400">
//                     This will only take a moment
//                   </p>

//                 </div>
//               ) : filteredMessages.length === 0 ? (
//                 <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#dce9e0] bg-[#fbfdfb] px-5 text-center">

//                   <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eaf5ed] text-[#238052]">
//                     {userMessages.length === 0 ? (
//                       <Inbox size={25} />
//                     ) : (
//                       <Search size={24} />
//                     )}
//                   </div>

//                   <h3 className="text-sm font-extrabold text-slate-700">
//                     {userMessages.length === 0
//                       ? "No tickets yet"
//                       : "No matching tickets"}
//                   </h3>

//                   <p className="mt-1.5 max-w-[260px] text-xs leading-5 text-slate-400">
//                     {userMessages.length === 0
//                       ? "When you submit a support request, it will appear here."
//                       : "Try another search term or select a different status filter."}
//                   </p>

//                 </div>
//               ) : (
//                 filteredMessages.map((item) => {
//                   const status = getStatus(item.status || "Pending");
//                   const StatusIcon = status.icon;

//                   return (
//                     <article
//                       key={item._id}
//                       className="support-card relative overflow-hidden rounded-2xl border border-[#e6eee8] bg-white p-4 sm:p-5"
//                     >
//                       <div className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-emerald-500 to-teal-300" />

//                       <div className="flex flex-wrap items-center justify-between gap-2 pl-1">

//                         <span
//                           className={cn(
//                             "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[9px] font-extrabold uppercase tracking-[.1em] ring-1 ring-inset",
//                             status.className
//                           )}
//                         >
//                           <StatusIcon size={12} />
//                           {status.label}
//                         </span>

//                         <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-slate-400">
//                           <CalendarDays size={12} />
//                           {formatDate(item.createdAt)}
//                         </span>

//                       </div>

//                       {/* User Message */}
//                       <div className="mt-4 pl-1">

//                         <div className="mb-2 flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[.14em] text-slate-400">
//                           <MessageSquare
//                             size={13}
//                             className="text-emerald-700"
//                           />
//                           Your message
//                         </div>

//                         <p className="whitespace-pre-wrap break-words text-xs leading-6 text-slate-700 sm:text-sm">
//                           {item.message}
//                         </p>

//                       </div>

//                       {/* Extra Details */}
//                       {(item.walletAddress || item.optional) && (
//                         <div className="mt-4 grid gap-3 border-t border-slate-100 pt-3 pl-1 sm:grid-cols-2">

//                           {item.walletAddress && (
//                             <div className="flex min-w-0 items-start gap-2">

//                               <Wallet
//                                 size={13}
//                                 className="mt-0.5 shrink-0 text-emerald-700"
//                               />

//                               <div className="min-w-0">

//                                 <p className="mb-1 text-[9px] font-extrabold uppercase tracking-[.12em] text-slate-400">
//                                   Wallet address
//                                 </p>

//                                 <p className="break-all font-mono text-[10px] text-slate-600">
//                                   {item.walletAddress}
//                                 </p>

//                               </div>
//                             </div>
//                           )}

//                           {item.optional && (
//                             <div className="flex min-w-0 items-start gap-2">

//                               <Info
//                                 size={13}
//                                 className="mt-0.5 shrink-0 text-emerald-700"
//                               />

//                               <div className="min-w-0">

//                                 <p className="mb-1 text-[9px] font-extrabold uppercase tracking-[.12em] text-slate-400">
//                                   Additional information
//                                 </p>

//                                 <p className="break-words text-[10px] leading-5 text-slate-600">
//                                   {item.optional}
//                                 </p>

//                               </div>
//                             </div>
//                           )}

//                         </div>
//                       )}

//                       {/* Admin Reply */}
//                       {item.adminReply && (
//                         <div className="mt-4 rounded-xl border border-emerald-100 bg-gradient-to-br from-[#f0faf3] to-[#f8fcf8] p-4">

//                           <div className="mb-2 flex items-center gap-2">

//                             <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
//                               <CheckCircle2 size={15} />
//                             </span>

//                             <span className="text-[10px] font-extrabold uppercase tracking-[.12em] text-emerald-800">
//                               Support team reply
//                             </span>

//                           </div>

//                           <p className="whitespace-pre-wrap break-words text-xs leading-6 text-slate-700 sm:text-sm">
//                             {item.adminReply}
//                           </p>

//                         </div>
//                       )}

//                     </article>
//                   );
//                 })
//               )}

//             </div>

//             {/* Footer */}
//             {!fetching && userMessages.length > 0 && (
//               <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#edf2ee] bg-[#fbfdfb] px-5 py-3.5">

//                 <span className="text-[10px] font-semibold text-slate-500">
//                   Showing {filteredMessages.length} of {userMessages.length} tickets
//                 </span>

//                 <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-700">
//                   <CheckCircle2 size={13} />
//                   Up to date
//                 </span>

//               </div>
//             )}

//           </div>
//         </section>

//         {/* Bottom Note */}
//         <div className="mt-5 flex items-center justify-center gap-2 text-center text-[10px] text-slate-400">
//           <CircleHelp size={13} />
//           Your support journey, ticket updates, and team replies are all available here.
//         </div>

//       </div>

//       {/* Success Modal */}
//       {submittedMessage && (
//         <SuccessModal
//           isOpen={showModal}
//           onClose={() => setShowModal(false)}
//           customTitle="Support Ticket Created"
//           customMessage="Your support request has been submitted successfully. Our team has received your message and will review it. You can check the ticket history below for status updates and replies."
//         />
//       )}
//     </main>
//   );
// };

// export default Support;

 


import React, { useState, useEffect, useCallback, useMemo } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import SuccessModal from "../../components/modals/SuccessModal";
import {
  LifeBuoy,
  Send,
  MessageSquare,
  Wallet,
  Info,
  Clock3,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RefreshCw,
  Headphones,
  ShieldCheck,
  CalendarDays,
  Ticket,
  Sparkles,
  Search,
  ArrowUpRight,
  CircleHelp,
  Inbox,
} from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const Support = () => {
  const { user, token } = useAuth();

  const [message, setMessage] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
  const [optional, setOptional] = useState("");
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const [userMessages, setUserMessages] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState(null);

  const fetchMessages = useCallback(async () => {
    if (!token) {
      setFetching(false);
      return;
    }

    try {
      setFetching(true);
      const res = await api.get(`/support/me?t=${Date.now()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUserMessages(
        Array.isArray(res.data?.supports) ? res.data.supports : []
      );
    } catch (err) {
      console.error("Fetch messages error:", err);
    } finally {
      setFetching(false);
    }
  }, [token]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!message.trim()) {
      setStatusMsg({
        type: "error",
        text: "Please enter your message.",
      });
      return;
    }

    setLoading(true);
    setStatusMsg({ type: "", text: "" });

    try {
      const payload = {
        message: message.trim(),
        email: user?.email || "unknown",
        walletAddress: walletAddress.trim(),
        optional: optional.trim(),
      };

      const res = await api.post("/support/create", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data?.success) {
        setSubmittedMessage(payload);
        setShowModal(true);
        setMessage("");
        setWalletAddress("");
        setOptional("");
        await fetchMessages();
      } else {
        setStatusMsg({
          type: "error",
          text:
            res.data?.error ||
            "Your request could not be submitted. Please try again.",
        });
      }
    } catch (err) {
      setStatusMsg({
        type: "error",
        text:
          err.response?.data?.error ||
          "Failed to send message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatus = (value = "Pending") => {
    const normalized = String(value).toLowerCase();

    if (normalized === "resolved" || normalized === "closed") {
      return {
        label: value,
        icon: CheckCircle2,
        className: "bg-[#30251f] text-[#c2a98f] ring-[#6a523e]",
        dot: "bg-[#30251f]0",
      };
    }

    if (normalized === "rejected") {
      return {
        label: value,
        icon: XCircle,
        className: "bg-rose-50 text-rose-700 ring-rose-200",
        dot: "bg-rose-500",
      };
    }

    if (normalized === "pending") {
      return {
        label: value,
        icon: Clock3,
        className: "bg-amber-50 text-amber-700 ring-amber-200",
        dot: "bg-amber-500",
      };
    }

    return {
      label: value,
      icon: Clock3,
      className: "bg-[#30251f] text-[#c2b3a4] ring-slate-200",
      dot: "bg-slate-400",
    };
  };

  const formatDate = (value) => {
    const date = new Date(value);

    if (!value || Number.isNaN(date.getTime())) {
      return "Date unavailable";
    }

    return date.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const pendingCount = userMessages.filter(
    (item) => String(item.status || "Pending").toLowerCase() === "pending"
  ).length;

  const resolvedCount = userMessages.filter((item) =>
    ["resolved", "closed"].includes(
      String(item.status || "").toLowerCase()
    )
  ).length;

  const filteredMessages = useMemo(() => {
    const term = search.trim().toLowerCase();

    return userMessages.filter((item) => {
      const status = String(item.status || "Pending").toLowerCase();

      const matchesFilter =
        filter === "all" ||
        (filter === "pending" && status === "pending") ||
        (filter === "resolved" &&
          ["resolved", "closed"].includes(status)) ||
        (filter === "rejected" && status === "rejected");

      const matchesSearch =
        !term ||
        [item.message, item.walletAddress, item.optional, item.adminReply]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(term));

      return matchesFilter && matchesSearch;
    });
  }, [userMessages, filter, search]);

  return (
    <main className="support-page relative mx-auto w-full max-w-[1440px] rounded-2xl bg-[#191614] px-3 pb-10 pt-3 text-[#eee5d9] sm:px-5 lg:px-7">
      <style>{`
        .support-page {
          color: #eee5d9;
        }

        .support-scroll {
          scrollbar-width: thin;
          scrollbar-color: #6a523e transparent;
        }

        .support-scroll::-webkit-scrollbar {
          width: 6px;
        }

        .support-scroll::-webkit-scrollbar-thumb {
          background: #6a523e;
          border-radius: 20px;
        }

        .support-field {
          transition:
            border-color .2s ease,
            box-shadow .2s ease,
            background .2s ease;
        }

        .support-field:focus {
          outline: none;
          border-color: #c2a98f;
          background: #30251f;
          box-shadow: 0 0 0 4px rgba(194,169,143,.12);
        }

        .support-card {
          transition: transform .2s ease, box-shadow .2s ease;
        }

        .support-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 34px rgba(0,0,0,.22);
        }
      `}</style>

      <div className="support-page">

    

        {/* Summary Cards */}
        <section className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">

          {[
            {
              label: "Total tickets",
              value: userMessages.length,
              icon: Ticket,
              iconClass: "bg-[#30251f] text-[#c2a98f]",
              accent: "from-[#9b795b] to-[#c2a98f]",
            },
            {
              label: "Awaiting response",
              value: pendingCount,
              icon: Clock3,
              iconClass: "bg-amber-50 text-amber-700",
              accent: "from-[#9b795b] to-[#c2a98f]",
            },
            {
              label: "Resolved tickets",
              value: resolvedCount,
              icon: CheckCircle2,
              iconClass: "bg-[#30251f] text-[#c2a98f]",
              accent: "from-[#9b795b] to-[#c2a98f]",
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="support-card relative overflow-hidden rounded-2xl border border-[#4a3a30] bg-[#241e19] p-4 shadow-[0_5px_20px_rgba(17,54,39,.035)] sm:p-5"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${stat.accent}`}
                />

                <div className="flex items-center justify-between gap-3">

                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[.15em] text-[#9b8978]">
                      {stat.label}
                    </p>

                    <p className="mt-2 text-3xl font-black tracking-tight text-[#eee5d9]">
                      {stat.value}
                    </p>
                  </div>

                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-2xl",
                      stat.iconClass
                    )}
                  >
                    <Icon size={22} />
                  </div>

                </div>
              </div>
            );
          })}

        </section>

        {/* Main Content */}
        <section className="flex flex-col gap-5">

          {/* Create Ticket Form */}
          <div className="overflow-hidden rounded-[24px] border border-[#4a3a30] bg-[#241e19] shadow-[0_12px_36px_rgba(17,54,39,.055)]">

            <div className="relative overflow-hidden border-b border-[#4a3a30] bg-gradient-to-r from-[#30251f] via-white to-[#241e19] px-5 py-5 sm:px-7 sm:py-6">

              <div className="absolute -right-8 -top-16 h-44 w-44 rounded-full border-[22px] border-emerald-900/[0.035]" />

              <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div className="flex items-center gap-3">

                 

                  <div>
                    <h2 className="text-lg font-black tracking-tight text-[#eee5d9] sm:text-xl">
                      Support request
                    </h2>

                    <p className="mt-1 text-xs text-[#b69a7e]">
                      Share the details below. Our support team will review
                      your request.
                    </p>
                  </div>

                </div>

                <div className="flex w-fit items-center gap-2 rounded-full border border-[#4a3a30] bg-[#241e19]/90 px-3 py-2 text-[10px] font-bold text-[#d4bda5] shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-[#30251f]0" />
                  Secure request form
                </div>

              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-x-6 gap-y-5 p-5 sm:p-7 lg:grid-cols-2"
            >

              {/* Message */}
              <div className="lg:col-span-2">

                <label
                  htmlFor="support-message"
                  className="mb-2 block text-[11px] font-extrabold uppercase tracking-[.12em] text-[#c2b3a4]"
                >
                  Your message <span className="text-rose-500">*</span>
                </label>

                <textarea
                  id="support-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Explain the issue you are experiencing. Add relevant dates, steps, or error messages..."
                  className="support-field min-h-[150px] w-full resize-y rounded-xl border border-[#4a3a30] bg-[#191614] px-4 py-3 text-sm leading-6 text-[#eee5d9] placeholder:text-[#9b8978]"
                  rows={6}
                  required
                  disabled={loading}
                  maxLength={5000}
                />

                <div className="mt-1.5 flex flex-wrap justify-between gap-2 text-[10px] text-[#9b8978]">
                  <span>
                    Include the steps you took and what happened.
                  </span>

                  <span>{message.length}/5000</span>
                </div>

              </div>

              {/* Wallet Address */}
              <div>

                <label
                  htmlFor="support-wallet"
                  className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[.12em] text-[#c2b3a4]"
                >
                  <Wallet size={13} />
                  Wallet address

                  <span className="font-medium normal-case tracking-normal text-[#9b8978]">
                    (optional)
                  </span>
                </label>

                <input
                  id="support-wallet"
                  type="text"
                  value={walletAddress}
                  onChange={(e) => setWalletAddress(e.target.value)}
                  placeholder="Paste your wallet address (if relevant)"
                  disabled={loading}
                  className="support-field h-12 w-full rounded-xl border border-[#4a3a30] bg-[#191614] px-4 text-sm text-[#eee5d9] placeholder:text-[#9b8978]"
                />

              </div>

              {/* Additional Information */}
              <div>

                <label
                  htmlFor="support-extra"
                  className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[.12em] text-[#c2b3a4]"
                >
                  <Info size={13} />
                  Additional information

                  <span className="font-medium normal-case tracking-normal text-[#9b8978]">
                    (optional)
                  </span>
                </label>

                <input
                  id="support-extra"
                  type="text"
                  value={optional}
                  onChange={(e) => setOptional(e.target.value)}
                  placeholder="Add a transaction ID, reference number, or context"
                  disabled={loading}
                  className="support-field h-12 w-full rounded-xl border border-[#4a3a30] bg-[#191614] px-4 text-sm text-[#eee5d9] placeholder:text-[#9b8978]"
                />

              </div>

              {/* Error Message */}
              {statusMsg.text && statusMsg.type === "error" && (
                <div
                  role="alert"
                  className="lg:col-span-2 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-rose-700"
                >
                  <AlertCircle size={17} className="mt-0.5 shrink-0" />

                  <p className="text-xs font-semibold leading-5">
                    {statusMsg.text}
                  </p>
                </div>
              )}

              {/* Submit Button */}
              <div className="lg:col-span-2 flex flex-col gap-3 border-t border-[#3d3028] pt-5 sm:flex-row sm:items-center sm:justify-between">

                <p className="max-w-xl text-[10px] leading-5 text-[#b69a7e]">
                  By submitting, your request will be securely linked to your
                  account. You can follow its progress and read replies in the
                  ticket history below.
                </p>

                <button
                  type="submit"
                  disabled={loading || !message.trim()}
                  className="group flex min-h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#9b795b] to-[#b69a7e] px-6 py-3 text-xs font-extrabold uppercase tracking-[.12em] text-white shadow-[0_8px_18px_rgba(20,116,71,.18)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(20,116,71,.24)] active:translate-y-0 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:bg-none disabled:text-[#9b8978] disabled:shadow-none sm:w-auto"
                >
                  {loading ? (
                    <RefreshCw size={17} className="animate-spin" />
                  ) : (
                    <Send size={16} />
                  )}

                  {loading ? "Sending request..." : "Send support request"}

                  {!loading && (
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  )}
                </button>

              </div>
            </form>
          </div>

          {/* Ticket History - Below Create Ticket */}
          <div className="min-w-0 overflow-hidden rounded-[22px] border border-[#e3ece6] bg-[#241e19] shadow-[0_8px_30px_rgba(17,54,39,.045)]">

            {/* History Header */}
            <div className="border-b border-[#3d3028] bg-[#241e19] px-5 py-5 sm:px-6">

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#3a2d25] text-[#c2a98f]">
                    <Headphones size={20} />
                  </div>

                  <div>
                    <h2 className="text-base font-extrabold text-[#eee5d9]">
                      Ticket history
                    </h2>

                    <p className="mt-1 text-[11px] text-[#b69a7e]">
                      Updates and replies from our team
                    </p>
                  </div>

                </div>

                <button
                  type="button"
                  onClick={fetchMessages}
                  disabled={fetching}
                  className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-xl border border-[#5a4739] bg-[#241e19] px-3.5 text-[11px] font-bold text-[#c2a98f] transition hover:bg-[#30251f] disabled:opacity-50 sm:self-auto"
                >
                  <RefreshCw
                    size={14}
                    className={fetching ? "animate-spin" : ""}
                  />
                  Refresh
                </button>

              </div>

              {/* Search & Filters */}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">

                <div className="relative min-w-0 flex-1">

                  <Search
                    size={15}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9b8978]"
                  />

                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search your tickets..."
                    className="support-field h-10 w-full rounded-xl border border-[#4a3a30] bg-[#241e19] pl-10 pr-3 text-xs text-[#e1d5c8] placeholder:text-[#9b8978]"
                  />

                </div>

                <div className="flex gap-1 overflow-x-auto rounded-xl bg-[#30251f] p-1">

                  {[
                    ["all", "All"],
                    ["pending", "Pending"],
                    ["resolved", "Resolved"],
                    ["rejected", "Rejected"],
                  ].map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setFilter(value)}
                      className={cn(
                        "shrink-0 rounded-lg px-3 py-2 text-[10px] font-bold transition",
                        filter === value
                          ? "bg-[#241e19] text-[#c2a98f] shadow-sm"
                          : "text-[#b69a7e] hover:text-[#eee5d9]"
                      )}
                    >
                      {label}
                    </button>
                  ))}

                </div>
              </div>
            </div>

            {/* Ticket List */}
            <div className="support-scroll max-h-[760px] space-y-3 overflow-y-auto p-4 sm:p-5">

              {fetching ? (
                <div className="flex min-h-[260px] flex-col items-center justify-center text-center">

                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#30251f] text-[#c2a98f]">
                    <RefreshCw size={22} className="animate-spin" />
                  </div>

                  <p className="text-xs font-bold text-[#c2b3a4]">
                    Loading your tickets...
                  </p>

                  <p className="mt-1 text-[10px] text-[#9b8978]">
                    This will only take a moment
                  </p>

                </div>
              ) : filteredMessages.length === 0 ? (
                <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#5a4739] bg-[#241e19] px-5 text-center">

                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3a2d25] text-[#c2a98f]">
                    {userMessages.length === 0 ? (
                      <Inbox size={25} />
                    ) : (
                      <Search size={24} />
                    )}
                  </div>

                  <h3 className="text-sm font-extrabold text-[#e1d5c8]">
                    {userMessages.length === 0
                      ? "No tickets yet"
                      : "No matching tickets"}
                  </h3>

                  <p className="mt-1.5 max-w-[260px] text-xs leading-5 text-[#9b8978]">
                    {userMessages.length === 0
                      ? "When you submit a support request, it will appear here."
                      : "Try another search term or select a different status filter."}
                  </p>

                </div>
              ) : (
                filteredMessages.map((item) => {
                  const status = getStatus(item.status || "Pending");
                  const StatusIcon = status.icon;

                  return (
                    <article
                      key={item._id}
                      className="support-card relative overflow-hidden rounded-2xl border border-[#4a3a30] bg-[#241e19] p-4 sm:p-5"
                    >
                      <div className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#9b795b] to-[#c2a98f]" />

                      <div className="flex flex-wrap items-center justify-between gap-2 pl-1">

                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[9px] font-extrabold uppercase tracking-[.1em] ring-1 ring-inset",
                            status.className
                          )}
                        >
                          <StatusIcon size={12} />
                          {status.label}
                        </span>

                        <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-[#9b8978]">
                          <CalendarDays size={12} />
                          {formatDate(item.createdAt)}
                        </span>

                      </div>

                      {/* User Message */}
                      <div className="mt-4 pl-1">

                        <div className="mb-2 flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[.14em] text-[#9b8978]">
                          <MessageSquare
                            size={13}
                            className="text-[#c2a98f]"
                          />
                          Your message
                        </div>

                        <p className="whitespace-pre-wrap break-words text-xs leading-6 text-[#e1d5c8] sm:text-sm">
                          {item.message}
                        </p>

                      </div>

                      {/* Extra Details */}
                      {(item.walletAddress || item.optional) && (
                        <div className="mt-4 grid gap-3 border-t border-[#3d3028] pt-3 pl-1 sm:grid-cols-2">

                          {item.walletAddress && (
                            <div className="flex min-w-0 items-start gap-2">

                              <Wallet
                                size={13}
                                className="mt-0.5 shrink-0 text-[#c2a98f]"
                              />

                              <div className="min-w-0">

                                <p className="mb-1 text-[9px] font-extrabold uppercase tracking-[.12em] text-[#9b8978]">
                                  Wallet address
                                </p>

                                <p className="break-all font-mono text-[10px] text-[#c2b3a4]">
                                  {item.walletAddress}
                                </p>

                              </div>
                            </div>
                          )}

                          {item.optional && (
                            <div className="flex min-w-0 items-start gap-2">

                              <Info
                                size={13}
                                className="mt-0.5 shrink-0 text-[#c2a98f]"
                              />

                              <div className="min-w-0">

                                <p className="mb-1 text-[9px] font-extrabold uppercase tracking-[.12em] text-[#9b8978]">
                                  Additional information
                                </p>

                                <p className="break-words text-[10px] leading-5 text-[#c2b3a4]">
                                  {item.optional}
                                </p>

                              </div>
                            </div>
                          )}

                        </div>
                      )}

                      {/* Admin Reply */}
                      {item.adminReply && (
                        <div className="mt-4 rounded-xl border border-[#4a3a30] bg-gradient-to-br from-[#30251f] to-[#241e19] p-4">

                          <div className="mb-2 flex items-center gap-2">

                            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#3a2d25] text-[#c2a98f]">
                              <CheckCircle2 size={15} />
                            </span>

                            <span className="text-[10px] font-extrabold uppercase tracking-[.12em] text-[#d4bda5]">
                              Support team reply
                            </span>

                          </div>

                          <p className="whitespace-pre-wrap break-words text-xs leading-6 text-[#e1d5c8] sm:text-sm">
                            {item.adminReply}
                          </p>

                        </div>
                      )}

                    </article>
                  );
                })
              )}

            </div>

            {/* Footer */}
            {!fetching && userMessages.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#3d3028] bg-[#241e19] px-5 py-3.5">

                <span className="text-[10px] font-semibold text-[#b69a7e]">
                  Showing {filteredMessages.length} of {userMessages.length} tickets
                </span>

                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#c2a98f]">
                  <CheckCircle2 size={13} />
                  Up to date
                </span>

              </div>
            )}

          </div>
        </section>

        {/* Bottom Note */}
        <div className="mt-5 flex items-center justify-center gap-2 text-center text-[10px] text-[#9b8978]">
          <CircleHelp size={13} />
          Your support journey, ticket updates, and team replies are all available here.
        </div>

      </div>

      {/* Success Modal */}
      {submittedMessage && (
        <SuccessModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          customTitle="Support Ticket Created"
          customMessage="Your support request has been submitted successfully. Our team has received your message and will review it. You can check the ticket history below for status updates and replies."
        />
      )}
    </main>
  );
};

export default Support;