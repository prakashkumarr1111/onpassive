 



// // import React, { useState, useEffect } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import api from "../../api/axios";
// // import {
// //   ArrowLeft,
// //   Lock,
// //   User,
// //   Mail,
// //   Wallet,
// //   ShieldCheck,
// //   BadgeInfo,
// //   Settings,
// //   Clock,
// //   Send,
// //   Copy,
// //   CheckCircle2,
// //   Shield,
// //   KeyRound,
// //   History,
// //   ChevronRight
// // } from 'lucide-react';
// // import { useAuth } from '../../context/AuthContext';
// // import MessageModal from '../../components/modals/MessageModal';

// // function UserProfile() {
// //   const navigate = useNavigate();
// //   const { user } = useAuth();

// //   const [activeTab, setActiveTab] = useState('profile');

// //   const [formData, setFormData] = useState({
// //     name: user?.name || '',
// //     email: user?.email || '',
// //     mobile: user?.mobile || '',
// //     walletAddress: user?.walletAddress || '',
// //   });

// //   useEffect(() => {
// //     if (user) {
// //       setFormData({
// //         name: user.name || '',
// //         email: user.email || '',
// //         mobile: user.mobile || '',
// //         walletAddress: user.walletAddress || '',
// //       });
// //     }
// //   }, [user]);

// //   const [loginPassword, setLoginPassword] = useState('');
// //   const [newLoginPassword, setNewLoginPassword] = useState('');
// //   const [currentTxnPassword, setCurrentTxnPassword] = useState('');
// //   const [newTxnPassword, setNewTxnPassword] = useState('');

// //   const [messageModal, setMessageModal] = useState({
// //     open: false,
// //     title: '',
// //     message: '',
// //     type: 'info',
// //   });

// //   const showMessage = (title, message, type = 'info') =>
// //     setMessageModal({ open: true, title, message, type });

// //   const handleChangePassword = async type => {
// //     let payload;

// //     if (type === 'login') {
// //       if (!loginPassword || !newLoginPassword) {
// //         return showMessage(
// //           'Missing Fields',
// //           'Please enter current and new login password.',
// //           'warning'
// //         );
// //       }

// //       payload = {
// //         oldPassword: loginPassword,
// //         newPassword: newLoginPassword
// //       };
// //     } else {
// //       if (!currentTxnPassword || !newTxnPassword) {
// //         return showMessage(
// //           'Missing Fields',
// //           'Please enter current and new transaction password.',
// //           'warning'
// //         );
// //       }

// //       payload = {
// //         oldTxnPassword: currentTxnPassword,
// //         newTxnPassword
// //       };
// //     }

// //     try {
// //       await api.put(`/user/change-password/${user.userId}`, payload);

// //       showMessage(
// //         'Password Updated 🔐',
// //         'Your password has been changed successfully.',
// //         'success'
// //       );

// //       if (type === 'login') {
// //         setLoginPassword('');
// //         setNewLoginPassword('');
// //       } else {
// //         setCurrentTxnPassword('');
// //         setNewTxnPassword('');
// //       }
// //     } catch (err) {
// //       showMessage(
// //         'Error',
// //         err.response?.data?.message || 'Password update failed.',
// //         'error'
// //       );
// //     }
// //   };

// //   // Support email logic
// //   const supportEmail = "support@onpassiveglobal.live";

// //   const mailSubject = encodeURIComponent(
// //     `Wallet Address Update Request - User ID: ${user?.userId}`
// //   );

// //   const mailBody = encodeURIComponent(
// //     `Hello Support Team,\n\nPlease update my USDT (BEP20) wallet address.\n\nUser ID: ${user?.userId}\nRegistered Email: ${user?.email}\nNew Wallet Address: [Please paste your BEP-20 address here]\n\nThank you.`
// //   );

// //   const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

// //   const gmailWebLink =
// //     `https://mail.google.com/mail/?view=cm&fs=1&to=${supportEmail}&su=${mailSubject}&body=${mailBody}`;

// //   const mailToLink =
// //     `mailto:${supportEmail}?subject=${mailSubject}&body=${mailBody}`;

// //   const finalMailLink = isMobile ? mailToLink : gmailWebLink;

// //   const handleCopyDetails = () => {
// //     const template =
// //       `To: ${supportEmail}\nSubject: Wallet Address Update Request - User ID: ${user?.userId}\n\nHello Support Team,\n\nPlease update my USDT (BEP20) wallet address.\n\nUser ID: ${user?.userId}\nRegistered Email: ${user?.email}\nNew Wallet Address: [Please paste your BEP-20 address here]\n\nThank you.`;

// //     navigator.clipboard.writeText(template);
// //     alert("Email details copied to clipboard! You can paste this in your email app.");
// //   };

// //   if (!user) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center bg-[#f4f8f3] px-4">
// //         <div className="bg-white border border-emerald-100 rounded-2xl p-6 text-center shadow-sm">
// //           <Shield size={32} className="mx-auto text-emerald-600 mb-3" />
// //           <p className="text-sm font-bold text-slate-700">
// //             Please login first.
// //           </p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   const inputStyle =
// //     "w-full min-w-0 rounded-xl border border-emerald-100 bg-[#f8fbf7] px-4 py-3 text-sm font-semibold text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100";

// //   const labelStyle =
// //     "mb-1.5 ml-0.5 block text-[10px] font-extrabold uppercase tracking-[1.2px] text-slate-500";

// //   const tabButton = (tab, Icon, label) => (
// //     <button
// //       type="button"
// //       onClick={() => setActiveTab(tab)}
// //       className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs sm:text-sm font-extrabold transition-all duration-200 ${
// //         activeTab === tab
// //           ? 'bg-emerald-700 text-white shadow-md shadow-emerald-900/15'
// //           : 'text-slate-500 hover:bg-white hover:text-emerald-700'
// //       }`}
// //     >
// //       <Icon size={17} />
// //       <span>{label}</span>
// //       {activeTab === tab && <ChevronRight size={14} />}
// //     </button>
// //   );

// //   return (
// //     <div className="min-h-screen bg-[#f4f8f3] px-3 pb-10 pt-4 text-slate-800 sm:px-5 sm:pt-6">

// //       <style>{`
// //         .hp-profile-card {
// //           background: #ffffff;
// //           border: 1px solid #e2eee0;
// //           border-radius: 18px;
// //           box-shadow: 0 5px 18px rgba(22, 101, 52, 0.045);
// //         }

// //         .hp-gold-line {
// //           height: 3px;
// //           width: 38px;
// //           border-radius: 10px;
// //           background: #d6a83e;
// //         }

// //         .hp-input:disabled {
// //           opacity: 1;
// //           -webkit-text-fill-color: #64748b;
// //         }

// //         .hp-action {
// //           transition: all .2s ease;
// //         }

// //         .hp-action:active {
// //           transform: scale(.98);
// //         }

// //         @media (max-width: 480px) {
// //           .hp-profile-card {
// //             border-radius: 15px;
// //           }
// //         }
// //       `}</style>

// //       <div className="mx-auto w-full max-w-4xl">

// //         {/* Page Header */}
// //         <div className="mb-5 flex items-center justify-between gap-3">
// //           <div className="flex min-w-0 items-center gap-3">
// //             <button
// //               type="button"
// //               onClick={() => navigate('/dashboard')}
// //               className="hp-action flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-100 bg-white text-emerald-700 shadow-sm hover:bg-emerald-50"
// //             >
// //               <ArrowLeft size={19} />
// //             </button>

// //             <div className="min-w-0">
// //               <div className="flex items-center gap-2">
// //                 <h1 className="truncate text-lg font-black tracking-tight text-[#174b31] sm:text-2xl">
// //                   Account Settings
// //                 </h1>
// //                 <span className="hidden rounded-full border border-amber-200 bg-amber-50 px-2 py-1 text-[9px] font-black uppercase tracking-wider text-amber-700 sm:inline-flex">
// //                   Secure
// //                 </span>
// //               </div>
// //               <p className="mt-0.5 text-[11px] font-medium text-slate-500 sm:text-xs">
// //                 Manage your profile and account security
// //               </p>
// //             </div>
// //           </div>

// //           <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-600 sm:flex">
// //             <Settings size={19} />
// //           </div>
// //         </div>

// //         {/* User Information */}
// //         <div className="hp-profile-card relative mb-5 overflow-hidden p-4 sm:p-5">
// //           <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-emerald-50/80" />

// //           <div className="relative flex flex-col items-center gap-4 sm:flex-row sm:items-center">
// //             <div className="relative flex h-[66px] w-[66px] shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-[#174b31] text-2xl font-black text-white shadow-lg shadow-emerald-900/15">
// //               {user.name?.charAt(0).toUpperCase() || "U"}
// //               <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#d6a83e] text-white">
// //                 <CheckCircle2 size={11} />
// //               </span>
// //             </div>

// //             <div className="relative min-w-0 flex-1 text-center sm:text-left">
// //               <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
// //                 <h2 className="break-words text-lg font-black text-[#174b31] sm:text-xl">
// //                   {user.name}
// //                 </h2>
// //                 <span className="rounded-full border border-emerald-100 bg-emerald-50 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-emerald-700">
// //                   Member
// //                 </span>
// //               </div>

