 


// import React, { useEffect, useState } from "react";
// import api from "../../api/axios";
// import { useAuth } from "../../context/AuthContext";
// import SuccessModal from "./SuccessModal";
// import MessageModal from "./MessageModal";
// import {
//   Send,
//   User,
//   Lock,
//   Wallet,
//   ArrowRightLeft,
//   X,
//   XCircle,
//   CheckCircle2,
//   ShieldCheck,
//   Sparkles,
//   ArrowRight,
//   LoaderCircle,
// } from "lucide-react";

// const WalletTransferModal = ({ onClose }) => {
//   const [userId, setUserId] = useState("");
//   const [userName, setUserName] = useState("");
//   const [amount, setAmount] = useState("");
//   const [transactionPassword, setTransactionPassword] = useState("");
//   const [senderBalance, setSenderBalance] = useState(null);
//   const [successOpen, setSuccessOpen] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const { user: loggedInUser, token } = useAuth();

//   const [messageModal, setMessageModal] = useState({
//     open: false,
//     title: "",
//     message: "",
//     type: "info",
//   });

//   const isLeaderUser = String(loggedInUser?.role || "").toLowerCase() === "leader";
//   const isPromoUser = String(loggedInUser?.role || "").toLowerCase() === "promo";
//   const LEADER_MINIMUM_RESERVE = 30;

//   // Leaders can transfer only the amount above their mandatory $30 reserve.
//   const transferableBalance = senderBalance === null
//     ? 0
//     : Math.max(0, Number(senderBalance || 0) - (isLeaderUser ? LEADER_MINIMUM_RESERVE : 0));

//   const showMessage = (title, message, type = "error") => {
//     setMessageModal({ open: true, title, message, type });
//   };

//   // Fetch sender wallet balance
//   useEffect(() => {
//     if (!loggedInUser?.userId || !token) return;

//     const fetchSenderBalance = async () => {
//       try {
//         const res = await api.get(
//           `/user/${loggedInUser.userId}?t=${new Date().getTime()}`,
//           {
//             headers: { Authorization: `Bearer ${token}` },
//           }
//         );

//         setSenderBalance(res.data.user.walletBalance || 0);
//       } catch (err) {
//         setSenderBalance(0);
//         console.error(err);
//       }
//     };

//     fetchSenderBalance();
//   }, [loggedInUser?.userId, token]);

//   // Fetch recipient name
//   const fetchUserName = async (idToFetch) => {
//     if (isPromoUser) return;

//     const trimmedId = (idToFetch || userId).trim();

//     if (!trimmedId) {
//       setUserName("");
//       return;
//     }

//     try {
//       const res = await api.get(
//         `/user/${trimmedId}?t=${new Date().getTime()}`,
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       setUserName(res.data.user?.name || "User not found");
//     } catch {
//       setUserName("User not found");
//     }
//   };

//   // Handle transfer
//   const handleTransfer = async () => {
//     const amt = Number(amount);

//     if (!isPromoUser && (!Number.isFinite(amt) || amt < 10 || !Number.isInteger(amt))) {
//       return showMessage(
//         "Invalid Amount",
//         "Enter a whole-number amount of at least $10.",
//         "error"
//       );
//     }

//     if (isLeaderUser && amt > transferableBalance) {
//       return showMessage(
//         "Minimum Balance Required",
//         `A leader must keep at least $30 in the wallet. You can transfer up to $${transferableBalance.toFixed(2)}.`,
//         "error"
//       );
//     }

//     if (!transactionPassword) {
//       return showMessage(
//         "Password Required",
//         "Enter transaction password.",
//         "error"
//       );
//     }

//     if (isPromoUser) {
//       if (amt < 10 || amt > 1000) {
//         return showMessage(
//           "Invalid Amount",
//           "Promo transfer amount must be between $10 and $1000.",
//           "error"
//         );
//       }
//     } else {
//       const trimmedId = userId.trim();

//       if (
//         !trimmedId ||
//         !Number.isFinite(amt) ||
//         amt < 10 ||
//         !Number.isInteger(amt) ||
//         !userName ||
//         userName === "User not found"
//       ) {
//         return showMessage(
//           "Invalid Details",
//           "Enter a valid recipient and a whole-number amount of at least $10.",
//           "error"
//         );
//       }

//       if (trimmedId === String(loggedInUser.userId)) {
//         return showMessage(
//           "Invalid Recipient",
//           "You cannot transfer to yourself.",
//           "error"
//         );
//       }

//       if (amt > transferableBalance) {
//         const message = isLeaderUser
//           ? `You must keep at least $30 in your wallet. Maximum transferable amount: $${transferableBalance.toFixed(2)}.`
//           : `Available balance: $${Number(senderBalance || 0).toFixed(2)}`;

//         return showMessage("Insufficient Transferable Balance", message, "error");
//       }
//     }

//     setLoading(true);

//     try {
//       let endpoint = "/wallet/transfer";

//       // Sender identity is taken from the authenticated token on the server.
//       // Never trust a sender ID supplied by the browser.
//       let payload = {
//         toUserId: userId.trim(),
//         amount: amt,
//         transactionPassword,
//       };

//       if (isPromoUser) {
//         endpoint = "/wallet/promo-transfer";
//         payload = { amount: amt, transactionPassword };
//       } else if (isLeaderUser) {
//         endpoint = "/wallet/leader-transfer";
//       }

//       const res = await api.post(endpoint, payload, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (isPromoUser) {
//         setUserId(res.data.generatedId);
//         setUserName(res.data.name);
//       }

//       if (!isPromoUser && senderBalance !== null) {
//         setSenderBalance(Math.max(0, Number(senderBalance) - amt));
//       }

//       setSuccessOpen(true);
//     } catch (error) {
//       const errorMsg =
//         error.response?.data?.message ||
//         "Transfer failed due to a server error.";

//       showMessage("Transfer Failed", errorMsg, "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSuccessClose = () => {
//     setSuccessOpen(false);
//     setUserId("");
//     setUserName("");
//     setAmount("");
//     setTransactionPassword("");
//     onClose();
//   };

//   const formattedBalance =
//     senderBalance !== null
//       ? `$${(
//           Math.floor(Number(senderBalance) * 100) / 100
//         ).toFixed(2)}`
//       : "...";

//   return (
//     <>
//       {!successOpen && (
//         <div className="hp-transfer-overlay">
//           <style>{`
//             .hp-transfer-overlay {
//               --hp-green: #08783f;
//               --hp-dark: #07552e;
//               --hp-gold: #e3bd50;
//               position: fixed;
//               inset: 0;
//               z-index: 1000;
//               display: flex;
//               align-items: center;
//               justify-content: center;
//               padding: 14px;
//               overflow-y: auto;
//               background: rgba(5, 25, 15, .68);
//               backdrop-filter: blur(5px);
//               font-family: Inter, Arial, sans-serif;
//               animation: hpTransferFade .2s ease-out;
//             }

//             .hp-transfer-overlay * {
//               box-sizing: border-box;
//             }

//             .hp-transfer-modal {
//               position: relative;
//               display: flex;
//               flex-direction: column;
//               width: 100%;
//               max-width: 430px;
//               max-height: 92vh;
//               overflow: hidden;
//               border: 1px solid #dce9dc;
//               border-radius: 19px;
//               background: white;
//               box-shadow: 0 22px 65px rgba(0,0,0,.25);
//               animation: hpTransferPop .25s ease-out;
//             }

//             .hp-transfer-header {
//               display: flex;
//               align-items: center;
//               justify-content: space-between;
//               gap: 12px;
//               padding: 13px 16px;
//               border-bottom: 3px solid var(--hp-gold);
//               background: linear-gradient(110deg, #07552e, #087b43);
//               flex-shrink: 0;
//             }

//             .hp-transfer-brand {
//               display: flex;
//               align-items: center;
//               gap: 10px;
//               min-width: 0;
//             }

//             .hp-transfer-brand-icon {
//               display: grid;
//               place-items: center;
//               width: 39px;
//               height: 39px;
//               flex-shrink: 0;
//               border: 1px solid #ffffff40;
//               border-radius: 11px;
//               background: #ffffff15;
//               color: #ffe18a;
//             }

//             .hp-transfer-heading {
//               margin: 0;
//               color: white;
//               font-size: 14px;
//               font-weight: 950;
//               letter-spacing: .6px;
//               text-transform: uppercase;
//             }

//             .hp-transfer-subheading {
//               margin-top: 3px;
//               color: #d2ebd8;
//               font-size: 9px;
//               font-weight: 750;
//               letter-spacing: .8px;
//               text-transform: uppercase;
//             }

//             .hp-transfer-close {
//               display: grid;
//               place-items: center;
//               width: 31px;
//               height: 31px;
//               flex-shrink: 0;
//               border: 1px solid #ffffff35;
//               border-radius: 9px;
//               background: #ffffff12;
//               color: white;
//               cursor: pointer;
//               transition: .2s;
//             }

//             .hp-transfer-close:hover {
//               background: #ffffff28;
//               transform: rotate(90deg);
//             }

//             .hp-transfer-body {
//               padding: 16px;
//               overflow-y: auto;
//               background: #fff;
//               scrollbar-width: thin;
//               scrollbar-color: #c6d9c8 transparent;
//             }

//             .hp-transfer-body::-webkit-scrollbar {
//               width: 4px;
//             }

//             .hp-transfer-body::-webkit-scrollbar-thumb {
//               border-radius: 10px;
//               background: #c6d9c8;
//             }

//             .hp-transfer-balance {
//               display: flex;
//               align-items: center;
//               justify-content: space-between;
//               gap: 12px;
//               padding: 14px;
//               border: 1px solid #cfe6d0;
//               border-radius: 13px;
//               background: linear-gradient(110deg, #eff9ed, #f8fbf4);
//             }

//             .hp-transfer-balance-label {
//               display: flex;
//               align-items: center;
//               gap: 6px;
//               color: #47805a;
//               font-size: 9px;
//               font-weight: 900;
//               letter-spacing: .8px;
//               text-transform: uppercase;
//             }

//             .hp-transfer-balance-value {
//               margin-top: 5px;
//               color: #07552e;
//               font-family: monospace;
//               font-size: clamp(23px, 6vw, 29px);
//               font-weight: 950;
//               letter-spacing: -.8px;
//             }

//             .hp-transfer-balance-icon {
//               display: grid;
//               place-items: center;
//               width: 42px;
//               height: 42px;
//               flex-shrink: 0;
//               border: 1px solid #d3e8d0;
//               border-radius: 12px;
//               background: white;
//               color: var(--hp-green);
//             }

//             .hp-transfer-section-label {
//               margin: 19px 0 12px;
//               color: #244a31;
//               font-size: 10px;
//               font-weight: 950;
//               letter-spacing: 1px;
//               text-transform: uppercase;
//             }

//             .hp-transfer-field {
//               margin-bottom: 14px;
//             }

//             .hp-transfer-label {
//               display: block;
//               margin: 0 0 6px 2px;
//               color: #526b59;
//               font-size: 9px;
//               font-weight: 900;
//               letter-spacing: .7px;
//               text-transform: uppercase;
//             }

//             .hp-transfer-input-wrap {
//               position: relative;
//               display: flex;
//               align-items: center;
//             }

//             .hp-transfer-input-icon {
//               position: absolute;
//               left: 12px;
//               display: flex;
//               align-items: center;
//               color: #8b9d8f;
//               pointer-events: none;
//               transition: .2s;
//             }

//             .hp-transfer-input {
//               width: 100%;
//               height: 44px;
//               padding: 0 13px 0 39px;
//               border: 1px solid #dce8dc;
//               border-radius: 10px;
//               outline: none;
//               background: #fff;
//               color: #21482f;
//               font-size: 12px;
//               font-weight: 750;
//               transition: .2s;
//             }

//             .hp-transfer-input::placeholder {
//               color: #a1afa3;
//               font-weight: 550;
//             }

//             .hp-transfer-input:focus {
//               border-color: #0b8748;
//               box-shadow: 0 0 0 3px #08783f12;
//             }

//             .hp-transfer-input-wrap:focus-within .hp-transfer-input-icon {
//               color: var(--hp-green);
//             }

//             .hp-transfer-input.amount {
//               padding-right: 65px;
//               font-size: 15px;
//               font-weight: 950;
//             }

//             .hp-transfer-max {
//               position: absolute;
//               right: 7px;
//               padding: 6px 9px;
//               border: 1px solid #d8e8d7;
//               border-radius: 7px;
//               background: #edf7ec;
//               color: var(--hp-green);
//               font-size: 9px;
//               font-weight: 950;
//               cursor: pointer;
//               transition: .2s;
//             }

//             .hp-transfer-max:hover:not(:disabled) {
//               background: #dcefd9;
//             }

//             .hp-transfer-max:disabled {
//               opacity: .45;
//               cursor: not-allowed;
//             }

//             .hp-transfer-promo-note {
//               display: flex;
//               align-items: center;
//               justify-content: center;
//               gap: 8px;
//               min-height: 44px;
//               padding: 10px;
//               border: 1px solid #ead9a6;
//               border-radius: 10px;
//               background: #fff9e9;
//               color: #936e1d;
//               font-size: 10px;
//               font-weight: 850;
//               text-align: center;
//             }

//             .hp-transfer-promo-note svg {
//               flex-shrink: 0;
//             }

//             .hp-transfer-verified {
//               display: flex;
//               align-items: center;
//               gap: 8px;
//               margin-top: -6px;
//               margin-bottom: 13px;
//               padding: 10px 11px;
//               border: 1px solid #cfe7d1;
//               border-radius: 9px;
//               background: #eff9ef;
//               color: #08783f;
//               font-size: 10px;
//               font-weight: 900;
//               overflow-wrap: anywhere;
//             }

//             .hp-transfer-verified.invalid {
//               border-color: #f0cece;
//               background: #fff1f1;
//               color: #c33d3d;
//             }

//             .hp-transfer-verified svg {
//               flex-shrink: 0;
//             }

//             .hp-transfer-footer {
//               display: flex;
//               gap: 9px;
//               padding: 13px 16px;
//               border-top: 1px solid #e5eee4;
//               background: #f8fbf7;
//               flex-shrink: 0;
//             }

//             .hp-transfer-btn {
//               display: flex;
//               align-items: center;
//               justify-content: center;
//               gap: 7px;
//               flex: 1;
//               min-width: 0;
//               min-height: 43px;
//               padding: 10px 12px;
//               border-radius: 10px;
//               font-size: 10px;
//               font-weight: 950;
//               letter-spacing: .7px;
//               text-transform: uppercase;
//               cursor: pointer;
//               transition: .2s;
//             }

//             .hp-transfer-cancel {
//               border: 1px solid #dce7dc;
//               background: white;
//               color: #637568;
//             }

//             .hp-transfer-cancel:hover {
//               border-color: #c7d7c7;
//               background: #f0f5ef;
//             }

//             .hp-transfer-submit {
//               border: 1px solid #d7b84e;
//               background: linear-gradient(105deg, #087b43, #07552e);
//               color: white;
//               box-shadow: 0 4px 12px #08783f22;
//             }