// //               <p className="mt-1 break-all text-xs font-medium text-slate-500">
// //                 {user.email}
// //               </p>

// //               <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
// //                 <div className="flex items-center gap-2 rounded-lg border border-emerald-100 bg-[#f7faf5] px-3 py-2">
// //                   <BadgeInfo size={14} className="shrink-0 text-emerald-700" />
// //                   <span className="text-[9px] font-bold uppercase text-slate-500">
// //                     User ID
// //                   </span>
// //                   <span className="break-all text-xs font-black text-[#174b31]">
// //                     {user.userId}
// //                   </span>
// //                 </div>

// //                 <div className="flex items-center gap-2 rounded-lg border border-amber-100 bg-amber-50/60 px-3 py-2">
// //                   <User size={14} className="shrink-0 text-amber-600" />
// //                   <span className="text-[9px] font-bold uppercase text-slate-500">
// //                     Sponsor
// //                   </span>
// //                   <span className="text-xs font-black text-[#174b31]">
// //                     {user.sponsorId || 'N/A'}
// //                   </span>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Tabs */}
// //         <div className="mb-5 flex gap-1.5 rounded-2xl border border-emerald-100 bg-[#eaf2e8] p-1.5">
// //           {tabButton('profile', User, 'Profile Details')}
// //           {tabButton('security', ShieldCheck, 'Security')}
// //         </div>

// //         {/* PROFILE TAB */}
// //         {activeTab === 'profile' && (
// //           <div className="hp-profile-card animate-in fade-in slide-in-from-bottom-2 duration-300 p-4 sm:p-5">

// //             <div className="mb-5 flex items-center gap-3">
// //               <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
// //                 <User size={19} />
// //               </div>
// //               <div>
// //                 <h3 className="text-sm font-black text-[#174b31]">
// //                   Personal Information
// //                 </h3>
// //                 <p className="text-[11px] font-medium text-slate-500">
// //                   Your registered account details
// //                 </p>
// //               </div>
// //             </div>

// //             <div className="hp-gold-line mb-5" />

// //             {/* Personal Details */}
// //             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
// //               <div className="min-w-0">
// //                 <label className={labelStyle}>Full Name</label>
// //                 <div className="relative">
// //                   <User
// //                     size={16}
// //                     className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-700"
// //                   />
// //                   <input
// //                     name="name"
// //                     value={formData.name}
// //                     readOnly
// //                     disabled
// //                     className={`${inputStyle} hp-input pl-10`}
// //                   />
// //                   <Lock
// //                     size={13}
// //                     className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
// //                   />
// //                 </div>
// //               </div>

// //               <div className="min-w-0">
// //                 <label className={labelStyle}>Email Address</label>
// //                 <div className="relative">
// //                   <Mail
// //                     size={16}
// //                     className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-700"
// //                   />
// //                   <input
// //                     name="email"
// //                     value={formData.email}
// //                     readOnly
// //                     disabled
// //                     className={`${inputStyle} hp-input pl-10`}
// //                   />
// //                   <Lock
// //                     size={13}
// //                     className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
// //                   />
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Wallet Address */}
// //             <div className="mt-5 border-t border-emerald-50 pt-5">
// //               <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
// //                 <label className="text-[10px] font-black uppercase tracking-[1.2px] text-emerald-800">
// //                   USDT Wallet Address (BEP20)
// //                 </label>
// //                 <span className="rounded-full border border-emerald-100 bg-emerald-50 px-2 py-1 text-[9px] font-extrabold text-emerald-700">
// //                   {formData.walletAddress ? 'ADDRESS ADDED' : 'NOT ADDED'}
// //                 </span>
// //               </div>

// //               <div className="relative">
// //                 <Wallet
// //                   size={17}
// //                   className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-700"
// //                 />
// //                 <input
// //                   name="walletAddress"
// //                   value={formData.walletAddress || ''}
// //                   readOnly
// //                   disabled
// //                   placeholder="Not Updated Yet"
// //                   className={`${inputStyle} hp-input pl-10 font-mono text-xs`}
// //                 />
// //                 <Lock
// //                   size={13}
// //                   className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
// //                 />
// //               </div>

// //               {/* Wallet Request */}
// //               {!formData.walletAddress && (
// //                 <div className="mt-4 overflow-hidden rounded-xl border border-amber-200 bg-[#fffdf6]">
// //                   <div className="flex items-center gap-2 border-b border-amber-100 bg-amber-50/70 px-4 py-3">
// //                     <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-amber-600 shadow-sm">
// //                       <BadgeInfo size={17} />
// //                     </div>
// //                     <div>
// //                       <h4 className="text-xs font-black text-[#795516]">
// //                         Wallet Update Request
// //                       </h4>
// //                       <p className="text-[10px] font-medium text-amber-700">
// //                         Contact our support team
// //                       </p>
// //                     </div>
// //                   </div>

// //                   <div className="p-4">
// //                     <p className="text-xs font-medium leading-relaxed text-slate-600">
// //                       To update your USDT (BEP-20) wallet address, please send
// //                       an email to our support team from your registered email ID.
// //                       Your address will be updated within{' '}
// //                       <strong className="font-black text-emerald-800">
// //                         24 to 48 hours
// //                       </strong>.
// //                     </p>

// //                     <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
// //                       <a
// //                         href={finalMailLink}
// //                         target={!isMobile ? "_blank" : "_self"}
// //                         rel="noopener noreferrer"
// //                         className="hp-action inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-xs font-black uppercase tracking-wide text-white shadow-sm hover:bg-emerald-800"
// //                       >
// //                         <Send size={15} />
// //                         Open Mail App
// //                       </a>

// //                       <button
// //                         type="button"
// //                         onClick={handleCopyDetails}
// //                         className="hp-action inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-amber-200 bg-white px-4 py-3 text-xs font-black uppercase tracking-wide text-[#8a651c] hover:bg-amber-50"
// //                       >
// //                         <Copy size={15} />
// //                         Copy Details
// //                       </button>
// //                     </div>
// //                   </div>
// //                 </div>
// //               )}
// //             </div>

// //             {/* Wallet History */}
// //             {user.walletAddressHistory &&
// //               user.walletAddressHistory.length > 0 && (
// //                 <div className="mt-5 border-t border-emerald-50 pt-5">
// //                   <div className="mb-3 flex items-center gap-2">
// //                     <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
// //                       <History size={16} />
// //                     </div>
// //                     <div>
// //                       <h4 className="text-xs font-black text-[#174b31]">
// //                         Previous Wallet Addresses
// //                       </h4>
// //                       <p className="text-[10px] font-medium text-slate-500">
// //                         Your wallet address change history
// //                       </p>
// //                     </div>
// //                   </div>

// //                   <div className="space-y-2">
// //                     {[...user.walletAddressHistory].reverse().map((history, idx) => (
// //                       <div
// //                         key={idx}
// //                         className="flex min-w-0 flex-col gap-2 rounded-xl border border-emerald-100 bg-[#f8fbf7] p-3 sm:flex-row sm:items-center sm:justify-between"
// //                       >
// //                         <span className="break-all font-mono text-[11px] font-semibold text-slate-600">
// //                           {history.address}
// //                         </span>
// //                         <span className="flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-amber-100 bg-amber-50 px-2.5 py-1.5 text-[10px] font-bold text-amber-700 sm:self-center">
// //                           <Clock size={12} />
// //                           {new Date(history.changedAt).toLocaleDateString()}
// //                         </span>
// //                       </div>
// //                     ))}
// //                   </div>
// //                 </div>
// //               )}
// //           </div>
// //         )}

// //         {/* SECURITY TAB */}
// //         {activeTab === 'security' && (
// //           <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">

// //             {/* Login Password */}
// //             <div className="hp-profile-card overflow-hidden p-4 sm:p-5">
// //               <div className="mb-4 flex items-center gap-3">
// //                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
// //                   <ShieldCheck size={20} />
// //                 </div>
// //                 <div className="min-w-0 flex-1">
// //                   <h3 className="text-sm font-black text-[#174b31]">
// //                     Change Login Password
// //                   </h3>
// //                   <p className="text-[11px] font-medium text-slate-500">
// //                     Update your account login credentials
// //                   </p>
// //                 </div>
// //                 <span className="hidden rounded-lg bg-emerald-50 px-2 py-1 text-[9px] font-black uppercase text-emerald-700 sm:block">
// //                   Login
// //                 </span>
// //               </div>

// //               <div className="hp-gold-line mb-4" />

// //               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
// //                 <div>
// //                   <label className={labelStyle}>Current Password</label>
// //                   <div className="relative">
// //                     <KeyRound
// //                       size={15}
// //                       className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-700"
// //                     />
// //                     <input
// //                       type="password"
// //                       placeholder="Enter current password"
// //                       value={loginPassword}
// //                       onChange={e => setLoginPassword(e.target.value)}
// //                       className={`${inputStyle} pl-10`}
// //                     />
// //                   </div>
// //                 </div>

// //                 <div>
// //                   <label className={labelStyle}>New Password</label>
// //                   <div className="relative">
// //                     <Lock
// //                       size={15}
// //                       className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-700"
// //                     />
// //                     <input
// //                       type="password"
// //                       placeholder="Enter new password"
// //                       value={newLoginPassword}
// //                       onChange={e => setNewLoginPassword(e.target.value)}
// //                       className={`${inputStyle} pl-10`}
// //                     />
// //                   </div>
// //                 </div>
// //               </div>

// //               <button
// //                 type="button"
// //                 onClick={() => handleChangePassword('login')}
// //                 className="hp-action mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-xs font-black uppercase tracking-wider text-white shadow-sm shadow-emerald-900/10 hover:bg-emerald-800"
// //               >
// //                 <ShieldCheck size={16} />
// //                 Update Login Password
// //               </button>
// //             </div>

// //             {/* Transaction Password */}
// //             <div className="hp-profile-card overflow-hidden p-4 sm:p-5">
// //               <div className="mb-4 flex items-center gap-3">
// //                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
// //                   <Lock size={20} />
// //                 </div>
// //                 <div className="min-w-0 flex-1">
// //                   <h3 className="text-sm font-black text-[#174b31]">
// //                     Change Transaction Password
// //                   </h3>
// //                   <p className="text-[11px] font-medium text-slate-500">
// //                     Protect your transaction activities
// //                   </p>
// //                 </div>
// //                 <span className="hidden rounded-lg bg-amber-50 px-2 py-1 text-[9px] font-black uppercase text-amber-700 sm:block">
// //                   Transaction
// //                 </span>
// //               </div>

// //               <div className="hp-gold-line mb-4" />

// //               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
// //                 <div>
// //                   <label className={labelStyle}>Current Transaction Password</label>
// //                   <div className="relative">
// //                     <KeyRound
// //                       size={15}
// //                       className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-600"
// //                     />
// //                     <input
// //                       type="password"
// //                       placeholder="Enter current password"
// //                       value={currentTxnPassword}
// //                       onChange={e => setCurrentTxnPassword(e.target.value)}
// //                       className={`${inputStyle} pl-10`}
// //                     />
// //                   </div>
// //                 </div>

// //                 <div>
// //                   <label className={labelStyle}>New Transaction Password</label>
// //                   <div className="relative">
// //                     <Lock
// //                       size={15}
// //                       className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-600"
// //                     />
// //                     <input
// //                       type="password"
// //                       placeholder="Enter new password"
// //                       value={newTxnPassword}
// //                       onChange={e => setNewTxnPassword(e.target.value)}
// //                       className={`${inputStyle} pl-10`}
// //                     />
// //                   </div>
// //                 </div>
// //               </div>

// //               <button
// //                 type="button"
// //                 onClick={() => handleChangePassword('txn')}
// //                 className="hp-action mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-black uppercase tracking-wider text-[#8a651c] hover:bg-[#d6a83e] hover:text-white"
// //               >
// //                 <Lock size={16} />
// //                 Update Transaction Password
// //               </button>
// //             </div>

// //             {/* Security Note */}
// //             <div className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 p-3.5">
// //               <Shield size={17} className="mt-0.5 shrink-0 text-emerald-700" />
// //               <p className="text-[11px] font-medium leading-relaxed text-emerald-900">
// //                 <strong className="font-black">Security Tip:</strong> Keep your
// //                 login and transaction passwords private. Never share your
// //                 passwords or account credentials with anyone.
// //               </p>
// //             </div>
// //           </div>
// //         )}

// //       </div>

// //       {/* Existing Message Modal */}
// //       <MessageModal
// //         isOpen={messageModal.open}
// //         onClose={() => setMessageModal({ ...messageModal, open: false })}
// //         title={messageModal.title}
// //         message={messageModal.message}
// //         type={messageModal.type}
// //         zIndex={11000}
// //       />

// //     </div>
// //   );
// // }

// // export default UserProfile;



 



// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import api from "../../api/axios";
// import {
//   ArrowLeft,
//   Lock,
//   User,
//   Mail,
//   Wallet,
//   ShieldCheck,
//   BadgeInfo,
//   Settings,
//   Clock,
//   Send,
//   Copy,
//   CheckCircle2,
//   Shield,
//   KeyRound,
//   History,
//   ChevronRight
// } from 'lucide-react';
// import { useAuth } from '../../context/AuthContext';
// import MessageModal from '../../components/modals/MessageModal';

// function UserProfile() {
//   const navigate = useNavigate();
//   const { user } = useAuth();

//   const [activeTab, setActiveTab] = useState('profile');

//   const [formData, setFormData] = useState({
//     name: user?.name || '',
//     email: user?.email || '',
//     mobile: user?.mobile || '',
//     walletAddress: user?.walletAddress || '',
//   });

//   useEffect(() => {
//     if (user) {
//       setFormData({
//         name: user.name || '',
//         email: user.email || '',
//         mobile: user.mobile || '',
//         walletAddress: user.walletAddress || '',
//       });
//     }
//   }, [user]);

//   const [loginPassword, setLoginPassword] = useState('');
//   const [newLoginPassword, setNewLoginPassword] = useState('');
//   const [currentTxnPassword, setCurrentTxnPassword] = useState('');
//   const [newTxnPassword, setNewTxnPassword] = useState('');

//   const [messageModal, setMessageModal] = useState({
//     open: false,
//     title: '',
//     message: '',
//     type: 'info',
//   });

//   const showMessage = (title, message, type = 'info') =>
//     setMessageModal({ open: true, title, message, type });

//   const handleChangePassword = async type => {
//     let payload;

//     if (type === 'login') {
//       if (!loginPassword || !newLoginPassword) {
//         return showMessage(
//           'Missing Fields',
//           'Please enter current and new login password.',
//           'warning'
//         );
//       }

//       payload = {
//         oldPassword: loginPassword,
//         newPassword: newLoginPassword
//       };
//     } else {
//       if (!currentTxnPassword || !newTxnPassword) {
//         return showMessage(
//           'Missing Fields',
//           'Please enter current and new transaction password.',
//           'warning'
//         );
//       }

//       payload = {
//         oldTxnPassword: currentTxnPassword,
//         newTxnPassword
//       };
//     }

//     try {
//       await api.put(`/user/change-password/${user.userId}`, payload);

//       showMessage(
//         'Password Updated 🔐',
//         'Your password has been changed successfully.',
//         'success'
//       );

//       if (type === 'login') {
//         setLoginPassword('');
//         setNewLoginPassword('');
//       } else {
//         setCurrentTxnPassword('');
//         setNewTxnPassword('');
//       }
//     } catch (err) {
//       showMessage(
//         'Error',
//         err.response?.data?.message || 'Password update failed.',
//         'error'
//       );
//     }
//   };

//   // Support email logic
//   const supportEmail = "support@onpassiveglobal.live";

//   const mailSubject = encodeURIComponent(
//     `Wallet Address Update Request - User ID: ${user?.userId}`
//   );

//   const mailBody = encodeURIComponent(
//     `Hello Support Team,\n\nPlease update my USDT (BEP20) wallet address.\n\nUser ID: ${user?.userId}\nRegistered Email: ${user?.email}\nNew Wallet Address: [Please paste your BEP-20 address here]\n\nThank you.`
//   );

//   const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

//   const gmailWebLink =
//     `https://mail.google.com/mail/?view=cm&fs=1&to=${supportEmail}&su=${mailSubject}&body=${mailBody}`;

//   const mailToLink =
//     `mailto:${supportEmail}?subject=${mailSubject}&body=${mailBody}`;

//   const finalMailLink = isMobile ? mailToLink : gmailWebLink;

//   const handleCopyDetails = () => {
//     const template =
//       `To: ${supportEmail}\nSubject: Wallet Address Update Request - User ID: ${user?.userId}\n\nHello Support Team,\n\nPlease update my USDT (BEP20) wallet address.\n\nUser ID: ${user?.userId}\nRegistered Email: ${user?.email}\nNew Wallet Address: [Please paste your BEP-20 address here]\n\nThank you.`;

//     navigator.clipboard.writeText(template);
//     alert("Email details copied to clipboard! You can paste this in your email app.");
//   };

//   if (!user) {
//     return (
//       <div className="op-profile-page">
//         <div className="op-empty-card">
//           <Shield size={32} />
//           <p>Please login first.</p>
//         </div>
//       </div>
//     );
//   }

//   const profileValue = (value, fallback = 'Not Available') =>
//     value !== undefined && value !== null && String(value).trim() !== ''
//       ? value
//       : fallback;

//   const joinDate = user.joinDate
//     ? new Date(user.joinDate).toLocaleDateString('en-GB', {
//         day: '2-digit', month: 'short', year: 'numeric'
//       })
//     : 'Not Available';

//   const activationStatus = profileValue(
//     user.activationStatus || user.status,
//     'INACTIVE'
//   );