//             .hp-transfer-submit:hover:not(:disabled) {
//               transform: translateY(-1px);
//               box-shadow: 0 6px 16px #08783f35;
//             }

//             .hp-transfer-submit:disabled {
//               border-color: #dce5dc;
//               background: #e8eee8;
//               color: #92a095;
//               box-shadow: none;
//               cursor: not-allowed;
//             }

//             @keyframes hpTransferFade {
//               from { opacity: 0; }
//               to { opacity: 1; }
//             }

//             @keyframes hpTransferPop {
//               from {
//                 opacity: 0;
//                 transform: translateY(12px) scale(.97);
//               }
//               to {
//                 opacity: 1;
//                 transform: translateY(0) scale(1);
//               }
//             }

//             @media (max-width: 420px) {
//               .hp-transfer-overlay {
//                 padding: 9px;
//               }

//               .hp-transfer-modal {
//                 max-height: 94vh;
//                 border-radius: 15px;
//               }

//               .hp-transfer-header {
//                 padding: 11px 12px;
//               }

//               .hp-transfer-body {
//                 padding: 13px;
//               }

//               .hp-transfer-footer {
//                 padding: 11px 12px;
//               }

//               .hp-transfer-btn {
//                 font-size: 9px;
//                 padding: 9px 7px;
//               }
//             }

//             @media (prefers-reduced-motion: reduce) {
//               .hp-transfer-overlay,
//               .hp-transfer-modal {
//                 animation: none;
//               }
//             }
//           `}</style>

//           <div className="hp-transfer-modal">
//             {/* Header */}
//             <div className="hp-transfer-header">
//               <div className="hp-transfer-brand">
//                 <div className="hp-transfer-brand-icon">
//                   <Send size={19} />
//                 </div>

//                 <div>
//                   <h2 className="hp-transfer-heading">
//                     P2P Transfer
//                   </h2>
//                   <div className="hp-transfer-subheading">
//                     Secure wallet transfer
//                   </div>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={onClose}
//                 className="hp-transfer-close"
//                 aria-label="Close transfer modal"
//               >
//                 <X size={17} />
//               </button>
//             </div>

//             {/* Body */}
//             <div className="hp-transfer-body">
//               {/* Balance */}
//               <div className="hp-transfer-balance">
//                 <div>
//                   <div className="hp-transfer-balance-label">
//                     <Wallet size={13} />
//                     Available Balance
//                   </div>

//                   <div className="hp-transfer-balance-value">
//                     {formattedBalance}
//                   </div>
//                 </div>

//                 <div className="hp-transfer-balance-icon">
//                   <ShieldCheck size={23} />
//                 </div>
//               </div>

//               {isLeaderUser && (
//                 <div
//                   style={{
//                     marginTop: 10,
//                     padding: "10px 12px",
//                     border: "1px solid #ead9a6",
//                     borderRadius: 10,
//                     background: "#fff9e9",
//                     color: "#805f18",
//                     fontSize: 11,
//                     fontWeight: 800,
//                     lineHeight: 1.5,
//                   }}
//                 >
//                   $30 minimum wallet balance must remain after every transfer.
//                   <div style={{ marginTop: 3, fontWeight: 700 }}>
//                     Transferable now: ${transferableBalance.toFixed(2)}
//                   </div>
//                 </div>
//               )}

//               <div className="hp-transfer-section-label">
//                 Transfer Details
//               </div>

//               {/* Recipient */}
//               <div className="hp-transfer-field">
//                 <label className="hp-transfer-label">
//                   Recipient User ID
//                 </label>

//                 {isPromoUser ? (
//                   <div className="hp-transfer-promo-note">
//                     <Sparkles size={17} />
//                     System will automatically select a recipient
//                   </div>
//                 ) : (
//                   <div className="hp-transfer-input-wrap">
//                     <span className="hp-transfer-input-icon">
//                       <User size={17} />
//                     </span>

//                     <input
//                       type="number"
//                       placeholder="Enter recipient User ID"
//                       value={userId}
//                       onChange={(e) => {
//                         setUserId(e.target.value);

//                         if (e.target.value.length >= 6) {
//                           fetchUserName(e.target.value);
//                         } else {
//                           setUserName("");
//                         }
//                       }}
//                       onBlur={() => fetchUserName()}
//                       className="hp-transfer-input"
//                     />
//                   </div>
//                 )}
//               </div>

//               {/* Recipient Verification */}
//               {!isPromoUser && userName && (
//                 <div
//                   className={`hp-transfer-verified ${
//                     userName === "User not found" ? "invalid" : ""
//                   }`}
//                 >
//                   {userName === "User not found" ? (
//                     <XCircle size={16} />
//                   ) : (
//                     <CheckCircle2 size={16} />
//                   )}

//                   <span>
//                     {userName === "User not found"
//                       ? "Invalid User ID"
//                       : `Verified: ${userName}`}
//                   </span>
//                 </div>
//               )}

//               {/* Amount */}
//               <div className="hp-transfer-field">
//                 <label className="hp-transfer-label">
//                   Transfer Amount (USD)
//                 </label>

//                 <div className="hp-transfer-input-wrap">
//                   <span className="hp-transfer-input-icon">
//                     <Wallet size={17} />
//                   </span>

//                   <input
//                     type="number"
//                     min="10"
//                     max={isPromoUser ? "1000" : (isLeaderUser ? transferableBalance : undefined)}
//                     step={isPromoUser ? "0.01" : "1"}
//                     placeholder={isPromoUser ? "10 - 1000" : "Enter amount"}
//                     value={amount}
//                     onChange={(e) => setAmount(e.target.value)}
//                     className="hp-transfer-input amount"
//                   />

//                   {!isPromoUser && (
//                     <button
//                       type="button"
//                       onClick={() => setAmount(String(transferableBalance))}
//                       disabled={transferableBalance < 10}
//                       className="hp-transfer-max"
//                       title={isLeaderUser ? "Maximum amount after keeping $30 in your wallet" : "Use maximum available balance"}
//                     >
//                       MAX
//                     </button>
//                   )}
//                 </div>
//               </div>

//               {/* Password */}
//               <div className="hp-transfer-field" style={{ marginBottom: 2 }}>
//                 <label className="hp-transfer-label">
//                   Transaction Password
//                 </label>

//                 <div className="hp-transfer-input-wrap">
//                   <span className="hp-transfer-input-icon">
//                     <Lock size={17} />
//                   </span>

//                   <input
//                     type="password"
//                     placeholder="Enter security password"
//                     value={transactionPassword}
//                     autoComplete="new-password"
//                     onChange={(e) =>
//                       setTransactionPassword(e.target.value)
//                     }
//                     className="hp-transfer-input"
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Footer */}
//             <div className="hp-transfer-footer">
//               <button
//                 type="button"
//                 onClick={onClose}
//                 className="hp-transfer-btn hp-transfer-cancel"
//               >
//                 Cancel
//               </button>

//               <button
//                 type="button"
//                 onClick={handleTransfer}
//                 disabled={loading}
//                 className="hp-transfer-btn hp-transfer-submit"
//               >
//                 {loading ? (
//                   <>
//                     <LoaderCircle size={15} className="animate-spin" />
//                     Processing
//                   </>
//                 ) : (
//                   <>
//                     Transfer Now
//                     <ArrowRight size={15} />
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Success Modal */}
//       <SuccessModal
//         isOpen={successOpen}
//         onClose={handleSuccessClose}
//         type="transfer"
//         userId={userId}
//         userName={userName}
//         amount={amount}
//         zIndex={10000}
//       />