//   const detailItems = [
//     { label: 'Member ID', value: user.userId, icon: BadgeInfo, tone: 'blue' },
//     { label: 'Username', value: user.name, icon: User, tone: 'gold' },
//     { label: 'Email Address', value: user.email, icon: Mail, tone: 'blue' },
//     { label: 'Country', value: user.country ? `In ${user.country}` : 'Not Available', icon: History, tone: 'gold' },
//     { label: 'Mobile Number', value: user.mobile, icon: Send, tone: 'gold' },
//     { label: 'Timezone', value: user.timezone || 'Asia/Kolkata (IST)', icon: Clock, tone: 'blue' },
//     { label: 'ID Activation Source', value: user.activationSource || 'Not Activated Yet', icon: ShieldCheck, tone: 'blue' }
//   ];

//   const InfoTile = ({ item }) => {
//     const Icon = item.icon;
//     return (
//       <div className="op-info-tile">
//         <span className={`op-info-icon ${item.tone}`}><Icon size={17} /></span>
//         <div className="op-info-copy">
//           <span className="op-info-label">{item.label}</span>
//           <strong>{profileValue(item.value)}</strong>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="op-profile-page">
//       <style>{`
//         .op-profile-page {
//           --op-navy:#082d75;
//           --op-blue:#0755c8;
//           --op-blue2:#1768c9;
//           --op-gold:#e8ad16;
//           --op-gold2:#ffd45b;
//           --op-ink:#102e63;
//           --op-muted:#647894;
//           min-height:100vh;
//           padding:clamp(16px,3vw,34px);
//           color:#eaf2ff;
//           background:
//             radial-gradient(ellipse at 8% 5%,#1768c91c,transparent 32%),
//             radial-gradient(ellipse at 92% 92%,#e8ad1612,transparent 28%),
//             linear-gradient(145deg,#061a39,#082b61 55%,#04152f);
//           font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;
//         }
//         .op-profile-page * { box-sizing:border-box; }
//         .op-profile-page button,.op-profile-page input { font:inherit; }
//         .op-profile-wrap { width:min(1120px,100%);margin:0 auto; }
//         .op-panel {
//           position:relative;overflow:hidden;
//           border:1px solid #d9ad3c88;border-radius:20px;
//           background:linear-gradient(145deg,#103b70,#0a2d57 70%,#08264d);
//           box-shadow:0 15px 38px #0004,inset 0 1px 0 #ffffff16;
//         }
//         .op-panel:before {
//           content:"";position:absolute;top:0;left:8%;width:84%;height:1px;
//           background:linear-gradient(90deg,transparent,#ffdf7a,transparent);
//           pointer-events:none;
//         }
//         .op-page-head {
//           padding:clamp(20px,3vw,30px);
//           display:flex;align-items:center;justify-content:space-between;gap:16px;
//           margin-bottom:20px;
//         }
//         .op-head-kicker {
//           display:inline-flex;align-items:center;gap:7px;
//           color:#ffda75;font-size:9px;font-weight:900;letter-spacing:1.5px;
//           text-transform:uppercase;margin-bottom:9px;
//         }
//         .op-page-title { margin:0;color:#fff;font-size:clamp(23px,3vw,31px);font-weight:950;letter-spacing:-.8px; }
//         .op-page-title span { color:var(--op-gold2); }
//         .op-page-sub { margin:7px 0 0;color:#b8cbe4;font-size:11px;letter-spacing:.35px; }
//         .op-status {
//           flex-shrink:0;display:flex;align-items:center;gap:8px;
//           padding:10px 13px;border:1px solid #d9ad3c70;border-radius:12px;
//           background:#061e3b;color:#ffdc79;font-size:9px;font-weight:900;letter-spacing:.7px;
//         }
//         .op-status-dot { width:7px;height:7px;border-radius:50%;background:#18c78a;box-shadow:0 0 9px #18c78a; }
//         .op-layout { display:grid;grid-template-columns:235px minmax(0,1fr);gap:18px;align-items:start; }
//         .op-identity { padding:22px 17px; }
//         .op-avatar-wrap { display:flex;justify-content:center;position:relative;margin:0 auto 13px; }
//         .op-avatar {
//           width:76px;height:76px;display:grid;place-items:center;
//           border:1px solid #ffdf7a;border-radius:19px;
//           background:linear-gradient(145deg,#fff1b5,#e8ad16 48%,#0755c8);
//           color:#082d75;font-size:31px;font-weight:950;
//           box-shadow:0 8px 22px #0004;
//         }
//         .op-avatar-check {
//           position:absolute;right:calc(50% - 43px);bottom:-4px;
//           width:23px;height:23px;display:grid;place-items:center;
//           border:2px solid #103b70;border-radius:8px;background:#18bd83;color:#052b4d;
//         }
//         .op-identity-name { margin:0;text-align:center;color:#fff;font-size:18px;font-weight:950;text-transform:uppercase; }
//         .op-id-chip {
//           width:max-content;max-width:100%;margin:10px auto 18px;padding:6px 11px;
//           border:1px solid #e8ad1670;border-radius:30px;background:#0755c833;
//           color:#ffdc79;font-family:ui-monospace,monospace;font-size:10px;font-weight:800;
//         }
//         .op-mini-list { display:grid;gap:8px; }
//         .op-mini-row {
//           min-width:0;display:flex;align-items:center;justify-content:space-between;gap:8px;
//           padding:10px;border:1px solid #ffffff12;border-radius:9px;background:#061e39;
//         }
//         .op-mini-label { color:#9db3cf;font-size:9px;font-weight:800;text-transform:uppercase; }
//         .op-mini-value { max-width:58%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#fff;font-size:9px;font-weight:850;text-align:right; }
//         .op-pill { padding:4px 7px;border-radius:5px;font-size:8px;font-weight:950;text-transform:uppercase; }
//         .op-pill.good { color:#7bf0c2;background:#0b755a55; }
//         .op-pill.warn { color:#ffd2a0;background:#99532866; }
//         .op-content { display:grid;gap:18px;min-width:0; }
//         .op-section-head {
//           display:flex;align-items:center;justify-content:space-between;gap:12px;
//           padding:15px 17px;border-bottom:1px solid #ffffff17;
//         }
//         .op-section-title {
//           display:flex;align-items:center;gap:9px;margin:0;
//           color:#f5f8ff;font-size:12px;font-weight:950;letter-spacing:.8px;text-transform:uppercase;
//         }
//         .op-section-title svg { color:#ffda75; }
//         .op-section-body { padding:16px; }
//         .op-info-grid { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px; }
//         .op-info-tile {
//           min-width:0;min-height:65px;display:flex;align-items:center;gap:11px;
//           padding:11px;border:1px solid #ffffff16;border-radius:11px;background:#061e39;
//         }
//         .op-info-icon {
//           width:34px;height:34px;flex-shrink:0;display:grid;place-items:center;
//           border:1px solid #ffffff20;border-radius:9px;background:#0b385e;color:#dbeaff;
//         }
//         .op-info-icon.gold { color:#ffda75;border-color:#b68b2d55;background:#5b481d44; }
//         .op-info-icon.blue { color:#72c8ff;border-color:#2472aa66;background:#0755c833; }
//         .op-info-copy { min-width:0;display:grid;gap:4px; }
//         .op-info-label { color:#8fa8c6;font-size:8px;font-weight:900;letter-spacing:.8px;text-transform:uppercase; }
//         .op-info-copy strong { overflow-wrap:anywhere;color:#fff;font-size:11px;font-weight:850; }
//         .op-notice {
//           margin-bottom:14px;padding:13px 14px;border:1px solid #d5a72f66;
//           border-radius:10px;background:#8b6b1e2b;color:#ffdf8b;
//           font-size:10px;line-height:1.7;font-weight:650;
//         }
//         .op-network {
//           display:flex;align-items:center;justify-content:space-between;gap:12px;
//           margin-bottom:13px;padding:12px;border:1px solid #ffffff16;
//           border-radius:10px;background:#061e39;
//         }
//         .op-network small { display:block;margin-bottom:4px;color:#8fa8c6;font-size:8px;font-weight:900;letter-spacing:.8px; }
//         .op-network strong { color:#ffda75;font-size:11px; }
//         .op-network-badge { padding:5px 8px;border-radius:6px;background:#075c57;color:#7cf0d0;font-size:8px;font-weight:950; }
//         .op-field-label { display:block;margin:0 0 7px;color:#a9bed8;font-size:9px;font-weight:900;letter-spacing:.8px;text-transform:uppercase; }
//         .op-input {
//           width:100%;min-width:0;height:43px;padding:0 12px;
//           border:1px solid #28618a;border-radius:9px;outline:none;
//           background:#061e39;color:#fff;font-size:11px;
//         }
//         .op-input:focus { border-color:#e8ad16;box-shadow:0 0 0 3px #e8ad161c; }
//         .op-input:disabled { opacity:.75;color:#c2d1e4; }
//         .op-actions { display:flex;flex-wrap:wrap;gap:9px;margin-top:13px; }
//         .op-btn {
//           min-height:42px;display:inline-flex;align-items:center;justify-content:center;gap:8px;
//           padding:10px 15px;border:1px solid #ffda75;border-radius:9px;
//           background:linear-gradient(105deg,#0755c8,#1768c9);color:#fff;
//           font-size:9px;font-weight:950;letter-spacing:.6px;text-transform:uppercase;cursor:pointer;
//           transition:transform .18s,filter .18s;
//         }
//         .op-btn:hover { transform:translateY(-1px);filter:brightness(1.1); }
//         .op-btn.secondary { border-color:#d5a72f66;background:#102f56;color:#ffda75; }
//         .op-tabs {
//           display:flex;gap:7px;padding:6px;margin-bottom:18px;
//           border:1px solid #d9ad3c55;border-radius:13px;background:#061e39;
//         }
//         .op-tab {
//           flex:1;min-height:42px;display:flex;align-items:center;justify-content:center;gap:8px;
//           border:1px solid transparent;border-radius:9px;background:transparent;
//           color:#a9bed8;font-size:10px;font-weight:900;cursor:pointer;
//         }
//         .op-tab.active {
//           border-color:#e8ad1680;background:linear-gradient(105deg,#0755c8,#174f9a);
//           color:#fff;box-shadow:0 5px 14px #0003;
//         }
//         .op-security-grid { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px; }
//         .op-security-card { padding:16px;border:1px solid #ffffff18;border-radius:13px;background:#08284e; }
//         .op-security-card h3 { margin:0;color:#fff;font-size:13px;font-weight:950; }
//         .op-security-card p { margin:5px 0 14px;color:#9eb4cf;font-size:10px;line-height:1.5; }
//         .op-security-card .op-field { margin-bottom:11px; }
//         .op-security-note {
//           margin-top:14px;padding:12px;border:1px solid #d9ad3c55;border-radius:10px;
//           background:#8b6b1e20;color:#dce8f8;font-size:10px;line-height:1.7;
//         }
//         .op-empty-card {
//           width:min(420px,100%);margin:15vh auto;padding:35px;text-align:center;
//           border:1px solid #d9ad3c77;border-radius:18px;background:#103b70;color:#fff;
//         }
//         .op-empty-card svg { color:#ffda75; }
//         @media(max-width:720px) {
//           .op-layout { grid-template-columns:1fr; }
//           .op-identity { display:grid;grid-template-columns:75px minmax(0,1fr);column-gap:14px;align-items:center; }
//           .op-avatar-wrap { grid-row:1 / span 3;margin:0; }
//           .op-identity-name,.op-id-chip { margin-left:0;margin-right:0;text-align:left; }
//           .op-id-chip { margin-top:5px;margin-bottom:0; }
//           .op-mini-list { grid-column:1 / -1;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:16px; }
//         }
//         @media(max-width:520px) {
//           .op-profile-page { padding:12px; }
//           .op-page-head { align-items:flex-start;flex-direction:column; }
//           .op-status { align-self:flex-start; }
//           .op-info-grid,.op-security-grid { grid-template-columns:1fr; }
//           .op-mini-list { grid-template-columns:1fr 1fr; }
//           .op-section-body { padding:12px; }
//           .op-tab { font-size:9px;gap:5px; }
//           .op-actions .op-btn { width:100%; }
//         }
//       `}</style>