//       {/* Message Modal */}
//       <MessageModal
//         isOpen={messageModal.open}
//         onClose={() =>
//           setMessageModal({ ...messageModal, open: false })
//         }
//         title={messageModal.title}
//         message={messageModal.message}
//         type={messageModal.type}
//         zIndex={11000}
//       />
//     </>
//   );
// };

// export default WalletTransferModal;


 


// import React, { useEffect, useState } from "react";
// import api from "../../api/axios";
// import { useAuth } from "../../context/AuthContext";
// import SuccessModal from "./SuccessModal";
// import MessageModal from "./MessageModal";
// import {
//   Send,
//   User,
//   Lock,
//   Wallet,
//   ArrowRightLeft,
//   X,
//   XCircle,
//   CheckCircle2,
//   ShieldCheck,
//   Sparkles,
//   ArrowRight,
//   LoaderCircle,
// } from "lucide-react";

// const WalletTransferModal = ({ onClose }) => {
//   const [userId, setUserId] = useState("");
//   const [userName, setUserName] = useState("");
//   const [amount, setAmount] = useState("");
//   const [transactionPassword, setTransactionPassword] = useState("");
//   const [senderBalance, setSenderBalance] = useState(null);
//   const [successOpen, setSuccessOpen] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const { user: loggedInUser, token } = useAuth();

//   const [messageModal, setMessageModal] = useState({
//     open: false,
//     title: "",
//     message: "",
//     type: "info",
//   });

//   const isLeaderUser = String(loggedInUser?.role || "").toLowerCase() === "leader";
//   const isPromoUser = String(loggedInUser?.role || "").toLowerCase() === "promo";
//   const LEADER_MINIMUM_RESERVE = 30;

//   // Leaders can transfer only the amount above their mandatory $30 reserve.
//   const transferableBalance = senderBalance === null
//     ? 0
//     : Math.max(0, Number(senderBalance || 0) - (isLeaderUser ? LEADER_MINIMUM_RESERVE : 0));

//   const showMessage = (title, message, type = "error") => {
//     setMessageModal({ open: true, title, message, type });
//   };

//   // Fetch sender wallet balance
//   useEffect(() => {
//     if (!loggedInUser?.userId || !token) return;

//     const fetchSenderBalance = async () => {
//       try {
//         const res = await api.get(
//           `/user/${loggedInUser.userId}?t=${new Date().getTime()}`,
//           {
//             headers: { Authorization: `Bearer ${token}` },
//           }
//         );

//         setSenderBalance(res.data.user.walletBalance || 0);
//       } catch (err) {
//         setSenderBalance(0);
//         console.error(err);
//       }
//     };

//     fetchSenderBalance();
//   }, [loggedInUser?.userId, token]);

//   // Fetch recipient name
//   const fetchUserName = async (idToFetch) => {
//     if (isPromoUser) return;

//     const trimmedId = (idToFetch || userId).trim();

//     if (!trimmedId) {
//       setUserName("");
//       return;
//     }

//     try {
//       const res = await api.get(
//         `/user/${trimmedId}?t=${new Date().getTime()}`,
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       setUserName(res.data.user?.name || "User not found");
//     } catch {
//       setUserName("User not found");
//     }
//   };

//   // Handle transfer
//   const handleTransfer = async () => {
//     const amt = Number(amount);

//     if (!isPromoUser && (!Number.isFinite(amt) || amt < 10 || !Number.isInteger(amt))) {
//       return showMessage(
//         "Invalid Amount",
//         "Enter a whole-number amount of at least $10.",
//         "error"
//       );
//     }

//     if (isLeaderUser && amt > transferableBalance) {
//       return showMessage(
//         "Minimum Balance Required",
//         `A leader must keep at least $30 in the wallet. You can transfer up to $${transferableBalance.toFixed(2)}.`,
//         "error"
//       );
//     }

//     if (!transactionPassword) {
//       return showMessage(
//         "Password Required",
//         "Enter transaction password.",
//         "error"
//       );
//     }

//     if (isPromoUser) {
//       if (amt < 10 || amt > 1000) {
//         return showMessage(
//           "Invalid Amount",
//           "Promo transfer amount must be between $10 and $1000.",
//           "error"
//         );
//       }
//     } else {
//       const trimmedId = userId.trim();

//       if (
//         !trimmedId ||
//         !Number.isFinite(amt) ||
//         amt < 10 ||
//         !Number.isInteger(amt) ||
//         !userName ||
//         userName === "User not found"
//       ) {
//         return showMessage(
//           "Invalid Details",
//           "Enter a valid recipient and a whole-number amount of at least $10.",
//           "error"
//         );
//       }

//       if (trimmedId === String(loggedInUser.userId)) {
//         return showMessage(
//           "Invalid Recipient",
//           "You cannot transfer to yourself.",
//           "error"
//         );
//       }

//       if (amt > transferableBalance) {
//         const message = isLeaderUser
//           ? `You must keep at least $30 in your wallet. Maximum transferable amount: $${transferableBalance.toFixed(2)}.`
//           : `Available balance: $${Number(senderBalance || 0).toFixed(2)}`;

//         return showMessage("Insufficient Transferable Balance", message, "error");
//       }
//     }

//     setLoading(true);

//     try {
//       let endpoint = "/wallet/transfer";

//       // Sender identity is taken from the authenticated token on the server.
//       // Never trust a sender ID supplied by the browser.
//       let payload = {
//         toUserId: userId.trim(),
//         amount: amt,
//         transactionPassword,
//       };

//       if (isPromoUser) {
//         endpoint = "/wallet/promo-transfer";
//         payload = { amount: amt, transactionPassword };
//       } else if (isLeaderUser) {
//         endpoint = "/wallet/leader-transfer";
//       }

//       const res = await api.post(endpoint, payload, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (isPromoUser) {
//         setUserId(res.data.generatedId);
//         setUserName(res.data.name);
//       }

//       if (!isPromoUser && senderBalance !== null) {
//         setSenderBalance(Math.max(0, Number(senderBalance) - amt));
//       }

//       setSuccessOpen(true);
//     } catch (error) {
//       const errorMsg =
//         error.response?.data?.message ||
//         "Transfer failed due to a server error.";

//       showMessage("Transfer Failed", errorMsg, "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSuccessClose = () => {
//     setSuccessOpen(false);
//     setUserId("");
//     setUserName("");
//     setAmount("");
//     setTransactionPassword("");
//     onClose();
//   };

//   const formattedBalance =
//     senderBalance !== null
//       ? `$${(
//           Math.floor(Number(senderBalance) * 100) / 100
//         ).toFixed(2)}`
//       : "...";

//   const numericAmount = Number(amount || 0);
//   const validPreviewAmount = Number.isFinite(numericAmount) && numericAmount > 0;
//   const recipientAmountPreview = validPreviewAmount ? numericAmount : 0;

//   return (
//     <>
//       <style>{`
//         .wt-overlay{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(8,7,6,.88);backdrop-filter:blur(13px);font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#f2e9df}
//         .wt-overlay *{box-sizing:border-box}
//         .wt-modal{width:min(100%,850px);max-height:95vh;overflow:auto;border:1px solid rgba(194,169,143,.35);border-radius:23px;background:#191614;box-shadow:0 30px 100px #000a}
//         .wt-hero{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:24px 27px;border:1px solid #44352c;border-radius:22px;background:linear-gradient(110deg,#30251f,#211b17)}
//         .wt-hero-left{min-width:0}
//         .wt-pill{display:inline-flex;align-items:center;gap:7px;padding:6px 10px;border:1px solid #806b56;border-radius:30px;background:#44352c;color:#d9c1a8;font-size:8px;font-weight:950;letter-spacing:1px;text-transform:uppercase}
//         .wt-title{margin:12px 0 5px;color:#f5ede5;font-size:clamp(21px,4vw,30px);font-weight:950;letter-spacing:-1px}
//         .wt-title span{color:#c2a98f}
//         .wt-description{max-width:540px;margin:0;color:#ad9b89;font-size:11px;line-height:1.65}
//         .wt-balance{min-width:178px;padding:14px 15px;border:1px solid #6a5542;border-radius:15px;background:#191614}
//         .wt-balance-label{color:#a99582;font-size:8px;font-weight:900;letter-spacing:1px;text-transform:uppercase}
//         .wt-balance-value{margin-top:7px;color:#c2a98f;font:950 24px ui-monospace,monospace;white-space:nowrap}
//         .wt-balance-value small{color:#ad9b89;font:800 9px Inter, sans-serif}
//         .wt-form{margin-top:18px;padding:23px 25px;border:1px solid #6a5542;border-radius:21px;background:linear-gradient(145deg,#30251f,#241e19)}
//         .wt-field{margin-bottom:19px}
//         .wt-label-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:9px}
//         .wt-label{color:#e5d5c5;font-size:10px;font-weight:950;letter-spacing:.3px;text-transform:uppercase}
//         .wt-helper{color:#b69a7e;font-size:9px;font-weight:800}
//         .wt-input-wrap{position:relative}
//         .wt-input{width:100%;height:47px;padding:0 14px;border:1px solid #514235;border-radius:12px;outline:none;background:#171310;color:#f4e9dd;font:12px ui-monospace,monospace;transition:border-color .2s,box-shadow .2s}
//         .wt-input::placeholder{color:#78695d}
//         .wt-input:focus{border-color:#c2a98f;box-shadow:0 0 0 3px #c2a98f20}
//         .wt-amount-input{padding-right:78px;font-size:14px;font-weight:850}
//         .wt-max{position:absolute;top:50%;right:9px;padding:7px 10px;border:1px solid #806b56;border-radius:8px;background:#44352c;color:#e4c9ad;font-size:8px;font-weight:950;cursor:pointer;transform:translateY(-50%)}
//         .wt-max:disabled{opacity:.4;cursor:not-allowed}
//         .wt-recipient-state{display:flex;align-items:center;gap:8px;margin-top:9px;padding:10px 12px;border:1px solid #6a5542;border-radius:10px;background:#241e19;color:#d7c4b1;font-size:10px;font-weight:800;overflow-wrap:anywhere}
//         .wt-recipient-state.invalid{border-color:#765046;color:#d58c78}
//         .wt-promo{padding:13px;border:1px solid #6a5542;border-radius:11px;background:#241e19;color:#d6c4b2;font-size:10px;line-height:1.5}
//         .wt-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
//         .wt-chip{min-width:43px;padding:8px 11px;border:1px solid #514235;border-radius:9px;background:#211b17;color:#d9c8b7;font-size:10px;font-weight:900;cursor:pointer;transition:.15s}
//         .wt-chip:hover,.wt-chip.active{border-color:#c2a98f;background:#44352c;color:#f0d7bd}
//         .wt-breakdown{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:15px;padding:14px 15px;border:1px solid #514235;border-radius:13px;background:#171310}
//         .wt-breakdown-item{color:#a99582;font-size:10px}
//         .wt-breakdown-item strong{color:#c2a98f;font:900 11px ui-monospace,monospace}
//         .wt-breakdown-right{text-align:right}
//         .wt-breakdown-right strong{color:#f0d7bd;font-size:13px}
//         .wt-password{margin-top:19px}
//         .wt-password-wrap{position:relative}
//         .wt-password-icon{position:absolute;top:50%;left:13px;display:flex;color:#a88e75;transform:translateY(-50%)}
//         .wt-password .wt-input{padding-left:40px}
//         .wt-hint{margin-top:14px;color:#a99582;font-size:9px;line-height:1.5}
//         .wt-hint a{color:#c2a98f;font-weight:900;text-decoration:none}
//         .wt-footer{display:flex;gap:10px;margin-top:16px}
//         .wt-btn{min-height:47px;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:11px;font-size:10px;font-weight:950;letter-spacing:.7px;text-transform:uppercase;cursor:pointer}
//         .wt-cancel{width:27%;border:1px solid #514235;background:#2a221d;color:#c7b5a4}
//         .wt-submit{flex:1;border:1px solid #c2a98f;background:linear-gradient(110deg,#c2a98f,#987b61);color:#191614}
//         .wt-submit:disabled{opacity:.45;cursor:not-allowed}
//         @media(max-width:620px){.wt-overlay{align-items:flex-end;padding:0}.wt-modal{width:100%;max-height:97dvh;border-radius:22px 22px 0 0}.wt-hero{align-items:flex-start;flex-direction:column;padding:18px 17px;border-radius:0 0 17px 17px}.wt-balance{width:100%;min-width:0}.wt-form{margin:12px 10px 10px;padding:17px 15px;border-radius:17px}.wt-footer{padding-bottom:calc(5px + env(safe-area-inset-bottom))}}
//         @media(max-width:380px){.wt-title{font-size:21px}.wt-breakdown{align-items:flex-start;flex-direction:column}.wt-breakdown-right{text-align:left}}
//       `}</style>

//       {!successOpen && (
//         <div className="wt-overlay">
//           <section className="wt-modal" role="dialog" aria-modal="true" aria-label="P2P capital wallet transfer">
//             <header className="wt-hero">
//               <div className="wt-hero-left">
//                 <div className="wt-pill"><ArrowRightLeft size={11}/> Secure · Instant transfer</div>
//                 <h2 className="wt-title">P2P Capital Wallet <span>Transfer</span></h2>
//                 <p className="wt-description">Send USDT from your Capital Wallet directly to another member's Capital Wallet. Minimum transfer $10 USDT.</p>
//               </div>
//               <div className="wt-balance">
//                 <div className="wt-balance-label">Available capital wallet</div>
//                 <div className="wt-balance-value">{formattedBalance} <small>USDT</small></div>
//                 {isLeaderUser && <div className="wt-helper" style={{marginTop:5}}>After $30 reserve: ${transferableBalance.toFixed(2)} usable</div>}
//               </div>
//             </header>

//             <main className="wt-form">
//               {!isPromoUser && (
//                 <section className="wt-field">
//                   <div className="wt-label-row"><label className="wt-label">1. Recipient member ID</label><span className="wt-helper">Member lookup</span></div>
//                   <div className="wt-input-wrap">
//                     <input className="wt-input" type="text" inputMode="numeric" placeholder="Enter recipient member ID (e.g. UIN123456)" value={userId} onChange={(e) => {setUserId(e.target.value); if (e.target.value.trim().length >= 4) fetchUserName(e.target.value); else setUserName("");}} onBlur={() => fetchUserName()} />
//                   </div>
//                   {userName && <div className={`wt-recipient-state ${userName === "User not found" ? "invalid" : ""}`}>{userName === "User not found" ? <XCircle size={15}/> : <CheckCircle2 size={15}/>} {userName === "User not found" ? "Recipient ID not found" : `Verified recipient: ${userName}`}</div>}
//                 </section>
//               )}
//               {isPromoUser && <div className="wt-promo"><Sparkles size={15} style={{display:"inline",verticalAlign:"middle",marginRight:7,color:"#c2a98f"}}/>The system will automatically select the recipient for this promo transfer.</div>}