//       <div className="op-profile-wrap">
//         <header className="op-panel op-page-head">
//           <div>
//             <div className="op-head-kicker"><ShieldCheck size={13} /> Investor identity protocol</div>
//             <h1 className="op-page-title">INVESTOR <span>PROFILE &amp; SETTLEMENTS</span></h1>
//             <p className="op-page-sub">Manage your verified member identity, account status and security settings.</p>
//           </div>
//           <div className="op-status"><span className="op-status-dot" /> VERIFIED MEMBER</div>
//         </header>

//         <div className="op-layout">
//           <aside className="op-panel op-identity">
//             <div className="op-avatar-wrap">
//               <div className="op-avatar">{user.name?.charAt(0).toUpperCase() || 'U'}</div>
//               <span className="op-avatar-check"><CheckCircle2 size={14} /></span>
//             </div>
//             <h2 className="op-identity-name">{user.name}</h2>
//             <div className="op-id-chip">ID: {user.userId}</div>

//             <div className="op-mini-list">
//               <div className="op-mini-row">
//                 <span className="op-mini-label">Join Date</span>
//                 <strong className="op-mini-value">{joinDate}</strong>
//               </div>
//               <div className="op-mini-row">
//                 <span className="op-mini-label">Activation</span>
//                 <span className={`op-pill ${String(activationStatus).toLowerCase() === 'active' ? 'good' : 'warn'}`}>{activationStatus}</span>
//               </div>
//               <div className="op-mini-row">
//                 <span className="op-mini-label">Activated By</span>
//                 <strong className="op-mini-value">{profileValue(user.activatedBy, 'Not Activated')}</strong>
//               </div>
//               <div className="op-mini-row">
//                 <span className="op-mini-label">Settlement</span>
//                 <strong className="op-mini-value">{profileValue(user.settlementStatus, 'Not Set')}</strong>
//               </div>
//             </div>
//           </aside>

//           <div className="op-content">
//             <section className="op-panel">
//               <div className="op-section-head">
//                 <h3 className="op-section-title"><ShieldCheck size={15} /> Account Verification Details</h3>
//               </div>
//               <div className="op-section-body">
//                 <div className="op-info-grid">
//                   {detailItems.map((item) => <InfoTile key={item.label} item={item} />)}
//                 </div>
//               </div>
//             </section>

//             <div className="op-tabs">
//               <button type="button" className={`op-tab ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
//                 <User size={15} /> Profile &amp; Wallet
//               </button>
//               <button type="button" className={`op-tab ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}>
//                 <Lock size={15} /> Security
//               </button>
//             </div>

//             {activeTab === 'profile' && (
//               <>
//                 <section className="op-panel">
//                   <div className="op-section-head">
//                     <h3 className="op-section-title"><Wallet size={15} /> Withdrawal Wallet (BEP-20 Only)</h3>
//                     <span className="op-pill warn">Required for withdrawal</span>
//                   </div>
//                   <div className="op-section-body">
//                     <div className="op-notice">
//                       <strong>IMPORTANT:</strong> Our platform settles via BEP-20 (BNB Smart Chain). To request a wallet update, contact support from your registered email address. Verify the address carefully before submitting.
//                     </div>
//                     <div className="op-network">
//                       <div>
//                         <small>REQUIRED NETWORK</small>
//                         <strong>BNB SMART CHAIN (BEP-20)</strong>
//                       </div>
//                       <span className="op-network-badge">BEP-20 ONLY</span>
//                     </div>

//                     <label className="op-field-label">BEP-20 USDT Withdrawal Address</label>
//                     <input
//                       className="op-input"
//                       value={formData.walletAddress || ''}
//                       readOnly
//                       placeholder="Wallet address not added"
//                     />

//                     {!formData.walletAddress && (
//                       <div className="op-actions">
//                         <a className="op-btn" href={finalMailLink} target={!isMobile ? '_blank' : '_self'} rel="noopener noreferrer">
//                           <Send size={14} /> Open Support Email
//                         </a>
//                         <button type="button" className="op-btn secondary" onClick={handleCopyDetails}>
//                           <Copy size={14} /> Copy Request Details
//                         </button>
//                       </div>
//                     )}

//                     {formData.walletAddress && (
//                       <div className="op-notice" style={{marginTop:13,marginBottom:0}}>
//                         Your registered withdrawal wallet is displayed above. Contact support if it needs to be changed.
//                       </div>
//                     )}

//                     {user.walletAddressHistory?.length > 0 && (
//                       <div style={{marginTop:18}}>
//                         <label className="op-field-label">Previous Wallet Addresses</label>
//                         <div style={{display:'grid',gap:8}}>
//                           {[...user.walletAddressHistory].reverse().map((history, idx) => (
//                             <div key={idx} className="op-mini-row">
//                               <span style={{overflowWrap:'anywhere',fontSize:10,color:'#dce8f8'}}>{history.address}</span>
//                               <strong className="op-mini-value">{new Date(history.changedAt).toLocaleDateString()}</strong>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 </section>

//                 <section className="op-panel">
//                   <div className="op-section-head">
//                     <h3 className="op-section-title"><User size={15} /> Personal Information</h3>
//                   </div>
//                   <div className="op-section-body">
//                     <div className="op-info-grid">
//                       <InfoTile item={{label:'Full Name',value:formData.name,icon:User,tone:'gold'}} />
//                       <InfoTile item={{label:'Registered Email',value:formData.email,icon:Mail,tone:'blue'}} />
//                       <InfoTile item={{label:'Mobile Number',value:formData.mobile,icon:Send,tone:'gold'}} />
//                       <InfoTile item={{label:'Sponsor ID',value:user.sponsorId,icon:BadgeInfo,tone:'blue'}} />
//                     </div>
//                   </div>
//                 </section>
//               </>
//             )}