//               <section className="wt-field">
//                 <div className="wt-label-row">
//                   <label className="wt-label">{isPromoUser ? "1." : "2."} Transfer amount (minimum $10 USDT)</label>
//                   {!isPromoUser && <button type="button" className="wt-max" style={{position:"static",transform:"none"}} onClick={() => setAmount(String(transferableBalance))} disabled={transferableBalance < 10}>Use Max ({`$${transferableBalance.toFixed(2)}`})</button>}
//                 </div>
//                 <div className="wt-input-wrap">
//                   <input className="wt-input wt-amount-input" type="number" min="10" max={isPromoUser ? 1000 : transferableBalance} step={isPromoUser ? "0.01" : "1"} placeholder={isPromoUser ? "Enter amount (10 - 1000 USDT)" : "Enter amount (Min 10.00 USDT)"} value={amount} onChange={(e) => setAmount(e.target.value)}/>
//                 </div>
//                 <div className="wt-chips">
//                   {[10,15,35,75,200].map((value) => <button type="button" key={value} className={`wt-chip ${Number(amount) === value ? "active" : ""}`} onClick={() => setAmount(String(value))}>${value}</button>)}
//                 </div>
//               </section>

//               <div className="wt-breakdown">
//                 <div className="wt-breakdown-item">Transfer amount: <strong>${validPreviewAmount ? numericAmount.toFixed(2) : "0.00"}</strong></div>
//                 <div className="wt-breakdown-item wt-breakdown-right">Recipient receives: <strong>${recipientAmountPreview.toFixed(2)} USDT</strong></div>
//               </div>

//               <section className="wt-password">
//                 <div className="wt-label-row"><label className="wt-label">Transaction password</label><span className="wt-helper">Secure verification</span></div>
//                 <div className="wt-password-wrap">
//                   <span className="wt-password-icon"><Lock size={16}/></span>
//                   <input className="wt-input" type="password" placeholder="Enter transaction password" value={transactionPassword} autoComplete="new-password" onChange={(e) => setTransactionPassword(e.target.value)}/>
//                 </div>
//               </section>

//               <div className="wt-hint">Need more balance? Deposit USDT to your Capital Wallet.{isLeaderUser && <span> · Keep at least $30 in your wallet after transfer.</span>}</div>

//               <footer className="wt-footer">
//                 <button type="button" className="wt-btn wt-cancel" onClick={onClose}>Cancel</button>
//                 <button type="button" className="wt-btn wt-submit" onClick={handleTransfer} disabled={loading}>
//                   {loading ? <><LoaderCircle size={15} className="animate-spin"/> Processing</> : <>Review &amp; send transfer <ArrowRight size={15}/></>}
//                 </button>
//               </footer>
//             </main>
//           </section>
//         </div>
//       )}

//       <SuccessModal isOpen={successOpen} onClose={handleSuccessClose} type="transfer" userId={userId} userName={userName} amount={amount} zIndex={10000}/>
//       <MessageModal isOpen={messageModal.open} onClose={() => setMessageModal({ ...messageModal, open: false })} title={messageModal.title} message={messageModal.message} type={messageModal.type} zIndex={11000}/>
//     </>
//   );
// };

// export default WalletTransferModal;





import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import SuccessModal from "./SuccessModal";
import MessageModal from "./MessageModal";
import {
  Send,
  User,
  Lock,
  Wallet,
  ArrowRightLeft,
  X,
  XCircle,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  LoaderCircle,
} from "lucide-react";

const WalletTransferModal = ({ onClose }) => {
  const [userId, setUserId] = useState("");
  const [userName, setUserName] = useState("");
  const [amount, setAmount] = useState("");
  const [transactionPassword, setTransactionPassword] = useState("");
  const [senderBalance, setSenderBalance] = useState(null);
  const [successOpen, setSuccessOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const { user: loggedInUser, token } = useAuth();

  const [messageModal, setMessageModal] = useState({
    open: false,
    title: "",
    message: "",
    type: "info",
  });

  const isLeaderUser = String(loggedInUser?.role || "").toLowerCase() === "leader";
  const isPromoUser = String(loggedInUser?.role || "").toLowerCase() === "promo";
  const LEADER_MINIMUM_RESERVE = 30;

  // Leaders can transfer only the amount above their mandatory $30 reserve.
  const transferableBalance = senderBalance === null
    ? 0
    : Math.max(0, Number(senderBalance || 0) - (isLeaderUser ? LEADER_MINIMUM_RESERVE : 0));

  const showMessage = (title, message, type = "error") => {
    setMessageModal({ open: true, title, message, type });
  };

  // Fetch sender wallet balance
  useEffect(() => {
    if (!loggedInUser?.userId || !token) return;

    const fetchSenderBalance = async () => {
      try {
        const res = await api.get(
          `/user/${loggedInUser.userId}?t=${new Date().getTime()}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setSenderBalance(res.data.user.walletBalance || 0);
      } catch (err) {
        setSenderBalance(0);
        console.error(err);
      }
    };

    fetchSenderBalance();
  }, [loggedInUser?.userId, token]);

  // Fetch recipient name
  const fetchUserName = async (idToFetch) => {
    if (isPromoUser) return;

    const trimmedId = (idToFetch || userId).trim();

    if (!trimmedId) {
      setUserName("");
      return;
    }

    try {
      const res = await api.get(
        `/user/${trimmedId}?t=${new Date().getTime()}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setUserName(res.data.user?.name || "User not found");
    } catch {
      setUserName("User not found");
    }
  };

  // Handle transfer
  const handleTransfer = async () => {
    const amt = Number(amount);

    if (!isPromoUser && (!Number.isFinite(amt) || amt < 10 || !Number.isInteger(amt))) {
      return showMessage(
        "Invalid Amount",
        "Enter a whole-number amount of at least $10.",
        "error"
      );
    }

    if (isLeaderUser && amt > transferableBalance) {
      return showMessage(
        "Minimum Balance Required",
        `A leader must keep at least $30 in the wallet. You can transfer up to $${transferableBalance.toFixed(2)}.`,
        "error"
      );
    }

    if (!transactionPassword) {
      return showMessage(
        "Password Required",
        "Enter transaction password.",
        "error"
      );
    }

    if (isPromoUser) {
      if (amt < 10 || amt > 1000) {
        return showMessage(
          "Invalid Amount",
          "Promo transfer amount must be between $10 and $1000.",
          "error"
        );
      }
    } else {
      const trimmedId = userId.trim();

      if (
        !trimmedId ||
        !Number.isFinite(amt) ||
        amt < 10 ||
        !Number.isInteger(amt) ||
        !userName ||
        userName === "User not found"
      ) {
        return showMessage(
          "Invalid Details",
          "Enter a valid recipient and a whole-number amount of at least $10.",
          "error"
        );
      }

      if (trimmedId === String(loggedInUser.userId)) {
        return showMessage(
          "Invalid Recipient",
          "You cannot transfer to yourself.",
          "error"
        );
      }

      if (amt > transferableBalance) {
        const message = isLeaderUser
          ? `You must keep at least $30 in your wallet. Maximum transferable amount: $${transferableBalance.toFixed(2)}.`
          : `Available balance: $${Number(senderBalance || 0).toFixed(2)}`;

        return showMessage("Insufficient Transferable Balance", message, "error");
      }
    }

    setLoading(true);

    try {
      let endpoint = "/wallet/transfer";

      // Sender identity is taken from the authenticated token on the server.
      // Never trust a sender ID supplied by the browser.
      let payload = {
        toUserId: userId.trim(),
        amount: amt,
        transactionPassword,
      };

      if (isPromoUser) {
        endpoint = "/wallet/promo-transfer";
        payload = { amount: amt, transactionPassword };
      } else if (isLeaderUser) {
        endpoint = "/wallet/leader-transfer";
      }

      const res = await api.post(endpoint, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (isPromoUser) {
        setUserId(res.data.generatedId);
        setUserName(res.data.name);
      }

      if (!isPromoUser && senderBalance !== null) {
        setSenderBalance(Math.max(0, Number(senderBalance) - amt));
      }

      setSuccessOpen(true);
    } catch (error) {
      const errorMsg =
        error.response?.data?.message ||
        "Transfer failed due to a server error.";

      showMessage("Transfer Failed", errorMsg, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleSuccessClose = () => {
    setSuccessOpen(false);
    setUserId("");
    setUserName("");
    setAmount("");
    setTransactionPassword("");
    onClose();
  };

  const formattedBalance =
    senderBalance !== null
      ? `$${(
          Math.floor(Number(senderBalance) * 100) / 100
        ).toFixed(2)}`
      : "...";

  const numericAmount = Number(amount || 0);
  const validPreviewAmount = Number.isFinite(numericAmount) && numericAmount > 0;
  const recipientAmountPreview = validPreviewAmount ? numericAmount : 0;

  return (
    <>
      <style>{`
        .wt-overlay{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(8,7,6,.88);backdrop-filter:blur(13px);font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#102A56}
        .wt-overlay *{box-sizing:border-box}
        .wt-modal{width:min(100%,850px);max-height:95vh;overflow:auto;border:1px solid rgba(194,169,143,.35);border-radius:23px;background:#FFFFFF;box-shadow:0 30px 100px #000a}
        .wt-hero{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:24px 27px;border:1px solid #EAF1FC;border-radius:22px;background:linear-gradient(110deg,#082E70,#F5F8FE)}
        .wt-hero-left{min-width:0}
        .wt-pill{display:inline-flex;align-items:center;gap:7px;padding:6px 10px;border:1px solid #D6A51D;border-radius:30px;background:#EAF1FC;color:#082E70;font-size:8px;font-weight:950;letter-spacing:1px;text-transform:uppercase}
        .wt-title{margin:12px 0 5px;color:#FFFFFF;font-size:clamp(21px,4vw,30px);font-weight:950;letter-spacing:-1px}
        .wt-title span{color:#D6A51D}
        .wt-description{max-width:540px;margin:0;color:#607493;font-size:11px;line-height:1.65}
        .wt-balance{min-width:178px;padding:14px 15px;border:1px solid #D6A51D;border-radius:15px;background:#FFFFFF}
        .wt-balance-label{color:#607493;font-size:8px;font-weight:900;letter-spacing:1px;text-transform:uppercase}
        .wt-balance-value{margin-top:7px;color:#D6A51D;font:950 24px ui-monospace,monospace;white-space:nowrap}
        .wt-balance-value small{color:#607493;font:800 9px Inter, sans-serif}
        .wt-form{margin-top:18px;padding:23px 25px;border:1px solid #D6A51D;border-radius:21px;background:linear-gradient(145deg,#082E70,#F1F6FF)}
        .wt-field{margin-bottom:19px}
        .wt-label-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:9px}
        .wt-label{color:#e5d5c5;font-size:10px;font-weight:950;letter-spacing:.3px;text-transform:uppercase}
        .wt-helper{color:#D6A51D;font-size:9px;font-weight:800}
        .wt-input-wrap{position:relative}
        .wt-input{width:100%;height:47px;padding:0 14px;border:1px solid #C7D7EB;border-radius:12px;outline:none;background:#FFFFFF;color:#102A56;font:12px ui-monospace,monospace;transition:border-color .2s,box-shadow .2s}
        .wt-input::placeholder{color:#78695d}
        .wt-input:focus{border-color:#D6A51D;box-shadow:0 0 0 3px #D6A51D20}
        .wt-amount-input{padding-right:78px;font-size:14px;font-weight:850}
        .wt-max{position:absolute;top:50%;right:9px;padding:7px 10px;border:1px solid #D6A51D;border-radius:8px;background:#EAF1FC;color:#082E70;font-size:8px;font-weight:950;cursor:pointer;transform:translateY(-50%)}
        .wt-max:disabled{opacity:.4;cursor:not-allowed}
        .wt-recipient-state{display:flex;align-items:center;gap:8px;margin-top:9px;padding:10px 12px;border:1px solid #D6A51D;border-radius:10px;background:#F1F6FF;color:#d7c4b1;font-size:10px;font-weight:800;overflow-wrap:anywhere}
        .wt-recipient-state.invalid{border-color:#765046;color:#d58c78}
        .wt-promo{padding:13px;border:1px solid #D6A51D;border-radius:11px;background:#F1F6FF;color:#526987;font-size:10px;line-height:1.5}
        .wt-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
        .wt-chip{min-width:43px;padding:8px 11px;border:1px solid #C7D7EB;border-radius:9px;background:#F5F8FE;color:#526987;font-size:10px;font-weight:900;cursor:pointer;transition:.15s}
        .wt-chip:hover,.wt-chip.active{border-color:#D6A51D;background:#EAF1FC;color:#0D4A9B}
        .wt-breakdown{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:15px;padding:14px 15px;border:1px solid #C7D7EB;border-radius:13px;background:#FFFFFF}
        .wt-breakdown-item{color:#607493;font-size:10px}
        .wt-breakdown-item strong{color:#D6A51D;font:900 11px ui-monospace,monospace}
        .wt-breakdown-right{text-align:right}
        .wt-breakdown-right strong{color:#0D4A9B;font-size:13px}
        .wt-password{margin-top:19px}
        .wt-password-wrap{position:relative}
        .wt-password-icon{position:absolute;top:50%;left:13px;display:flex;color:#a88e75;transform:translateY(-50%)}
        .wt-password .wt-input{padding-left:40px}
        .wt-hint{margin-top:14px;color:#607493;font-size:9px;line-height:1.5}
        .wt-hint a{color:#D6A51D;font-weight:900;text-decoration:none}
        .wt-footer{display:flex;gap:10px;margin-top:16px}
        .wt-btn{min-height:47px;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:11px;font-size:10px;font-weight:950;letter-spacing:.7px;text-transform:uppercase;cursor:pointer}
        .wt-cancel{width:27%;border:1px solid #C7D7EB;background:#FFFFFF;color:#526987}
        .wt-submit{flex:1;border:1px solid #D6A51D;background:linear-gradient(110deg,#D6A51D,#0D4A9B);color:#FFFFFF}
        .wt-submit:disabled{opacity:.45;cursor:not-allowed}
        @media(max-width:620px){.wt-overlay{align-items:flex-end;padding:0}.wt-modal{width:100%;max-height:97dvh;border-radius:22px 22px 0 0}.wt-hero{align-items:flex-start;flex-direction:column;padding:18px 17px;border-radius:0 0 17px 17px}.wt-balance{width:100%;min-width:0}.wt-form{margin:12px 10px 10px;padding:17px 15px;border-radius:17px}.wt-footer{padding-bottom:calc(5px + env(safe-area-inset-bottom))}}
        @media(max-width:380px){.wt-title{font-size:21px}.wt-breakdown{align-items:flex-start;flex-direction:column}.wt-breakdown-right{text-align:left}}

        /* ONPASSIVE GLOBAL contrast and surface refinement */
        .wt-overlay{background:rgba(8,46,112,.58)!important;color:#102A56!important}
        .wt-modal{background:#FFFFFF!important;border:1px solid #D6A51D!important;color:#102A56!important}
        .wt-hero{background:linear-gradient(110deg,#082E70,#1454A6)!important;border:0!important;border-bottom:2px solid #D6A51D!important}
        .wt-pill{background:rgba(255,255,255,.12)!important;border-color:#F4D46A!important;color:#FFE58A!important}
        .wt-title{color:#FFFFFF!important}
        .wt-title span{color:#F4D46A!important}
        .wt-description{color:#EAF1FF!important}
        .wt-balance{background:#FFFFFF!important;border:1px solid #D6A51D!important}
        .wt-balance-label{color:#526987!important}
        .wt-balance-value{color:#0D4A9B!important}
        .wt-balance-value small{color:#607493!important}
        .wt-form{background:#FFFFFF!important;border:1px solid #D8E3F3!important}
        .wt-label{color:#082E70!important}
        .wt-helper{color:#9A720A!important}
        .wt-input{background:#FFFFFF!important;color:#102A56!important;border:1px solid #B9CBE3!important}
        .wt-input::placeholder{color:#8292A8!important}
        .wt-input:focus{border-color:#0D4A9B!important;box-shadow:0 0 0 3px rgba(13,74,155,.12)!important}
        .wt-max{background:#EAF1FC!important;border-color:#D6A51D!important;color:#082E70!important}
        .wt-recipient-state{background:#F1F6FF!important;border-color:#D6A51D!important;color:#0D3B82!important}
        .wt-recipient-state.invalid{background:#FFF5F4!important;border-color:#E3A39D!important;color:#B42318!important}
        .wt-promo{background:#F1F6FF!important;border-color:#D6A51D!important;color:#526987!important}
        .wt-chip{background:#F5F8FE!important;border-color:#C7D7EB!important;color:#526987!important}
        .wt-chip:hover,.wt-chip.active{background:#EAF2FF!important;border-color:#D6A51D!important;color:#082E70!important}
        .wt-breakdown{background:#F5F8FE!important;border-color:#C7D7EB!important}
        .wt-breakdown-item{color:#526987!important}
        .wt-breakdown-item strong,.wt-breakdown-right strong{color:#0D4A9B!important}
        .wt-password-icon{color:#0D4A9B!important}
        .wt-hint{color:#607493!important}
        .wt-hint a{color:#0D4A9B!important}
        .wt-cancel{background:#FFFFFF!important;border-color:#B9CBE3!important;color:#082E70!important}
        .wt-submit{background:linear-gradient(110deg,#F4D46A,#D6A51D)!important;border:1px solid #B18412!important;color:#082E70!important;box-shadow:0 5px 14px rgba(214,165,29,.20)!important}
        .wt-submit:disabled{opacity:.48!important}

      `}</style>

      {!successOpen && (
        <div className="wt-overlay">
          <section className="wt-modal" role="dialog" aria-modal="true" aria-label="P2P capital wallet transfer">
            <header className="wt-hero">
              <div className="wt-hero-left">
                <div className="wt-pill"><ArrowRightLeft size={11}/> Secure · Instant transfer</div>
                <h2 className="wt-title">P2P Capital Wallet <span>Transfer</span></h2>
                <p className="wt-description">Send USDT from your Capital Wallet directly to another member's Capital Wallet. Minimum transfer $10 USDT.</p>
              </div>
              <div className="wt-balance">
                <div className="wt-balance-label">Available capital wallet</div>
                <div className="wt-balance-value">{formattedBalance} <small>USDT</small></div>
                {isLeaderUser && <div className="wt-helper" style={{marginTop:5}}>After $30 reserve: ${transferableBalance.toFixed(2)} usable</div>}
              </div>
            </header>

            <main className="wt-form">
              {!isPromoUser && (
                <section className="wt-field">
                  <div className="wt-label-row"><label className="wt-label">1. Recipient member ID</label><span className="wt-helper">Member lookup</span></div>
                  <div className="wt-input-wrap">
                    <input className="wt-input" type="text" inputMode="numeric" placeholder="Enter recipient member ID (e.g. UIN123456)" value={userId} onChange={(e) => {setUserId(e.target.value); if (e.target.value.trim().length >= 4) fetchUserName(e.target.value); else setUserName("");}} onBlur={() => fetchUserName()} />
                  </div>
                  {userName && <div className={`wt-recipient-state ${userName === "User not found" ? "invalid" : ""}`}>{userName === "User not found" ? <XCircle size={15}/> : <CheckCircle2 size={15}/>} {userName === "User not found" ? "Recipient ID not found" : `Verified recipient: ${userName}`}</div>}
                </section>
              )}
              {isPromoUser && <div className="wt-promo"><Sparkles size={15} style={{display:"inline",verticalAlign:"middle",marginRight:7,color:"#D6A51D"}}/>The system will automatically select the recipient for this promo transfer.</div>}

              <section className="wt-field">
                <div className="wt-label-row">
                  <label className="wt-label">{isPromoUser ? "1." : "2."} Transfer amount (minimum $10 USDT)</label>
                  {!isPromoUser && <button type="button" className="wt-max" style={{position:"static",transform:"none"}} onClick={() => setAmount(String(transferableBalance))} disabled={transferableBalance < 10}>Use Max ({`$${transferableBalance.toFixed(2)}`})</button>}
                </div>
                <div className="wt-input-wrap">
                  <input className="wt-input wt-amount-input" type="number" min="10" max={isPromoUser ? 1000 : transferableBalance} step={isPromoUser ? "0.01" : "1"} placeholder={isPromoUser ? "Enter amount (10 - 1000 USDT)" : "Enter amount (Min 10.00 USDT)"} value={amount} onChange={(e) => setAmount(e.target.value)}/>
                </div>
                <div className="wt-chips">
                  {[10,15,35,75,200].map((value) => <button type="button" key={value} className={`wt-chip ${Number(amount) === value ? "active" : ""}`} onClick={() => setAmount(String(value))}>${value}</button>)}
                </div>
              </section>

              <div className="wt-breakdown">
                <div className="wt-breakdown-item">Transfer amount: <strong>${validPreviewAmount ? numericAmount.toFixed(2) : "0.00"}</strong></div>
                <div className="wt-breakdown-item wt-breakdown-right">Recipient receives: <strong>${recipientAmountPreview.toFixed(2)} USDT</strong></div>
              </div>

              <section className="wt-password">
                <div className="wt-label-row"><label className="wt-label">Transaction password</label><span className="wt-helper">Secure verification</span></div>
                <div className="wt-password-wrap">
                  <span className="wt-password-icon"><Lock size={16}/></span>
                  <input className="wt-input" type="password" placeholder="Enter transaction password" value={transactionPassword} autoComplete="new-password" onChange={(e) => setTransactionPassword(e.target.value)}/>
                </div>
              </section>

              <div className="wt-hint">Need more balance? Deposit USDT to your Capital Wallet.{isLeaderUser && <span> · Keep at least $30 in your wallet after transfer.</span>}</div>

              <footer className="wt-footer">
                <button type="button" className="wt-btn wt-cancel" onClick={onClose}>Cancel</button>
                <button type="button" className="wt-btn wt-submit" onClick={handleTransfer} disabled={loading}>
                  {loading ? <><LoaderCircle size={15} className="animate-spin"/> Processing</> : <>Review &amp; send transfer <ArrowRight size={15}/></>}
                </button>
              </footer>
            </main>
          </section>
        </div>
      )}

      <SuccessModal isOpen={successOpen} onClose={handleSuccessClose} type="transfer" userId={userId} userName={userName} amount={amount} zIndex={10000}/>
      <MessageModal isOpen={messageModal.open} onClose={() => setMessageModal({ ...messageModal, open: false })} title={messageModal.title} message={messageModal.message} type={messageModal.type} zIndex={11000}/>
    </>
  );
};

export default WalletTransferModal;