//             {activeTab === 'security' && (
//               <>
//                 <section className="op-panel">
//                   <div className="op-section-head">
//                     <h3 className="op-section-title"><Lock size={15} /> Security &amp; Change Password</h3>
//                   </div>
//                   <div className="op-section-body">
//                     <div className="op-security-grid">
//                       <div className="op-security-card">
//                         <h3>Change Login Password</h3>
//                         <p>Update your account login credentials.</p>
//                         <div className="op-field">
//                           <label className="op-field-label">Current Password</label>
//                           <input type="password" className="op-input" placeholder="Enter current password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} />
//                         </div>
//                         <div className="op-field">
//                           <label className="op-field-label">New Password</label>
//                           <input type="password" className="op-input" placeholder="Enter new password" value={newLoginPassword} onChange={e => setNewLoginPassword(e.target.value)} />
//                         </div>
//                         <button type="button" className="op-btn" onClick={() => handleChangePassword('login')}>
//                           <ShieldCheck size={14} /> Update Login Password
//                         </button>
//                       </div>

//                       <div className="op-security-card">
//                         <h3>Change Transaction Password</h3>
//                         <p>Protect your transaction activities.</p>
//                         <div className="op-field">
//                           <label className="op-field-label">Current Transaction Password</label>
//                           <input type="password" className="op-input" placeholder="Enter current transaction password" value={currentTxnPassword} onChange={e => setCurrentTxnPassword(e.target.value)} />
//                         </div>
//                         <div className="op-field">
//                           <label className="op-field-label">New Transaction Password</label>
//                           <input type="password" className="op-input" placeholder="Enter new transaction password" value={newTxnPassword} onChange={e => setNewTxnPassword(e.target.value)} />
//                         </div>
//                         <button type="button" className="op-btn secondary" onClick={() => handleChangePassword('txn')}>
//                           <Lock size={14} /> Update Transaction Password
//                         </button>
//                       </div>
//                     </div>
//                     <div className="op-security-note">
//                       <strong>Security Tip:</strong> Keep your login and transaction passwords private. Never share your account credentials with anyone.
//                     </div>
//                   </div>
//                 </section>
//               </>
//             )}
//           </div>
//         </div>
//       </div>

//       <MessageModal
//         isOpen={messageModal.open}
//         onClose={() => setMessageModal({ ...messageModal, open: false })}
//         title={messageModal.title}
//         message={messageModal.message}
//         type={messageModal.type}
//         zIndex={11000}
//       />
//     </div>
//   );
// }

// export default UserProfile;



import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from "../../api/axios";
import {
  ArrowLeft,
  Lock,
  User,
  Mail,
  Wallet,
  ShieldCheck,
  BadgeInfo,
  Settings,
  Clock,
  Send,
  Copy,
  CheckCircle2,
  Shield,
  KeyRound,
  History,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import MessageModal from '../../components/modals/MessageModal';

function UserProfile() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState('profile');

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    mobile: user?.mobile || '',
    walletAddress: user?.walletAddress || '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        mobile: user.mobile || '',
        walletAddress: user.walletAddress || '',
      });
      setWalletSaved(Boolean(user.walletAddress));
    }
  }, [user]);

  const [loginPassword, setLoginPassword] = useState('');
  const [newLoginPassword, setNewLoginPassword] = useState('');
  const [currentTxnPassword, setCurrentTxnPassword] = useState('');
  const [newTxnPassword, setNewTxnPassword] = useState('');
  const [walletTxnPassword, setWalletTxnPassword] = useState('');
  const [walletSaving, setWalletSaving] = useState(false);
  const [walletSaved, setWalletSaved] = useState(Boolean(user?.walletAddress));

  const [messageModal, setMessageModal] = useState({
    open: false,
    title: '',
    message: '',
    type: 'info',
  });

  const showMessage = (title, message, type = 'info') =>
    setMessageModal({ open: true, title, message, type });

  const handleChangePassword = async type => {
    let payload;

    if (type === 'login') {
      if (!loginPassword || !newLoginPassword) {
        return showMessage(
          'Missing Fields',
          'Please enter current and new login password.',
          'warning'
        );
      }

      payload = {
        oldPassword: loginPassword,
        newPassword: newLoginPassword
      };
    } else {
      if (!currentTxnPassword || !newTxnPassword) {
        return showMessage(
          'Missing Fields',
          'Please enter current and new transaction password.',
          'warning'
        );
      }

      payload = {
        oldTxnPassword: currentTxnPassword,
        newTxnPassword
      };
    }

    try {
      await api.put(`/user/change-password/${user.userId}`, payload);

      showMessage(
        'Password Updated 🔐',
        'Your password has been changed successfully.',
        'success'
      );

      if (type === 'login') {
        setLoginPassword('');
        setNewLoginPassword('');
      } else {
        setCurrentTxnPassword('');
        setNewTxnPassword('');
      }
    } catch (err) {
      showMessage(
        'Error',
        err.response?.data?.message || 'Password update failed.',
        'error'
      );
    }
  };


  // Register the BEP-20 wallet once. The backend enforces the permanent lock.
  const handleSaveWallet = async () => {
    const wallet = String(formData.walletAddress || '').trim();

    if (!/^0x[a-fA-F0-9]{40}$/.test(wallet)) {
      return showMessage(
        'Invalid Wallet',
        'Please enter a valid BEP-20 wallet address.',
        'warning'
      );
    }

    if (!walletTxnPassword) {
      return showMessage(
        'Transaction Password Required',
        'Please enter your transaction password.',
        'warning'
      );
    }

    if (user?.walletAddress) {
      return showMessage(
        'Wallet Locked',
        'Your wallet address has already been registered and cannot be changed.',
        'warning'
      );
    }

    try {
      setWalletSaving(true);

      const response = await api.put(`/user/${user.userId}`, {
        walletAddress: wallet,
        oldTxnPassword: walletTxnPassword
      });

      const savedWallet = response.data?.user?.walletAddress || wallet;

      setFormData(prev => ({
        ...prev,
        walletAddress: savedWallet
      }));
      setWalletTxnPassword('');
      setWalletSaved(true);

      showMessage(
        'Wallet Saved Successfully',
        'Your BEP-20 withdrawal wallet is now permanently locked.',
        'success'
      );
    } catch (err) {
      showMessage(
        'Wallet Save Failed',
        err.response?.data?.message || 'Unable to save wallet address.',
        'error'
      );
    } finally {
      setWalletSaving(false);
    }
  };

  if (!user) {
    return (
      <div className="op-profile-page">
        <div className="op-empty-card">
          <Shield size={32} />
          <p>Please login first.</p>
        </div>
      </div>
    );
  }

  const walletIsLocked = Boolean(user.walletAddress || walletSaved);

  const profileValue = (value, fallback = 'Not Available') =>
    value !== undefined && value !== null && String(value).trim() !== ''
      ? value
      : fallback;

  const joinDate = user.joinDate
    ? new Date(user.joinDate).toLocaleDateString('en-GB', {
        day: '2-digit', month: 'short', year: 'numeric'
      })
    : 'Not Available';

  const activationStatus = profileValue(
    user.activationStatus || user.status,
    'INACTIVE'
  );

  const detailItems = [
    { label: 'Member ID', value: user.userId, icon: BadgeInfo, tone: 'blue' },
    { label: 'Username', value: user.name, icon: User, tone: 'gold' },
    { label: 'Email Address', value: user.email, icon: Mail, tone: 'blue' },
    { label: 'Country', value: user.country ? `In ${user.country}` : 'Not Available', icon: History, tone: 'gold' },
    { label: 'Mobile Number', value: user.mobile, icon: Send, tone: 'gold' },
    { label: 'Timezone', value: user.timezone || 'Asia/Kolkata (IST)', icon: Clock, tone: 'blue' },
    { label: 'ID Activation Source', value: user.activationSource || 'Not Activated Yet', icon: ShieldCheck, tone: 'blue' }
  ];

  const InfoTile = ({ item }) => {
    const Icon = item.icon;
    return (
      <div className="op-info-tile">
        <span className={`op-info-icon ${item.tone}`}><Icon size={17} /></span>
        <div className="op-info-copy">
          <span className="op-info-label">{item.label}</span>
          <strong>{profileValue(item.value)}</strong>
        </div>
      </div>
    );
  };

  return (
    <div className="op-profile-page">
      <style>{`
        .op-profile-page {
          --op-navy:#082d75;
          --op-blue:#0755c8;
          --op-blue2:#1768c9;
          --op-gold:#e8ad16;
          --op-gold2:#ffd45b;
          --op-ink:#102e63;
          --op-muted:#647894;
          min-height:100vh;
          padding:clamp(16px,3vw,34px);
          color:#eaf2ff;
          background:
            radial-gradient(ellipse at 8% 5%,#1768c91c,transparent 32%),
            radial-gradient(ellipse at 92% 92%,#e8ad1612,transparent 28%),
            linear-gradient(145deg,#061a39,#082b61 55%,#04152f);
          font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;
        }
        .op-profile-page * { box-sizing:border-box; }
        .op-profile-page button,.op-profile-page input { font:inherit; }
        .op-profile-wrap { width:min(1120px,100%);margin:0 auto; }
        .op-panel {
          position:relative;overflow:hidden;
          border:1px solid #d9ad3c88;border-radius:20px;
          background:linear-gradient(145deg,#103b70,#0a2d57 70%,#08264d);
          box-shadow:0 15px 38px #0004,inset 0 1px 0 #ffffff16;
        }
        .op-panel:before {
          content:"";position:absolute;top:0;left:8%;width:84%;height:1px;
          background:linear-gradient(90deg,transparent,#ffdf7a,transparent);
          pointer-events:none;
        }
        .op-page-head {
          padding:clamp(20px,3vw,30px);
          display:flex;align-items:center;justify-content:space-between;gap:16px;
          margin-bottom:20px;
        }
        .op-head-kicker {
          display:inline-flex;align-items:center;gap:7px;
          color:#ffda75;font-size:9px;font-weight:900;letter-spacing:1.5px;
          text-transform:uppercase;margin-bottom:9px;
        }
        .op-page-title { margin:0;color:#fff;font-size:clamp(23px,3vw,31px);font-weight:950;letter-spacing:-.8px; }
        .op-page-title span { color:var(--op-gold2); }
        .op-page-sub { margin:7px 0 0;color:#b8cbe4;font-size:11px;letter-spacing:.35px; }
        .op-status {
          flex-shrink:0;display:flex;align-items:center;gap:8px;
          padding:10px 13px;border:1px solid #d9ad3c70;border-radius:12px;
          background:#061e3b;color:#ffdc79;font-size:9px;font-weight:900;letter-spacing:.7px;
        }
        .op-status-dot { width:7px;height:7px;border-radius:50%;background:#18c78a;box-shadow:0 0 9px #18c78a; }
        .op-layout { display:grid;grid-template-columns:235px minmax(0,1fr);gap:18px;align-items:start; }
        .op-identity { padding:22px 17px; }
        .op-avatar-wrap { display:flex;justify-content:center;position:relative;margin:0 auto 13px; }
        .op-avatar {
          width:76px;height:76px;display:grid;place-items:center;
          border:1px solid #ffdf7a;border-radius:19px;
          background:linear-gradient(145deg,#fff1b5,#e8ad16 48%,#0755c8);
          color:#082d75;font-size:31px;font-weight:950;
          box-shadow:0 8px 22px #0004;
        }
        .op-avatar-check {
          position:absolute;right:calc(50% - 43px);bottom:-4px;
          width:23px;height:23px;display:grid;place-items:center;
          border:2px solid #103b70;border-radius:8px;background:#18bd83;color:#052b4d;
        }
        .op-identity-name { margin:0;text-align:center;color:#fff;font-size:18px;font-weight:950;text-transform:uppercase; }
        .op-id-chip {
          width:max-content;max-width:100%;margin:10px auto 18px;padding:6px 11px;
          border:1px solid #e8ad1670;border-radius:30px;background:#0755c833;
          color:#ffdc79;font-family:ui-monospace,monospace;font-size:10px;font-weight:800;
        }
        .op-mini-list { display:grid;gap:8px; }
        .op-mini-row {
          min-width:0;display:flex;align-items:center;justify-content:space-between;gap:8px;
          padding:10px;border:1px solid #ffffff12;border-radius:9px;background:#061e39;
        }
        .op-mini-label { color:#9db3cf;font-size:9px;font-weight:800;text-transform:uppercase; }
        .op-mini-value { max-width:58%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#fff;font-size:9px;font-weight:850;text-align:right; }
        .op-pill { padding:4px 7px;border-radius:5px;font-size:8px;font-weight:950;text-transform:uppercase; }
        .op-pill.good { color:#7bf0c2;background:#0b755a55; }
        .op-pill.warn { color:#ffd2a0;background:#99532866; }
        .op-content { display:grid;gap:18px;min-width:0; }
        .op-section-head {
          display:flex;align-items:center;justify-content:space-between;gap:12px;
          padding:15px 17px;border-bottom:1px solid #ffffff17;
        }
        .op-section-title {
          display:flex;align-items:center;gap:9px;margin:0;
          color:#f5f8ff;font-size:12px;font-weight:950;letter-spacing:.8px;text-transform:uppercase;
        }
        .op-section-title svg { color:#ffda75; }
        .op-section-body { padding:16px; }
        .op-info-grid { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px; }
        .op-info-tile {
          min-width:0;min-height:65px;display:flex;align-items:center;gap:11px;
          padding:11px;border:1px solid #ffffff16;border-radius:11px;background:#061e39;
        }
        .op-info-icon {
          width:34px;height:34px;flex-shrink:0;display:grid;place-items:center;
          border:1px solid #ffffff20;border-radius:9px;background:#0b385e;color:#dbeaff;
        }
        .op-info-icon.gold { color:#ffda75;border-color:#b68b2d55;background:#5b481d44; }
        .op-info-icon.blue { color:#72c8ff;border-color:#2472aa66;background:#0755c833; }
        .op-info-copy { min-width:0;display:grid;gap:4px; }
        .op-info-label { color:#8fa8c6;font-size:8px;font-weight:900;letter-spacing:.8px;text-transform:uppercase; }
        .op-info-copy strong { overflow-wrap:anywhere;color:#fff;font-size:11px;font-weight:850; }
        .op-notice {
          margin-bottom:14px;padding:13px 14px;border:1px solid #d5a72f66;
          border-radius:10px;background:#8b6b1e2b;color:#ffdf8b;
          font-size:10px;line-height:1.7;font-weight:650;
        }
        .op-network {
          display:flex;align-items:center;justify-content:space-between;gap:12px;
          margin-bottom:13px;padding:12px;border:1px solid #ffffff16;
          border-radius:10px;background:#061e39;
        }
        .op-network small { display:block;margin-bottom:4px;color:#8fa8c6;font-size:8px;font-weight:900;letter-spacing:.8px; }
        .op-network strong { color:#ffda75;font-size:11px; }
        .op-network-badge { padding:5px 8px;border-radius:6px;background:#075c57;color:#7cf0d0;font-size:8px;font-weight:950; }
        .op-field-label { display:block;margin:0 0 7px;color:#a9bed8;font-size:9px;font-weight:900;letter-spacing:.8px;text-transform:uppercase; }
        .op-input {
          width:100%;min-width:0;height:43px;padding:0 12px;
          border:1px solid #28618a;border-radius:9px;outline:none;
          background:#061e39;color:#fff;font-size:11px;
        }
        .op-input:focus { border-color:#e8ad16;box-shadow:0 0 0 3px #e8ad161c; }
        .op-input:disabled { opacity:.75;color:#c2d1e4; }
        .op-actions { display:flex;flex-wrap:wrap;gap:9px;margin-top:13px; }
        .op-btn {
          min-height:42px;display:inline-flex;align-items:center;justify-content:center;gap:8px;
          padding:10px 15px;border:1px solid #ffda75;border-radius:9px;
          background:linear-gradient(105deg,#0755c8,#1768c9);color:#fff;
          font-size:9px;font-weight:950;letter-spacing:.6px;text-transform:uppercase;cursor:pointer;
          transition:transform .18s,filter .18s;
        }
        .op-btn:hover { transform:translateY(-1px);filter:brightness(1.1); }
        .op-btn:disabled { opacity:.6;cursor:not-allowed;transform:none;filter:none; }
        .op-btn.secondary { border-color:#d5a72f66;background:#102f56;color:#ffda75; }
        .op-tabs {
          display:flex;gap:7px;padding:6px;margin-bottom:18px;
          border:1px solid #d9ad3c55;border-radius:13px;background:#061e39;
        }
        .op-tab {
          flex:1;min-height:42px;display:flex;align-items:center;justify-content:center;gap:8px;
          border:1px solid transparent;border-radius:9px;background:transparent;
          color:#a9bed8;font-size:10px;font-weight:900;cursor:pointer;
        }
        .op-tab.active {
          border-color:#e8ad1680;background:linear-gradient(105deg,#0755c8,#174f9a);
          color:#fff;box-shadow:0 5px 14px #0003;
        }
        .op-security-grid { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px; }
        .op-security-card { padding:16px;border:1px solid #ffffff18;border-radius:13px;background:#08284e; }
        .op-security-card h3 { margin:0;color:#fff;font-size:13px;font-weight:950; }
        .op-security-card p { margin:5px 0 14px;color:#9eb4cf;font-size:10px;line-height:1.5; }
        .op-security-card .op-field { margin-bottom:11px; }
        .op-security-note {
          margin-top:14px;padding:12px;border:1px solid #d9ad3c55;border-radius:10px;
          background:#8b6b1e20;color:#dce8f8;font-size:10px;line-height:1.7;
        }
        .op-empty-card {
          width:min(420px,100%);margin:15vh auto;padding:35px;text-align:center;
          border:1px solid #d9ad3c77;border-radius:18px;background:#103b70;color:#fff;
        }
        .op-empty-card svg { color:#ffda75; }
        @media(max-width:720px) {
          .op-layout { grid-template-columns:1fr; }
          .op-identity { display:grid;grid-template-columns:75px minmax(0,1fr);column-gap:14px;align-items:center; }
          .op-avatar-wrap { grid-row:1 / span 3;margin:0; }
          .op-identity-name,.op-id-chip { margin-left:0;margin-right:0;text-align:left; }
          .op-id-chip { margin-top:5px;margin-bottom:0; }
          .op-mini-list { grid-column:1 / -1;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:16px; }
        }
        @media(max-width:520px) {
          .op-profile-page { padding:12px; }
          .op-page-head { align-items:flex-start;flex-direction:column; }
          .op-status { align-self:flex-start; }
          .op-info-grid,.op-security-grid { grid-template-columns:1fr; }
          .op-mini-list { grid-template-columns:1fr 1fr; }
          .op-section-body { padding:12px; }
          .op-tab { font-size:9px;gap:5px; }
          .op-actions .op-btn { width:100%; }
        }
      `}</style>

      <div className="op-profile-wrap">
        <header className="op-panel op-page-head">
          <div>
            <div className="op-head-kicker"><ShieldCheck size={13} /> Investor identity protocol</div>
            <h1 className="op-page-title">INVESTOR <span>PROFILE &amp; SETTLEMENTS</span></h1>
            <p className="op-page-sub">Manage your verified member identity, account status and security settings.</p>
          </div>
          <div className="op-status"><span className="op-status-dot" /> VERIFIED MEMBER</div>
        </header>

        <div className="op-layout">
          <aside className="op-panel op-identity">
            <div className="op-avatar-wrap">
              <div className="op-avatar">{user.name?.charAt(0).toUpperCase() || 'U'}</div>
              <span className="op-avatar-check"><CheckCircle2 size={14} /></span>
            </div>
            <h2 className="op-identity-name">{user.name}</h2>
            <div className="op-id-chip">ID: {user.userId}</div>

            <div className="op-mini-list">
              <div className="op-mini-row">
                <span className="op-mini-label">Join Date</span>
                <strong className="op-mini-value">{joinDate}</strong>
              </div>
              <div className="op-mini-row">
                <span className="op-mini-label">Activation</span>
                <span className={`op-pill ${String(activationStatus).toLowerCase() === 'active' ? 'good' : 'warn'}`}>{activationStatus}</span>
              </div>
              <div className="op-mini-row">
                <span className="op-mini-label">Activated By</span>
                <strong className="op-mini-value">{profileValue(user.activatedBy, 'Not Activated')}</strong>
              </div>
              <div className="op-mini-row">
                <span className="op-mini-label">Settlement</span>
                <strong className="op-mini-value">{profileValue(user.settlementStatus, 'Not Set')}</strong>
              </div>
            </div>
          </aside>

          <div className="op-content">
            <section className="op-panel">
              <div className="op-section-head">
                <h3 className="op-section-title"><ShieldCheck size={15} /> Account Verification Details</h3>
              </div>
              <div className="op-section-body">
                <div className="op-info-grid">
                  {detailItems.map((item) => <InfoTile key={item.label} item={item} />)}
                </div>
              </div>
            </section>

            <div className="op-tabs">
              <button type="button" className={`op-tab ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
                <User size={15} /> Profile &amp; Wallet
              </button>
              <button type="button" className={`op-tab ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}>
                <Lock size={15} /> Security
              </button>
            </div>

            {activeTab === 'profile' && (
              <>
                <section className="op-panel">
                  <div className="op-section-head">
                    <h3 className="op-section-title"><Wallet size={15} /> Withdrawal Wallet (BEP-20 Only)</h3>
                    <span className="op-pill warn">Required for withdrawal</span>
                  </div>
                  <div className="op-section-body">
                    <label className="op-field-label">
                      BEP-20 USDT Withdrawal Address
                    </label>

                    <input
                      className="op-input"
                      value={formData.walletAddress || ''}
                      onChange={e =>
                        setFormData(prev => ({
                          ...prev,
                          walletAddress: e.target.value.trim()
                        }))
                      }
                      readOnly={walletIsLocked}
                      placeholder="Enter your BEP-20 wallet address"
                      autoComplete="off"
                      spellCheck={false}
                    />

                    {!walletIsLocked && !formData.walletAddress && (
                      <div className="op-notice" style={{ marginTop: 12 }}>
                        <strong>IMPORTANT:</strong> Enter your own USDT BEP-20
                        withdrawal address carefully. Once saved, it cannot be
                        changed.
                      </div>
                    )}

                    {!walletIsLocked ? (
                      <>
                        <div style={{ marginTop: 13 }}>
                          <label className="op-field-label">
                            Transaction Password
                          </label>
                          <input
                            type="password"
                            className="op-input"
                            value={walletTxnPassword}
                            onChange={e => setWalletTxnPassword(e.target.value)}
                            placeholder="Enter transaction password"
                            autoComplete="current-password"
                          />
                        </div>

                        <div className="op-actions">
                          <button
                            type="button"
                            className="op-btn"
                            onClick={handleSaveWallet}
                            disabled={walletSaving}
                          >
                            <Wallet size={14} />
                            {walletSaving ? 'Saving...' : 'Save Wallet Permanently'}
                          </button>
                        </div>
                      </>
                    ) : (
                      <div
                        className="op-notice"
                        style={{ marginTop: 13, marginBottom: 0 }}
                      >
                        <strong>
                          <Lock size={13} style={{ display: 'inline' }} /> WALLET
                          PERMANENTLY LOCKED
                        </strong>
                        <br />
                        Your withdrawal wallet has been registered. It cannot be
                        edited or changed.
                      </div>
                    )}

                    {user.walletAddressHistory?.length > 0 && (
                      <div style={{ marginTop: 18 }}>
                        <label className="op-field-label">
                          Wallet Registration History
                        </label>
                        <div style={{ display: 'grid', gap: 8 }}>
                          {[...user.walletAddressHistory].reverse().map((history, idx) => (
                            <div key={idx} className="op-mini-row">
                              <span
                                style={{
                                  overflowWrap: 'anywhere',
                                  fontSize: 10,
                                  color: '#dce8f8'
                                }}
                              >
                                {history.address}
                              </span>
                              <strong className="op-mini-value">
                                {new Date(
                                  history.changedAt || history.addedAt || Date.now()
                                ).toLocaleDateString()}
                              </strong>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                </section>

                <section className="op-panel">
                  <div className="op-section-head">
                    <h3 className="op-section-title"><User size={15} /> Personal Information</h3>
                  </div>
                  <div className="op-section-body">
                    <div className="op-info-grid">
                      <InfoTile item={{label:'Full Name',value:formData.name,icon:User,tone:'gold'}} />
                      <InfoTile item={{label:'Registered Email',value:formData.email,icon:Mail,tone:'blue'}} />
                      <InfoTile item={{label:'Mobile Number',value:formData.mobile,icon:Send,tone:'gold'}} />
                      <InfoTile item={{label:'Sponsor ID',value:user.sponsorId,icon:BadgeInfo,tone:'blue'}} />
                    </div>
                  </div>
                </section>
              </>
            )}

            {activeTab === 'security' && (
              <>
                <section className="op-panel">
                  <div className="op-section-head">
                    <h3 className="op-section-title"><Lock size={15} /> Security &amp; Change Password</h3>
                  </div>
                  <div className="op-section-body">
                    <div className="op-security-grid">
                      <div className="op-security-card">
                        <h3>Change Login Password</h3>
                        <p>Update your account login credentials.</p>
                        <div className="op-field">
                          <label className="op-field-label">Current Password</label>
                          <input type="password" className="op-input" placeholder="Enter current password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} />
                        </div>
                        <div className="op-field">
                          <label className="op-field-label">New Password</label>
                          <input type="password" className="op-input" placeholder="Enter new password" value={newLoginPassword} onChange={e => setNewLoginPassword(e.target.value)} />
                        </div>
                        <button type="button" className="op-btn" onClick={() => handleChangePassword('login')}>
                          <ShieldCheck size={14} /> Update Login Password
                        </button>
                      </div>

                      <div className="op-security-card">
                        <h3>Change Transaction Password</h3>
                        <p>Protect your transaction activities.</p>
                        <div className="op-field">
                          <label className="op-field-label">Current Transaction Password</label>
                          <input type="password" className="op-input" placeholder="Enter current transaction password" value={currentTxnPassword} onChange={e => setCurrentTxnPassword(e.target.value)} />
                        </div>
                        <div className="op-field">
                          <label className="op-field-label">New Transaction Password</label>
                          <input type="password" className="op-input" placeholder="Enter new transaction password" value={newTxnPassword} onChange={e => setNewTxnPassword(e.target.value)} />
                        </div>
                        <button type="button" className="op-btn secondary" onClick={() => handleChangePassword('txn')}>
                          <Lock size={14} /> Update Transaction Password
                        </button>
                      </div>
                    </div>
                    <div className="op-security-note">
                      <strong>Security Tip:</strong> Keep your login and transaction passwords private. Never share your account credentials with anyone.
                    </div>
                  </div>
                </section>
              </>
            )}
          </div>
        </div>
      </div>

      <MessageModal
        isOpen={messageModal.open}
        onClose={() => setMessageModal({ ...messageModal, open: false })}
        title={messageModal.title}
        message={messageModal.message}
        type={messageModal.type}
        zIndex={11000}
      />
    </div>
  );
}

export default UserProfile;
