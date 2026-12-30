 

 



// // import React, { useEffect, useState } from "react";
// // import api from "../../api/axios";
// // import { QRCodeCanvas } from "qrcode.react";
// // import {
// //   Copy,
// //   CheckCircle2,
// //   AlertTriangle,
// //   X,
// //   Wallet,
// //   QrCode,
// //   RefreshCcw,
// //   ShieldCheck,
// //   Sparkles,
// //   Clock3,
// //   ArrowRight,
// //   CircleCheck,
// //   Info,
// // } from "lucide-react";

// // export default function DepositModal({ onClose, user, userId }) {
// //   const [address, setAddress] = useState("");
// //   const [amount, setAmount] = useState("");
// //   const [step, setStep] = useState("amount");
// //   const [loading, setLoading] = useState(true);
// //   const [copied, setCopied] = useState(false);
// //   const [verifying, setVerifying] = useState(false);
// //   const [popup, setPopup] = useState(null);
// //   const [successMessage, setSuccessMessage] = useState("");

// //   useEffect(() => {
// //     if (userId) fetchDepositAddress();
// //   }, [userId]);

// //   const fetchDepositAddress = async () => {
// //     try {
// //       setLoading(true);
// //       const token = localStorage.getItem("token");

// //       const res = await api.get("/deposit/get-address", {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });

// //       setAddress(res.data.address || "");
// //     } catch (err) {
// //       console.error("Failed to fetch deposit address:", err);
// //       setPopup({
// //         type: "error",
// //         title: "Address unavailable",
// //         message:
// //           "We couldn't load your deposit address. Please close this window and try again.",
// //       });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const copyText = async () => {
// //     if (!address) return;

// //     try {
// //       if (navigator.clipboard?.writeText) {
// //         await navigator.clipboard.writeText(address);
// //       } else {
// //         const ta = document.createElement("textarea");
// //         ta.value = address;
// //         ta.style.position = "fixed";
// //         ta.style.opacity = "0";
// //         document.body.appendChild(ta);
// //         ta.select();
// //         document.execCommand("copy");
// //         document.body.removeChild(ta);
// //       }

// //       setCopied(true);
// //       setTimeout(() => setCopied(false), 2000);
// //     } catch {
// //       setPopup({
// //         type: "error",
// //         title: "Copy unsuccessful",
// //         message: "Please select and copy your wallet address manually.",
// //       });
// //     }
// //   };

// //   const handleContinueToPayment = () => {
// //     const numericAmount = Number(amount);
// //     if (!Number.isFinite(numericAmount) || numericAmount < 5) {
// //       setPopup({
// //         type: "error",
// //         title: "Minimum deposit is $5",
// //         message: "Please enter a valid deposit amount of at least $5 to continue."
// //       });
// //       return;
// //     }
// //     if (!address) {
// //       setPopup({ type: "error", title: "Address unavailable", message: "Please try again in a moment." });
// //       return;
// //     }
// //     setStep("payment");
// //   };

// //   const handleVerifyDeposit = async () => {
// //     if (verifying || !address || Number(amount) < 5) return;

// //     try {
// //       setVerifying(true);
// //       const token = localStorage.getItem("token");

// //       const response = await api.post(
// //         "/deposit/verify-deposit",
// //         { amount: Number(amount) },
// //         {
// //           headers: { Authorization: `Bearer ${token}` },
// //         }
// //       );

// //       if (response.data?.success) {
// //         setSuccessMessage(
// //           response.data.message ||
// //             "Your payment has been confirmed. The received funds have been credited to your wallet."
// //         );
// //         setPopup({ type: "success" });
// //       } else {
// //         setPopup({
// //           type: "pending",
// //           title: "Deposit not detected yet",
// //           message:
// //             response.data?.message ||
// //             "No payment has been detected yet. Please send the USDT first. Your wallet will be credited only after the payment is detected and confirmed on the blockchain.",
// //         });
// //       }
// //     } catch (error) {
// //       const serverMessage = error.response?.data?.message;

// //       setPopup({
// //         type: "pending",
// //         title: "Deposit is still pending",
// //         message:
// //           serverMessage ||
// //           "No confirmed payment was detected. If you have already sent USDT, wait for blockchain confirmation and submit again. Funds will reach your wallet only after successful verification.",
// //       });
// //     } finally {
// //       setVerifying(false);
// //     }
// //   };

// //   const closeSuccess = () => {
// //     onClose();
// //     window.location.reload();
// //   };

// //   return (
// //     <>
// //       <style>{`
// //         .hp-deposit-overlay {
// //           --hp-green: #08783f;
// //           --hp-dark: #07552e;
// //           position: fixed;
// //           inset: 0;
// //           z-index: 1000;
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           padding: 14px;
// //           background: rgba(8, 25, 16, .72);
// //           backdrop-filter: blur(7px);
// //           font-family: Inter, Arial, sans-serif;
// //         }

// //         .hp-deposit-overlay *,
// //         .hp-result-overlay * {
// //           box-sizing: border-box;
// //         }

// //         .hp-deposit-modal {
// //           width: 100%;
// //           max-width: 420px;
// //           max-height: 92vh;
// //           overflow: hidden;
// //           display: flex;
// //           flex-direction: column;
// //           border: 1px solid #dcebd9;
// //           border-radius: 20px;
// //           background: #fff;
// //           box-shadow: 0 25px 75px rgba(0,0,0,.3);
// //           animation: hpModalIn .25s ease-out;
// //         }

// //         @keyframes hpModalIn {
// //           from { opacity: 0; transform: translateY(14px) scale(.97); }
// //           to { opacity: 1; transform: translateY(0) scale(1); }
// //         }

// //         .hp-deposit-header {
// //           display: flex;
// //           align-items: center;
// //           justify-content: space-between;
// //           gap: 10px;
// //           padding: 16px 18px;
// //           background: linear-gradient(115deg, #07552e, #087c43);
// //           border-bottom: 3px solid #e3b943;
// //           flex-shrink: 0;
// //         }

// //         .hp-deposit-title {
// //           display: flex;
// //           align-items: center;
// //           gap: 11px;
// //           min-width: 0;
// //         }

// //         .hp-deposit-icon {
// //           display: grid;
// //           place-items: center;
// //           width: 42px;
// //           height: 42px;
// //           flex-shrink: 0;
// //           color: #ffe18a;
// //           background: #ffffff18;
// //           border: 1px solid #ffffff35;
// //           border-radius: 13px;
// //         }

// //         .hp-deposit-heading {
// //           color: white;
// //           font-size: 15px;
// //           font-weight: 950;
// //           letter-spacing: .5px;
// //         }

// //         .hp-deposit-network {
// //           display: inline-flex;
// //           margin-left: 6px;
// //           padding: 3px 6px;
// //           border: 1px solid #f2d16e;
// //           border-radius: 5px;
// //           color: #ffe38b;
// //           font-size: 8px;
// //           font-weight: 900;
// //           vertical-align: middle;
// //         }

// //         .hp-deposit-subtitle {
// //           margin-top: 4px;
// //           color: #d4e9d9;
// //           font-size: 10px;
// //         }

// //         .hp-deposit-close {
// //           display: grid;
// //           place-items: center;
// //           width: 33px;
// //           height: 33px;
// //           flex-shrink: 0;
// //           border: 1px solid #ffffff30;
// //           border-radius: 10px;
// //           background: #ffffff12;
// //           color: white;
// //           cursor: pointer;
// //           transition: .2s;
// //         }

// //         .hp-deposit-close:hover {
// //           background: #dc2626;
// //           border-color: #dc2626;
// //         }

// //         .hp-deposit-body {
// //           padding: 17px;
// //           overflow-y: auto;
// //           scrollbar-width: thin;
// //         }

// //         .hp-deposit-instruction {
// //           display: flex;
// //           align-items: flex-start;
// //           gap: 9px;
// //           padding: 12px;
// //           margin-bottom: 14px;
// //           border: 1px solid #d7ead8;
// //           border-radius: 12px;
// //           background: #f0f9ef;
// //           color: #24623a;
// //           font-size: 11px;
// //           line-height: 1.6;
// //           font-weight: 700;
// //         }

// //         .hp-deposit-instruction svg {
// //           flex-shrink: 0;
// //           color: var(--hp-green);
// //           margin-top: 1px;
// //         }

// //         .hp-deposit-qr-wrap {
// //           display: flex;
// //           justify-content: center;
// //           margin: 5px 0 15px;
// //         }

// //         .hp-deposit-qr {
// //           display: flex;
// //           flex-direction: column;
// //           align-items: center;
// //           padding: 12px 14px 10px;
// //           border: 1px solid #dce9d9;
// //           border-radius: 16px;
// //           background: white;
// //           box-shadow: 0 4px 16px #174d2510;
// //         }

// //         .hp-deposit-qr canvas {
// //           display: block;
// //           width: 148px !important;
// //           height: 148px !important;
// //           max-width: 100%;
// //         }

// //         .hp-deposit-qr-label {
// //           display: flex;
// //           align-items: center;
// //           gap: 5px;
// //           margin-top: 8px;
// //           color: #78907c;
// //           font-size: 9px;
// //           font-weight: 850;
// //           letter-spacing: 1px;
// //           text-transform: uppercase;
// //         }

// //         .hp-deposit-label {
// //           display: block;
// //           margin: 0 0 7px 2px;
// //           color: #42624b;
// //           font-size: 10px;
// //           font-weight: 900;
// //           letter-spacing: .5px;
// //           text-transform: uppercase;
// //         }

// //         .hp-deposit-address {
// //           display: flex;
// //           gap: 7px;
// //           width: 100%;
// //           margin-bottom: 15px;
// //         }

// //         .hp-deposit-address input {
// //           width: 100%;
// //           min-width: 0;
// //           padding: 11px 9px;
// //           border: 1px solid #dce8dc;
// //           border-radius: 9px;
// //           outline: none;
// //           background: #f7faf6;
// //           color: #254d32;
// //           font-family: monospace;
// //           font-size: 10px;
// //           font-weight: 700;
// //         }

// //         .hp-deposit-copy {
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           gap: 5px;
// //           min-width: 85px;
// //           padding: 0 11px;
// //           border: 1px solid var(--hp-green);
// //           border-radius: 9px;
// //           background: var(--hp-green);
// //           color: white;
// //           font-size: 10px;
// //           font-weight: 900;
// //           cursor: pointer;
// //         }

// //         .hp-deposit-copy.copied {
// //           border-color: #b9dfc0;
// //           background: #eaf7ec;
// //           color: #08783f;
// //         }

// //         .hp-deposit-verify {
// //           display: flex;
// //           justify-content: center;
// //           align-items: center;
// //           gap: 8px;
// //           width: 100%;
// //           min-height: 46px;
// //           padding: 11px;
// //           border: 1px solid #d4ae45;
// //           border-radius: 10px;
// //           background: linear-gradient(100deg, #08783f, #07552e);
// //           color: #fff;
// //           box-shadow: 0 4px 12px #08783f20;
// //           font-size: 12px;
// //           font-weight: 950;
// //           cursor: pointer;
// //           transition: .2s;
// //         }

// //         .hp-deposit-verify:hover:not(:disabled) {
// //           transform: translateY(-1px);
// //           box-shadow: 0 6px 16px #08783f30;
// //         }

// //         .hp-deposit-verify:disabled {
// //           opacity: .65;
// //           cursor: wait;
// //         }

// //         .hp-deposit-warning {
// //           display: flex;
// //           align-items: flex-start;
// //           gap: 8px;
// //           margin-top: 13px;
// //           padding: 11px;
// //           border: 1px solid #f1d7a5;
// //           border-radius: 10px;
// //           background: #fff9eb;
// //           color: #805b19;
// //           font-size: 10px;
// //           font-weight: 700;
// //           line-height: 1.6;
// //         }

// //         .hp-deposit-warning svg {
// //           flex-shrink: 0;
// //           color: #c18c22;
// //         }

// //         .hp-deposit-secure {
// //           display: flex;
// //           justify-content: center;
// //           align-items: center;
// //           gap: 5px;
// //           margin-top: 13px;
// //           color: #8a9a8d;
// //           font-size: 9px;
// //           font-weight: 750;
// //         }

// //         .hp-amount-step { text-align: center; padding: 8px 2px 4px; }
// //         .hp-amount-badge { width: 58px; height: 58px; margin: 0 auto 13px; display: grid; place-items: center; border-radius: 17px; color: #08783f; background: #eaf7ed; }
// //         .hp-amount-title { margin: 0; color: #173b29; font-size: 20px; font-weight: 950; }
// //         .hp-amount-description { margin: 8px auto 20px; max-width: 290px; color: #718078; font-size: 11px; line-height: 1.6; }
// //         .hp-amount-input-wrap { text-align: left; margin-bottom: 14px; }
// //         .hp-amount-input { width: 100%; padding: 14px; border: 1px solid #cfe2d2; border-radius: 11px; outline: none; color: #17452b; background: #f7fbf7; font-size: 20px; font-weight: 850; }
// //         .hp-amount-input:focus { border-color: #08783f; box-shadow: 0 0 0 3px #08783f18; }
// //         .hp-amount-hint { margin-top: 7px; color: #718078; font-size: 10px; }
// //         .hp-payment-credit-note { display: flex; gap: 8px; align-items: flex-start; margin: 12px 0; padding: 11px; border: 1px solid #d5ead9; border-radius: 10px; background: #f1faf3; color: #286641; font-size: 10px; font-weight: 750; line-height: 1.6; }
// //         .hp-payment-credit-note svg { flex-shrink: 0; }
// //         .hp-deposit-back { width: 100%; margin-top: 9px; padding: 9px; border: 1px solid #dce8dc; border-radius: 9px; background: #fff; color: #587061; font-size: 11px; font-weight: 800; cursor: pointer; }

// //         .hp-deposit-loading {
// //           display: flex;
// //           flex-direction: column;
// //           align-items: center;
// //           justify-content: center;
// //           gap: 12px;
// //           min-height: 230px;
// //           color: var(--hp-green);
// //         }

// //         .hp-deposit-loading p {
// //           margin: 0;
// //           color: #708576;
// //           font-size: 10px;
// //           font-weight: 850;
// //           letter-spacing: 1px;
// //         }

// //         /* Custom pending and success popup */

// //         .hp-result-overlay {
// //           position: fixed;
// //           inset: 0;
// //           z-index: 2100;
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           padding: 16px;
// //           background: rgba(7, 22, 14, .70);
// //           backdrop-filter: blur(7px);
// //           font-family: Inter, Arial, sans-serif;
// //           animation: hpFadeIn .2s ease-out;
// //         }

// //         @keyframes hpFadeIn {
// //           from { opacity: 0; }
// //           to { opacity: 1; }
// //         }

// //         .hp-result-card {
// //           position: relative;
// //           width: 100%;
// //           max-width: 410px;
// //           overflow: hidden;
// //           padding: 30px 25px 25px;
// //           border: 1px solid #e3eee6;
// //           border-radius: 23px;
// //           background: #fff;
// //           text-align: center;
// //           box-shadow: 0 25px 80px rgba(0,0,0,.3);
// //           animation: hpResultIn .28s ease-out;
// //         }

// //         @keyframes hpResultIn {
// //           from { opacity: 0; transform: translateY(15px) scale(.96); }
// //           to { opacity: 1; transform: translateY(0) scale(1); }
// //         }

// //         .hp-result-top {
// //           position: absolute;
// //           top: 0;
// //           left: 0;
// //           right: 0;
// //           height: 5px;
// //           background: linear-gradient(90deg, #08783f, #5bc98c);
// //         }

// //         .hp-result-icon {
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           width: 88px;
// //           height: 88px;
// //           margin: 5px auto 20px;
// //           border-radius: 50%;
// //         }

// //         .hp-result-icon.pending {
// //           color: #b7791f;
// //           background: #fff7e6;
// //           border: 1px solid #f4d9a2;
// //           box-shadow: 0 0 0 8px #fffaf0;
// //         }

// //         .hp-result-icon.success {
// //           color: #078044;
// //           background: #e9f9ef;
// //           border: 1px solid #b9e8c9;
// //           box-shadow: 0 0 0 8px #f3fbf5;
// //           animation: hpSuccessPop .45s ease-out;
// //         }

// //         .hp-result-icon.error {
// //           color: #dc5555;
// //           background: #fff0f0;
// //           border: 1px solid #f4caca;
// //           box-shadow: 0 0 0 8px #fff7f7;
// //         }

// //         @keyframes hpSuccessPop {
// //           0% { transform: scale(.7); }
// //           70% { transform: scale(1.12); }
// //           100% { transform: scale(1); }
// //         }

// //         .hp-result-eyebrow {
// //           margin-bottom: 8px;
// //           color: #8b9b90;
// //           font-size: 9px;
// //           font-weight: 900;
// //           letter-spacing: 2px;
// //           text-transform: uppercase;
// //         }

// //         .hp-result-title {
// //           margin: 0;
// //           color: #18382a;
// //           font-size: 25px;
// //           font-weight: 950;
// //           letter-spacing: -.7px;
// //         }

// //         .hp-result-description {
// //           max-width: 320px;
// //           margin: 12px auto 0;
// //           color: #66746b;
// //           font-size: 13px;
// //           line-height: 1.8;
// //         }

// //         .hp-result-note {
// //           display: flex;
// //           align-items: flex-start;
// //           gap: 9px;
// //           margin-top: 20px;
// //           padding: 12px;
// //           border: 1px solid #f0e3c5;
// //           border-radius: 12px;
// //           background: #fffbf1;
// //           color: #806329;
// //           text-align: left;
// //           font-size: 10px;
// //           line-height: 1.6;
// //         }

// //         .hp-result-note svg {
// //           flex-shrink: 0;
// //           margin-top: 1px;
// //         }

// //         .hp-result-note.success-note {
// //           border-color: #d3ead9;
// //           background: #f1faf3;
// //           color: #287047;
// //         }

// //         .hp-result-actions {
// //           display: flex;
// //           flex-direction: column;
// //           gap: 9px;
// //           margin-top: 23px;
// //         }

// //         .hp-result-primary {
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           gap: 8px;
// //           width: 100%;
// //           min-height: 47px;
// //           padding: 12px 16px;
// //           border: 0;
// //           border-radius: 11px;
// //           background: linear-gradient(100deg, #08783f, #07552e);
// //           color: white;
// //           font-size: 12px;
// //           font-weight: 900;
// //           cursor: pointer;
// //           box-shadow: 0 6px 16px #08783f25;
// //           transition: .2s;
// //         }

// //         .hp-result-primary:hover {
// //           transform: translateY(-1px);
// //           box-shadow: 0 9px 20px #08783f35;
// //         }

// //         .hp-result-secondary {
// //           width: 100%;
// //           min-height: 42px;
// //           border: 1px solid #e3ebe5;
// //           border-radius: 10px;
// //           background: white;
// //           color: #718078;
// //           font-size: 11px;
// //           font-weight: 800;
// //           cursor: pointer;
// //         }

// //         @media (max-width: 420px) {
// //           .hp-deposit-overlay { padding: 10px; }
// //           .hp-deposit-modal { max-width: 100%; border-radius: 16px; }
// //           .hp-deposit-header { padding: 12px; }
// //           .hp-deposit-body { padding: 12px; }
// //           .hp-deposit-qr canvas {
// //             width: 135px !important;
// //             height: 135px !important;
// //           }
// //           .hp-deposit-heading { font-size: 13px; }
// //           .hp-deposit-address input { font-size: 9px; }
// //           .hp-result-card { padding: 27px 19px 21px; }
// //           .hp-result-title { font-size: 22px; }
// //           .hp-result-description { font-size: 12px; }
// //         }
// //       `}</style>

// //       {/* Deposit Modal */}
// //       <div className="hp-deposit-overlay">
// //         <div className="hp-deposit-modal">

// //           <div className="hp-deposit-header">
// //             <div className="hp-deposit-title">
// //               <div className="hp-deposit-icon">
// //                 <Wallet size={21} />
// //               </div>

// //               <div>
// //                 <div className="hp-deposit-heading">
// //                   DEPOSIT USDT
// //                   <span className="hp-deposit-network">BEP-20</span>
// //                 </div>

// //                 <div className="hp-deposit-subtitle">
// //                   Step 1: Send · Step 2: Verify
// //                 </div>
// //               </div>
// //             </div>

// //             <button
// //               type="button"
// //               onClick={onClose}
// //               className="hp-deposit-close"
// //               aria-label="Close deposit modal"
// //             >
// //               <X size={18} />
// //             </button>
// //           </div>

// //           <div className="hp-deposit-body">
// //             {loading ? (
// //               <div className="hp-deposit-loading">
// //                 <RefreshCcw size={28} className="animate-spin" />
// //                 <p>GENERATING DEPOSIT ADDRESS...</p>
// //               </div>
// //             ) : step === "amount" ? (
// //               <div className="hp-amount-step">
// //                 <div className="hp-amount-badge"><Wallet size={27} /></div>
// //                 <h2 className="hp-amount-title">Enter Deposit Amount</h2>
// //                 <p className="hp-amount-description">Choose how much USDT you want to deposit. Minimum deposit is $5.</p>
// //                 <div className="hp-amount-input-wrap">
// //                   <label className="hp-deposit-label" htmlFor="hp-deposit-amount">DEPOSIT AMOUNT (USD)</label>
// //                   <input id="hp-deposit-amount" className="hp-amount-input" type="number" min="5" step="0.01" inputMode="decimal" placeholder="Enter amount (minimum $5)" value={amount} onChange={(e) => setAmount(e.target.value)} />
// //                   <div className="hp-amount-hint">Minimum deposit: $5 USDT</div>
// //                 </div>
// //                 <button type="button" className="hp-deposit-verify" onClick={handleContinueToPayment} disabled={!address}>
// //                   CONTINUE TO PAYMENT <ArrowRight size={16} />
// //                 </button>
// //               </div>
// //             ) : (
// //               <>
// //                 <div className="hp-deposit-instruction">
// //                   <Sparkles size={16} />
// //                   <span>Send your selected USDT amount using BNB Smart Chain (BEP-20). Then select Submit Payment so the system can check the blockchain.</span>
// //                 </div>

// //                 <div className="hp-deposit-qr-wrap">
// //                   <div className="hp-deposit-qr">
// //                     {address ? (
// //                       <QRCodeCanvas
// //                         value={address}
// //                         size={148}
// //                         level="H"
// //                         includeMargin={true}
// //                       />
// //                     ) : (
// //                       <div className="flex h-[148px] w-[148px] items-center justify-center text-xs text-slate-400">
// //                         Address unavailable
// //                       </div>
// //                     )}

// //                     <div className="hp-deposit-qr-label">
// //                       <QrCode size={12} />
// //                       Scan to Pay
// //                     </div>
// //                   </div>
// //                 </div>

// //                 <label className="hp-deposit-label">
// //                   Deposit Wallet Address
// //                 </label>

// //                 <div className="hp-deposit-address">
// //                   <input
// //                     type="text"
// //                     readOnly
// //                     value={address}
// //                     onFocus={(e) => e.target.select()}
// //                     aria-label="Deposit wallet address"
// //                   />

// //                   <button
// //                     type="button"
// //                     onClick={copyText}
// //                     disabled={!address}
// //                     className={`hp-deposit-copy ${copied ? "copied" : ""}`}
// //                   >
// //                     {copied ? (
// //                       <>
// //                         <CheckCircle2 size={14} />
// //                         COPIED
// //                       </>
// //                     ) : (
// //                       <>
// //                         <Copy size={14} />
// //                         COPY
// //                       </>
// //                     )}
// //                   </button>
// //                 </div>

// //                 <button
// //                   type="button"
// //                   onClick={handleVerifyDeposit}
// //                   disabled={verifying || !address}
// //                   className="hp-deposit-verify"
// //                 >
// //                   {verifying ? (
// //                     <>
// //                       <RefreshCcw size={16} className="animate-spin" />
// //                       Checking Payment...
// //                     </>
// //                   ) : (
// //                     <>
// //                       <RefreshCcw size={16} />
// //                       SUBMIT PAYMENT
// //                     </>
// //                   )}
// //                 </button>

// //                 <div className="hp-payment-credit-note">
// //                   <ShieldCheck size={16} />
// //                   <span>Your payment will be credited to your wallet only after it is detected and successfully confirmed. Clicking Submit Payment does not itself add funds.</span>
// //                 </div>

// //                 <div className="hp-deposit-warning">
// //                   <AlertTriangle size={16} />
// //                   <span>
// //                     <strong>IMPORTANT:</strong> Send only USDT through
// //                     <strong> BNB Smart Chain (BEP-20)</strong>. Sending
// //                     through another network may result in loss of funds.
// //                   </span>
// //                 </div>

// //                 <div className="hp-deposit-secure">
// //                   <ShieldCheck size={13} />
// //                   Deposit · Helping Pools
// //                 </div>
// //               </>
// //             )}
// //           </div>
// //         </div>
// //       </div>

// //       {/* Custom Pending / Success / Error Popup */}
// //       {popup && (
// //         <div
// //           className="hp-result-overlay"
// //           role="dialog"
// //           aria-modal="true"
// //           aria-labelledby="hp-result-title"
// //         >
// //           <div className="hp-result-card">
// //             <div className="hp-result-top" />

// //             {popup.type === "pending" && (
// //               <>
// //                 <div className="hp-result-icon pending">
// //                   <Clock3 size={43} strokeWidth={1.8} />
// //                 </div>

// //                 <div className="hp-result-eyebrow">
// //                   PAYMENT STATUS
// //                 </div>

// //                 <h2 className="hp-result-title" id="hp-result-title">
// //                   {popup.title || "Deposit Pending"}
// //                 </h2>

// //                 <p className="hp-result-description">
// //                   {popup.message}
// //                 </p>

// //                 <div className="hp-result-note">
// //                   <Info size={16} />
// //                   <span>
// //                     Blockchain confirmations can take a little time.
// //                     Please make sure your transaction was sent using the
// //                     correct BEP-20 network.
// //                   </span>
// //                 </div>

// //                 <div className="hp-result-actions">
// //                   <button
// //                     type="button"
// //                     className="hp-result-primary"
// //                     onClick={() => {
// //                       setPopup(null);
// //                       handleVerifyDeposit();
// //                     }}
// //                   >
// //                     <RefreshCcw size={15} />
// //                     TRY AGAIN
// //                     <ArrowRight size={15} />
// //                   </button>

// //                   <button
// //                     type="button"
// //                     className="hp-result-secondary"
// //                     onClick={() => setPopup(null)}
// //                   >
// //                     OK, GOT IT
// //                   </button>
// //                 </div>
// //               </>
// //             )}

// //             {popup.type === "success" && (
// //               <>
// //                 <div className="hp-result-icon success">
// //                   <CircleCheck size={48} strokeWidth={1.8} />
// //                 </div>

// //                 <div className="hp-result-eyebrow">
// //                   TRANSACTION CONFIRMED
// //                 </div>

// //                 <h2 className="hp-result-title" id="hp-result-title">
// //                   Deposit Successful!
// //                 </h2>

// //                 <p className="hp-result-description">
// //                   {successMessage}
// //                 </p>

// //                 <div className="hp-result-note success-note">
// //                   <ShieldCheck size={16} />
// //                   <span>
// //                     Your payment has been verified by the system.
// //                     You can now continue using your Helping Pools account.
// //                   </span>
// //                 </div>

// //                 <div className="hp-result-actions">
// //                   <button
// //                     type="button"
// //                     className="hp-result-primary"
// //                     onClick={closeSuccess}
// //                   >
// //                     <CheckCircle2 size={16} />
// //                     DONE
// //                     <ArrowRight size={15} />
// //                   </button>
// //                 </div>
// //               </>
// //             )}

// //             {popup.type === "error" && (
// //               <>
// //                 <div className="hp-result-icon error">
// //                   <AlertTriangle size={43} />
// //                 </div>

// //                 <div className="hp-result-eyebrow">
// //                   SOMETHING WENT WRONG
// //                 </div>

// //                 <h2 className="hp-result-title" id="hp-result-title">
// //                   {popup.title || "Unable to continue"}
// //                 </h2>

// //                 <p className="hp-result-description">
// //                   {popup.message}
// //                 </p>

// //                 <div className="hp-result-actions">
// //                   <button
// //                     type="button"
// //                     className="hp-result-primary"
// //                     onClick={() => setPopup(null)}
// //                   >
// //                     OK, GOT IT
// //                   </button>
// //                 </div>
// //               </>
// //             )}
// //           </div>
// //         </div>
// //       )}
// //     </>
// //   );
// // }


 

 



// import React, { useEffect, useState } from "react";
// import api from "../../api/axios";
// import { QRCodeCanvas } from "qrcode.react";
// import {
//   Copy,
//   CheckCircle2,
//   AlertTriangle,
//   X,
//   Wallet,
//   QrCode,
//   RefreshCcw,
//   ShieldCheck,
//   Sparkles,
//   Clock3,
//   ArrowRight,
//   CircleCheck,
//   Info,
// } from "lucide-react";

// export default function DepositModal({ onClose, user, userId }) {
//   const [address, setAddress] = useState("");
//   const [amount, setAmount] = useState("");
//   const [step, setStep] = useState("amount");
//   const [loading, setLoading] = useState(true);
//   const [copied, setCopied] = useState(false);
//   const [verifying, setVerifying] = useState(false);
//   const [popup, setPopup] = useState(null);
//   const [successMessage, setSuccessMessage] = useState("");

//   useEffect(() => {
//     if (userId) fetchDepositAddress();
//   }, [userId]);

//   const fetchDepositAddress = async () => {
//     try {
//       setLoading(true);
//       const token = localStorage.getItem("token");

//       const res = await api.get("/deposit/get-address", {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setAddress(res.data.address || "");
//     } catch (err) {
//       console.error("Failed to fetch deposit address:", err);
//       setPopup({
//         type: "error",
//         title: "Address unavailable",
//         message:
//           "We couldn't load your deposit address. Please close this window and try again.",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const copyText = async () => {
//     if (!address) return;

//     try {
//       if (navigator.clipboard?.writeText) {
//         await navigator.clipboard.writeText(address);
//       } else {
//         const ta = document.createElement("textarea");
//         ta.value = address;
//         ta.style.position = "fixed";
//         ta.style.opacity = "0";
//         document.body.appendChild(ta);
//         ta.select();
//         document.execCommand("copy");
//         document.body.removeChild(ta);
//       }

//       setCopied(true);
//       setTimeout(() => setCopied(false), 2000);
//     } catch {
//       setPopup({
//         type: "error",
//         title: "Copy unsuccessful",
//         message: "Please select and copy your wallet address manually.",
//       });
//     }
//   };

//   const handleContinueToPayment = () => {
//     const numericAmount = Number(amount);
//     if (!Number.isFinite(numericAmount) || numericAmount < 5) {
//       setPopup({
//         type: "error",
//         title: "Minimum deposit is $5",
//         message: "Please enter a valid deposit amount of at least $5 to continue."
//       });
//       return;
//     }
//     if (!address) {
//       setPopup({ type: "error", title: "Address unavailable", message: "Please try again in a moment." });
//       return;
//     }
//     setStep("payment");
//   };

//   const handleVerifyDeposit = async () => {
//     if (verifying || !address || Number(amount) < 5) return;

//     try {
//       setVerifying(true);
//       const token = localStorage.getItem("token");

//       const response = await api.post(
//         "/deposit/verify-deposit",
//         { amount: Number(amount) },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       if (response.data?.success) {
//         setSuccessMessage(
//           response.data.message ||
//             "Your payment has been confirmed. The received funds have been credited to your wallet."
//         );
//         setPopup({ type: "success" });
//       } else {
//         setPopup({
//           type: "pending",
//           title: "Deposit not detected yet",
//           message:
//             response.data?.message ||
//             "No payment has been detected yet. Please send the USDT first. Your wallet will be credited only after the payment is detected and confirmed on the blockchain.",
//         });
//       }
//     } catch (error) {
//       const serverMessage = error.response?.data?.message;

//       setPopup({
//         type: "pending",
//         title: "Deposit is still pending",
//         message:
//           serverMessage ||
//           "No confirmed payment was detected. If you have already sent USDT, wait for blockchain confirmation and submit again. Funds will reach your wallet only after successful verification.",
//       });
//     } finally {
//       setVerifying(false);
//     }
//   };

//   const closeSuccess = () => {
//     onClose();
//     window.location.reload();
//   };

//   return (
//     <>
//       <style>{`
//         .dp-overlay{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(5,12,14,.88);backdrop-filter:blur(12px);font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#f2e9df}
//         .dp-overlay *{box-sizing:border-box}
//         .dp-modal{width:min(100%,900px);max-height:95vh;overflow:auto;border:1px solid #426b70;border-radius:22px;background:#102a34;box-shadow:0 28px 90px #0009}
//         .dp-head{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 25px;border-bottom:1px solid #24505a;background:linear-gradient(110deg,#153b49,#102b37)}
//         .dp-head-main{min-width:0}
//         .dp-kicker{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border:1px solid #167b7a;border-radius:30px;background:#0c4148;color:#3ac9b4;font-size:8px;font-weight:950;letter-spacing:1.2px;text-transform:uppercase}
//         .dp-title{margin:10px 0 5px;color:#f4f7f5;font-size:24px;font-weight:950;letter-spacing:-.8px}
//         .dp-title span{color:#22c9c5}
//         .dp-subtitle{margin:0;color:#9cb4bc;font-size:11px;line-height:1.6}
//         .dp-close{width:36px;height:36px;display:grid;place-items:center;flex-shrink:0;border:1px solid #315d65;border-radius:10px;background:#12323c;color:#d8e5e7;cursor:pointer}
//         .dp-content{padding:22px 25px}
//         .dp-step-card{width:min(100%,590px);margin:0 auto;padding:22px;border:1px solid #286170;border-top:2px solid #21c6c0;border-radius:20px;background:linear-gradient(145deg,#153b4b,#102d3a);box-shadow:0 14px 35px #0002}
//         .dp-step-heading{display:flex;align-items:center;gap:12px;padding-bottom:15px;border-bottom:1px solid #28515d}
//         .dp-step-icon{width:40px;height:40px;display:grid;place-items:center;flex-shrink:0;border-radius:13px;background:linear-gradient(145deg,#18c9bb,#25c5e8);color:#09252c;box-shadow:0 5px 15px #0bc4bf33}
//         .dp-step-title{margin:0;color:#f2f7f7;font-size:15px;font-weight:950;text-transform:uppercase}
//         .dp-step-caption{margin-top:4px;color:#25c7c0;font-size:9px;font-weight:850;letter-spacing:.7px;text-transform:uppercase}
//         .dp-step-count{margin-left:auto;padding:6px 9px;border:1px solid #167d79;border-radius:30px;background:#0d4149;color:#3bcab9;font-size:8px;font-weight:950;white-space:nowrap}
//         .dp-label{display:block;margin:17px 0 8px;color:#a9c0c7;font-size:9px;font-weight:950;letter-spacing:.8px;text-transform:uppercase}
//         .dp-amount-wrap{position:relative}
//         .dp-currency{position:absolute;top:50%;left:15px;color:#23cbd0;font-size:22px;font-weight:950;transform:translateY(-50%);pointer-events:none}
//         .dp-amount{width:100%;height:58px;padding:0 75px 0 38px;border:1px solid #238b9b;border-radius:12px;outline:none;background:#0b2632;color:#f4f8f7;font:900 23px ui-monospace,monospace;box-shadow:inset 0 1px 7px #0003}
//         .dp-amount:focus{border-color:#20d1d0;box-shadow:0 0 0 3px #1ac6c522}
//         .dp-amount::placeholder{color:#7f9aa4}
//         .dp-unit{position:absolute;top:50%;right:12px;padding:6px 10px;border:1px solid #315e69;border-radius:8px;background:#163642;color:#8eddd6;font-size:9px;font-weight:950;transform:translateY(-50%)}
//         .dp-hint{margin-top:8px;color:#91aab2;font-size:9px;line-height:1.5}
//         .dp-presets{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;margin-top:15px}
//         .dp-preset{min-height:36px;border:1px solid #234f5d;border-radius:9px;background:#0b2632;color:#d6e3e5;font-size:10px;font-weight:950;cursor:pointer;transition:.15s}
//         .dp-preset:hover,.dp-preset.active{border-color:#23c9c8;background:#124754;color:#5be3dd;box-shadow:0 0 0 2px #1bc5c31a}
//         .dp-primary{width:100%;min-height:48px;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:17px;padding:12px 16px;border:1px solid #1ac9ca;border-radius:11px;background:linear-gradient(100deg,#0bc5a9,#13c8e7);color:#062a32;font-size:11px;font-weight:950;letter-spacing:.6px;text-transform:uppercase;cursor:pointer;box-shadow:0 6px 18px #09c9c02b;transition:.2s}
//         .dp-primary:hover:not(:disabled){transform:translateY(-1px);filter:brightness(1.05)}
//         .dp-primary:disabled{opacity:.5;cursor:not-allowed}
//         .dp-secondary{width:100%;min-height:42px;margin-top:9px;border:1px solid #315a64;border-radius:10px;background:#102d38;color:#a9c0c7;font-size:10px;font-weight:850;cursor:pointer}
//         .dp-pay-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:17px}
//         .dp-panel{padding:17px;border:1px solid #286170;border-radius:16px;background:#123441}
//         .dp-amount-line{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px;border:1px solid #27616d;border-radius:11px;background:#0b2632}
//         .dp-amount-line strong{color:#f0f7f5;font:950 20px ui-monospace,monospace}
//         .dp-amount-line small{color:#2bd0c3;font-size:10px;font-weight:900}
//         .dp-qr-wrap{display:flex;justify-content:center;margin:15px 0}
//         .dp-qr{display:flex;align-items:center;flex-direction:column;padding:12px;border:1px solid #47727a;border-radius:14px;background:#f8fbf8}
//         .dp-qr canvas{display:block;width:190px!important;height:190px!important;max-width:100%}
//         .dp-qr-label{display:flex;align-items:center;gap:5px;margin-top:8px;color:#24434b;font-size:8px;font-weight:950;letter-spacing:1px;text-transform:uppercase}
//         .dp-address-label{display:flex;justify-content:space-between;gap:10px;margin:12px 0 7px;color:#91aab2;font-size:8px;font-weight:950;letter-spacing:.8px;text-transform:uppercase}
//         .dp-address-row{display:flex;gap:7px}
//         .dp-address{width:100%;min-width:0;height:42px;padding:0 10px;border:1px solid #285563;border-radius:9px;outline:none;background:#0b2632;color:#e3eff0;font:10px ui-monospace,monospace}
//         .dp-copy{display:flex;align-items:center;justify-content:center;gap:5px;min-width:75px;padding:0 10px;border:1px solid #188d83;border-radius:9px;background:#0b5b5b;color:#8af0dd;font-size:9px;font-weight:950;cursor:pointer}
//         .dp-copy.copied{background:#164b43;color:#7ee0bb}
//         .dp-live{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;color:#eaf4f4;font-size:12px;font-weight:950}
//         .dp-live-dot{width:8px;height:8px;display:inline-block;margin-right:7px;border-radius:50%;background:#20c9b8;box-shadow:0 0 10px #20c9b8}
//         .dp-listening{padding:5px 8px;border:1px solid #167d79;border-radius:30px;background:#0d4149;color:#35cdbb;font-size:8px;font-weight:950}
//         .dp-scan-status{padding:13px;border:1px solid #244f5c;border-radius:11px;background:#0b2632;color:#9eb6bd;font:10px ui-monospace,monospace;line-height:1.6}
//         .dp-instructions{display:grid;gap:10px;margin-top:12px;padding:13px;border:1px solid #285664;border-radius:12px;background:#102c38}
//         .dp-instruction{display:flex;align-items:flex-start;gap:9px;color:#afc3c8;font-size:10px;line-height:1.55}
//         .dp-instruction-num{width:19px;height:19px;display:grid;place-items:center;flex-shrink:0;border-radius:6px;background:#124b59;color:#2ed4d1;font:900 9px ui-monospace,monospace}
//         .dp-note{display:flex;align-items:flex-start;gap:8px;margin-top:12px;padding:11px;border:1px solid #765e3d;border-radius:10px;background:#30291f;color:#d8c39f;font-size:9px;line-height:1.6}
//         .dp-note svg{flex-shrink:0;margin-top:1px}
//         .dp-loading{display:flex;min-height:240px;align-items:center;justify-content:center;flex-direction:column;gap:12px;color:#29c9c4}
//         .dp-loading p{margin:0;color:#a7bdc2;font-size:9px;font-weight:900;letter-spacing:1px}
//         .dp-result-overlay{position:fixed;inset:0;z-index:2100;display:flex;align-items:center;justify-content:center;padding:16px;background:#020b10b8;backdrop-filter:blur(8px)}
//         .dp-result-card{width:min(100%,420px);padding:27px 23px;border:1px solid #38636b;border-radius:20px;background:#12313e;text-align:center;box-shadow:0 25px 80px #0009}
//         .dp-result-icon{width:70px;height:70px;display:grid;place-items:center;margin:0 auto 15px;border:1px solid #47737a;border-radius:50%;background:#0b2632;color:#23c9bf}
//         .dp-result-icon.pending{color:#d9b16f}.dp-result-icon.error{color:#e38b7e}
//         .dp-result-eyebrow{color:#80a5ad;font-size:8px;font-weight:950;letter-spacing:1.7px}
//         .dp-result-title{margin:8px 0 0;color:#f3f8f7;font-size:22px;font-weight:950}
//         .dp-result-description{margin:10px 0 0;color:#a9c0c7;font-size:11px;line-height:1.7}
//         .dp-result-note{display:flex;align-items:flex-start;gap:8px;margin-top:16px;padding:11px;border:1px solid #365d65;border-radius:10px;background:#0d2934;color:#c2d2d4;text-align:left;font-size:9px;line-height:1.6}
//         .dp-result-note svg{flex-shrink:0}
//         .dp-result-button{width:100%;min-height:44px;margin-top:17px;border:1px solid #1ac9ca;border-radius:10px;background:linear-gradient(100deg,#0bc5a9,#13c8e7);color:#062a32;font-size:10px;font-weight:950;cursor:pointer}
//         @media(max-width:700px){.dp-overlay{align-items:flex-end;padding:0}.dp-modal{width:100%;max-height:97dvh;border-radius:20px 20px 0 0}.dp-head{padding:17px}.dp-content{padding:14px}.dp-step-card{padding:17px}.dp-pay-grid{grid-template-columns:1fr}.dp-qr canvas{width:165px!important;height:165px!important}.dp-presets{grid-template-columns:repeat(3,minmax(0,1fr))}}
//         @media(max-width:380px){.dp-title{font-size:20px}.dp-step-card{padding:13px}.dp-amount{font-size:20px}}
//       `}</style>

//       <div className="dp-overlay">
//         <section className="dp-modal" role="dialog" aria-modal="true" aria-label="Deposit USDT BEP-20">
//           <header className="dp-head">
//             <div className="dp-head-main">
//               <div className="dp-kicker"><Wallet size={11}/> Deposit gateway <span style={{opacity:.65}}>●</span> BNB Smart Chain (BEP-20) only</div>
//               <h2 className="dp-title">Deposit <span>USDT</span> (BEP-20)</h2>
//               <p className="dp-subtitle">{step === "amount" ? "Specify the amount of USDT to deposit and generate your personal BEP-20 deposit QR code." : `Send exactly $${Number(amount).toFixed(2)} USDT to your personal dedicated BEP-20 address below.`}</p>
//             </div>
//             <button type="button" onClick={onClose} className="dp-close" aria-label="Close deposit modal"><X size={17}/></button>
//           </header>

//           <div className="dp-content">
//             {loading ? (
//               <div className="dp-loading"><RefreshCcw size={28} className="animate-spin"/><p>GENERATING YOUR DEPOSIT ADDRESS...</p></div>
//             ) : step === "amount" ? (
//               <div className="dp-step-card">
//                 <div className="dp-step-heading">
//                   <div className="dp-step-icon"><Wallet size={21}/></div>
//                   <div><h3 className="dp-step-title">Enter Deposit Amount</h3><div className="dp-step-caption">BNB Smart Chain (BEP-20) only · Fund wallet</div></div>
//                   <span className="dp-step-count">STEP 1/2</span>
//                 </div>
//                 <label className="dp-label" htmlFor="dp-amount">Deposit amount</label>
//                 <div className="dp-amount-wrap">
//                   <span className="dp-currency">$</span>
//                   <input id="dp-amount" className="dp-amount" type="number" min="5" step="0.01" inputMode="decimal" placeholder="0.00" value={amount} onChange={(e)=>setAmount(e.target.value)}/>
//                   <span className="dp-unit">● USDT</span>
//                 </div>
//                 <div className="dp-hint">Minimum: <strong style={{color:"#dce9e8"}}>$5.00 USDT</strong> · Auto-settlement after blockchain confirmation</div>
//                 <div className="dp-presets">
//                   {[15,35,75,100,200,500].map((v)=><button key={v} type="button" className={`dp-preset ${Number(amount)===v?"active":""}`} onClick={()=>setAmount(String(v))}>${v}</button>)}
//                 </div>
//                 <button type="button" className="dp-primary" onClick={handleContinueToPayment} disabled={!address}><Sparkles size={15}/> View Deposit QR <ArrowRight size={15}/></button>
//                 <div className="dp-note"><ShieldCheck size={15}/><span>Use only the BNB Smart Chain (BEP-20) network. Your deposit is credited only after the blockchain payment is detected and confirmed.</span></div>
//               </div>
//             ) : (
//               <div className="dp-pay-grid">
//                 <section className="dp-panel">
//                   <div className="dp-step-heading" style={{paddingBottom:12}}>
//                     <div className="dp-step-icon"><QrCode size={20}/></div>
//                     <div><h3 className="dp-step-title">Deposit USDT</h3><div className="dp-step-caption">Send exactly · BEP-20 network</div></div>
//                     <span className="dp-step-count">STEP 2/2</span>
//                   </div>
//                   <div className="dp-amount-line"><strong>${Number(amount).toFixed(2)}</strong><small>USDT</small></div>
//                   <div className="dp-qr-wrap">
//                     <div className="dp-qr">
//                       {address ? <QRCodeCanvas value={address} size={190} level="H" includeMargin={true}/> : <div style={{width:190,height:190,display:"grid",placeItems:"center",color:"#52666b",fontSize:11}}>Address unavailable</div>}
//                       <div className="dp-qr-label"><QrCode size={11}/> Scan to pay · BEP-20</div>
//                     </div>
//                   </div>
//                   <div className="dp-address-label"><span>Deposit wallet address</span><span style={{color:"#2ac9b8"}}>Permanent vault</span></div>
//                   <div className="dp-address-row">
//                     <input className="dp-address" type="text" readOnly value={address} onFocus={(e)=>e.target.select()} aria-label="Deposit wallet address"/>
//                     <button type="button" onClick={copyText} disabled={!address} className={`dp-copy ${copied?"copied":""}`}>{copied?<><CheckCircle2 size={13}/> Copied</>:<><Copy size={13}/> Copy</>}</button>
//                   </div>
//                   <div className="dp-hint" style={{marginTop:10}}>Credits automatically to <strong style={{color:"#29d0d0"}}>Fund Wallet (USDT)</strong></div>
//                 </section>

//                 <section className="dp-panel">
//                   <div className="dp-live"><span><i className="dp-live-dot"/> LIVE BLOCKCHAIN SCANNER</span><span className="dp-listening">LISTENING</span></div>
//                   <div className="dp-scan-status">{verifying?"Checking blockchain for your incoming USDT payment...":"Scanner is ready. Submit a check after sending your USDT on-chain."}</div>
//                   <div className="dp-instructions">
//                     <div className="dp-instruction"><span className="dp-instruction-num">1</span><span>Send exactly <strong style={{color:"#2bd0d0"}}>${Number(amount).toFixed(2)} USDT (BEP-20)</strong> from Binance, Trust Wallet, Bybit, OKX or MetaMask to the address shown.</span></div>
//                     <div className="dp-instruction"><span className="dp-instruction-num">2</span><span>After sending, press the button below. The system checks the blockchain and credits your Fund Wallet only after confirmation.</span></div>
//                   </div>
//                   <button type="button" className="dp-primary" onClick={handleVerifyDeposit} disabled={verifying||!address}>{verifying?<><RefreshCcw size={15} className="animate-spin"/> Checking payment...</>:<><RefreshCcw size={15}/> Check &amp; settle incoming crypto <ArrowRight size={15}/></>}</button>
//                   <button type="button" className="dp-secondary" onClick={()=>setStep("amount")}>← Change deposit amount</button>
//                   <div className="dp-note"><AlertTriangle size={15}/><span><strong>Network warning:</strong> Send only USDT through BNB Smart Chain (BEP-20). Other networks may result in loss of funds.</span></div>
//                 </section>
//               </div>
//             )}
//           </div>
//         </section>
//       </div>

//       {popup && (
//         <div className="dp-result-overlay" role="dialog" aria-modal="true" aria-labelledby="dp-result-title">
//           <div className="dp-result-card">
//             <div className={`dp-result-icon ${popup.type}`} >
//               {popup.type==="success"?<CircleCheck size={39}/>:popup.type==="pending"?<Clock3 size={38}/>:<AlertTriangle size={38}/>}
//             </div>
//             <div className="dp-result-eyebrow">{popup.type==="success"?"TRANSACTION CONFIRMED":popup.type==="pending"?"PAYMENT STATUS":"DEPOSIT GATEWAY"}</div>
//             <h2 className="dp-result-title" id="dp-result-title">{popup.type==="success"?"Deposit Successful!":popup.title||"Unable to continue"}</h2>
//             {popup.type==="success"?<p className="dp-result-description">{successMessage}</p>:<p className="dp-result-description">{popup.message}</p>}
//             {popup.type!=="error"&&<div className="dp-result-note"><Info size={15}/><span>{popup.type==="success"?"Your payment has been verified by the system. Your wallet balance is now updated.":"Blockchain confirmations can take time. Make sure your transaction was sent using the correct BEP-20 network."}</span></div>}
//             <button type="button" className="dp-result-button" onClick={popup.type==="success"?closeSuccess:()=>setPopup(null)}>{popup.type==="success"?"DONE":popup.type==="pending"?"OK, GOT IT":"CLOSE"}</button>
//             {popup.type==="pending"&&<button type="button" className="dp-secondary" onClick={()=>{setPopup(null);handleVerifyDeposit();}}>Try verification again</button>}
//           </div>
//         </div>
//       )}
//     </>
//   );
// }




import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { QRCodeCanvas } from "qrcode.react";
import {
  Copy,
  CheckCircle2,
  AlertTriangle,
  X,
  Wallet,
  QrCode,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Clock3,
  ArrowRight,
  CircleCheck,
  Info,
} from "lucide-react";

export default function DepositModal({ onClose, user, userId }) {
  const [address, setAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [step, setStep] = useState("amount");
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [popup, setPopup] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (userId) fetchDepositAddress();
  }, [userId]);

  const fetchDepositAddress = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const res = await api.get("/deposit/get-address", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setAddress(res.data.address || "");
    } catch (err) {
      console.error("Failed to fetch deposit address:", err);
      setPopup({
        type: "error",
        title: "Address unavailable",
        message:
          "We couldn't load your deposit address. Please close this window and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const copyText = async () => {
    if (!address) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(address);
      } else {
        const ta = document.createElement("textarea");
        ta.value = address;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }

      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setPopup({
        type: "error",
        title: "Copy unsuccessful",
        message: "Please select and copy your wallet address manually.",
      });
    }
  };

  const handleContinueToPayment = () => {
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount < 5) {
      setPopup({
        type: "error",
        title: "Minimum deposit is $5",
        message: "Please enter a valid deposit amount of at least $5 to continue."
      });
      return;
    }
    if (!address) {
      setPopup({ type: "error", title: "Address unavailable", message: "Please try again in a moment." });
      return;
    }
    setStep("payment");
  };

  const handleVerifyDeposit = async () => {
    if (verifying || !address || Number(amount) < 5) return;

    try {
      setVerifying(true);
      const token = localStorage.getItem("token");

      const response = await api.post(
        "/deposit/verify-deposit",
        { amount: Number(amount) },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.data?.success) {
        setSuccessMessage(
          response.data.message ||
            "Your payment has been confirmed. The received funds have been credited to your wallet."
        );
        setPopup({ type: "success" });
      } else {
        setPopup({
          type: "pending",
          title: "Deposit not detected yet",
          message:
            response.data?.message ||
            "No payment has been detected yet. Please send the USDT first. Your wallet will be credited only after the payment is detected and confirmed on the blockchain.",
        });
      }
    } catch (error) {
      const serverMessage = error.response?.data?.message;

      setPopup({
        type: "pending",
        title: "Deposit is still pending",
        message:
          serverMessage ||
          "No confirmed payment was detected. If you have already sent USDT, wait for blockchain confirmation and submit again. Funds will reach your wallet only after successful verification.",
      });
    } finally {
      setVerifying(false);
    }
  };

  const closeSuccess = () => {
    onClose();
    window.location.reload();
  };

  return (
    <>
      <style>{`
        .dp-overlay{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(5,12,14,.88);backdrop-filter:blur(12px);font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#f2e9df}
        .dp-overlay *{box-sizing:border-box}
        .dp-modal{width:min(100%,900px);max-height:95vh;overflow:auto;border:1px solid #426b70;border-radius:22px;background:#102a34;box-shadow:0 28px 90px #0009}
        .dp-head{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 25px;border-bottom:1px solid #24505a;background:linear-gradient(110deg,#153b49,#102b37)}
        .dp-head-main{min-width:0}
        .dp-kicker{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border:1px solid #167b7a;border-radius:30px;background:#0c4148;color:#3ac9b4;font-size:8px;font-weight:950;letter-spacing:1.2px;text-transform:uppercase}
        .dp-title{margin:10px 0 5px;color:#f4f7f5;font-size:24px;font-weight:950;letter-spacing:-.8px}
        .dp-title span{color:#22c9c5}
        .dp-subtitle{margin:0;color:#9cb4bc;font-size:11px;line-height:1.6}
        .dp-close{width:36px;height:36px;display:grid;place-items:center;flex-shrink:0;border:1px solid #315d65;border-radius:10px;background:#12323c;color:#d8e5e7;cursor:pointer}
        .dp-content{padding:22px 25px}
        .dp-step-card{width:min(100%,590px);margin:0 auto;padding:22px;border:1px solid #286170;border-top:2px solid #21c6c0;border-radius:20px;background:linear-gradient(145deg,#153b4b,#102d3a);box-shadow:0 14px 35px #0002}
        .dp-step-heading{display:flex;align-items:center;gap:12px;padding-bottom:15px;border-bottom:1px solid #28515d}
        .dp-step-icon{width:40px;height:40px;display:grid;place-items:center;flex-shrink:0;border-radius:13px;background:linear-gradient(145deg,#18c9bb,#25c5e8);color:#09252c;box-shadow:0 5px 15px #0bc4bf33}
        .dp-step-title{margin:0;color:#f2f7f7;font-size:15px;font-weight:950;text-transform:uppercase}
        .dp-step-caption{margin-top:4px;color:#25c7c0;font-size:9px;font-weight:850;letter-spacing:.7px;text-transform:uppercase}
        .dp-step-count{margin-left:auto;padding:6px 9px;border:1px solid #167d79;border-radius:30px;background:#0d4149;color:#3bcab9;font-size:8px;font-weight:950;white-space:nowrap}
        .dp-label{display:block;margin:17px 0 8px;color:#a9c0c7;font-size:9px;font-weight:950;letter-spacing:.8px;text-transform:uppercase}
        .dp-amount-wrap{position:relative}
        .dp-currency{position:absolute;top:50%;left:15px;color:#23cbd0;font-size:22px;font-weight:950;transform:translateY(-50%);pointer-events:none}
        .dp-amount{width:100%;height:58px;padding:0 75px 0 38px;border:1px solid #238b9b;border-radius:12px;outline:none;background:#0b2632;color:#f4f8f7;font:900 23px ui-monospace,monospace;box-shadow:inset 0 1px 7px #0003}
        .dp-amount:focus{border-color:#20d1d0;box-shadow:0 0 0 3px #1ac6c522}
        .dp-amount::placeholder{color:#7f9aa4}
        .dp-unit{position:absolute;top:50%;right:12px;padding:6px 10px;border:1px solid #315e69;border-radius:8px;background:#163642;color:#8eddd6;font-size:9px;font-weight:950;transform:translateY(-50%)}
        .dp-hint{margin-top:8px;color:#91aab2;font-size:9px;line-height:1.5}
        .dp-presets{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;margin-top:15px}
        .dp-preset{min-height:36px;border:1px solid #234f5d;border-radius:9px;background:#0b2632;color:#d6e3e5;font-size:10px;font-weight:950;cursor:pointer;transition:.15s}
        .dp-preset:hover,.dp-preset.active{border-color:#23c9c8;background:#124754;color:#5be3dd;box-shadow:0 0 0 2px #1bc5c31a}
        .dp-primary{width:100%;min-height:48px;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:17px;padding:12px 16px;border:1px solid #1ac9ca;border-radius:11px;background:linear-gradient(100deg,#0bc5a9,#13c8e7);color:#062a32;font-size:11px;font-weight:950;letter-spacing:.6px;text-transform:uppercase;cursor:pointer;box-shadow:0 6px 18px #09c9c02b;transition:.2s}
        .dp-primary:hover:not(:disabled){transform:translateY(-1px);filter:brightness(1.05)}
        .dp-primary:disabled{opacity:.5;cursor:not-allowed}
        .dp-secondary{width:100%;min-height:42px;margin-top:9px;border:1px solid #315a64;border-radius:10px;background:#102d38;color:#a9c0c7;font-size:10px;font-weight:850;cursor:pointer}
        .dp-pay-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:17px}
        .dp-panel{padding:17px;border:1px solid #286170;border-radius:16px;background:#123441}
        .dp-amount-line{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px;border:1px solid #27616d;border-radius:11px;background:#0b2632}
        .dp-amount-line strong{color:#f0f7f5;font:950 20px ui-monospace,monospace}
        .dp-amount-line small{color:#2bd0c3;font-size:10px;font-weight:900}
        .dp-qr-wrap{display:flex;justify-content:center;margin:15px 0}
        .dp-qr{display:flex;align-items:center;flex-direction:column;padding:12px;border:1px solid #47727a;border-radius:14px;background:#f8fbf8}
        .dp-qr canvas{display:block;width:190px!important;height:190px!important;max-width:100%}
        .dp-qr-label{display:flex;align-items:center;gap:5px;margin-top:8px;color:#24434b;font-size:8px;font-weight:950;letter-spacing:1px;text-transform:uppercase}
        .dp-address-label{display:flex;justify-content:space-between;gap:10px;margin:12px 0 7px;color:#91aab2;font-size:8px;font-weight:950;letter-spacing:.8px;text-transform:uppercase}
        .dp-address-row{display:flex;gap:7px}
        .dp-address{width:100%;min-width:0;height:42px;padding:0 10px;border:1px solid #285563;border-radius:9px;outline:none;background:#0b2632;color:#e3eff0;font:10px ui-monospace,monospace}
        .dp-copy{display:flex;align-items:center;justify-content:center;gap:5px;min-width:75px;padding:0 10px;border:1px solid #188d83;border-radius:9px;background:#0b5b5b;color:#8af0dd;font-size:9px;font-weight:950;cursor:pointer}
        .dp-copy.copied{background:#164b43;color:#7ee0bb}
        .dp-live{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;color:#eaf4f4;font-size:12px;font-weight:950}
        .dp-live-dot{width:8px;height:8px;display:inline-block;margin-right:7px;border-radius:50%;background:#20c9b8;box-shadow:0 0 10px #20c9b8}
        .dp-listening{padding:5px 8px;border:1px solid #167d79;border-radius:30px;background:#0d4149;color:#35cdbb;font-size:8px;font-weight:950}
        .dp-scan-status{padding:13px;border:1px solid #244f5c;border-radius:11px;background:#0b2632;color:#9eb6bd;font:10px ui-monospace,monospace;line-height:1.6}
        .dp-instructions{display:grid;gap:10px;margin-top:12px;padding:13px;border:1px solid #285664;border-radius:12px;background:#102c38}
        .dp-instruction{display:flex;align-items:flex-start;gap:9px;color:#afc3c8;font-size:10px;line-height:1.55}
        .dp-instruction-num{width:19px;height:19px;display:grid;place-items:center;flex-shrink:0;border-radius:6px;background:#124b59;color:#2ed4d1;font:900 9px ui-monospace,monospace}
        .dp-note{display:flex;align-items:flex-start;gap:8px;margin-top:12px;padding:11px;border:1px solid #765e3d;border-radius:10px;background:#30291f;color:#d8c39f;font-size:9px;line-height:1.6}
        .dp-note svg{flex-shrink:0;margin-top:1px}
        .dp-loading{display:flex;min-height:240px;align-items:center;justify-content:center;flex-direction:column;gap:12px;color:#29c9c4}
        .dp-loading p{margin:0;color:#a7bdc2;font-size:9px;font-weight:900;letter-spacing:1px}
        .dp-result-overlay{position:fixed;inset:0;z-index:2100;display:flex;align-items:center;justify-content:center;padding:16px;background:#020b10b8;backdrop-filter:blur(8px)}
        .dp-result-card{width:min(100%,420px);padding:27px 23px;border:1px solid #38636b;border-radius:20px;background:#12313e;text-align:center;box-shadow:0 25px 80px #0009}
        .dp-result-icon{width:70px;height:70px;display:grid;place-items:center;margin:0 auto 15px;border:1px solid #47737a;border-radius:50%;background:#0b2632;color:#23c9bf}
        .dp-result-icon.pending{color:#d9b16f}.dp-result-icon.error{color:#e38b7e}
        .dp-result-eyebrow{color:#80a5ad;font-size:8px;font-weight:950;letter-spacing:1.7px}
        .dp-result-title{margin:8px 0 0;color:#f3f8f7;font-size:22px;font-weight:950}
        .dp-result-description{margin:10px 0 0;color:#a9c0c7;font-size:11px;line-height:1.7}
        .dp-result-note{display:flex;align-items:flex-start;gap:8px;margin-top:16px;padding:11px;border:1px solid #365d65;border-radius:10px;background:#0d2934;color:#c2d2d4;text-align:left;font-size:9px;line-height:1.6}
        .dp-result-note svg{flex-shrink:0}
        .dp-result-button{width:100%;min-height:44px;margin-top:17px;border:1px solid #1ac9ca;border-radius:10px;background:linear-gradient(100deg,#0bc5a9,#13c8e7);color:#062a32;font-size:10px;font-weight:950;cursor:pointer}
        @media(max-width:700px){.dp-overlay{align-items:flex-end;padding:0}.dp-modal{width:100%;max-height:97dvh;border-radius:20px 20px 0 0}.dp-head{padding:17px}.dp-content{padding:14px}.dp-step-card{padding:17px}.dp-pay-grid{grid-template-columns:1fr}.dp-qr canvas{width:165px!important;height:165px!important}.dp-presets{grid-template-columns:repeat(3,minmax(0,1fr))}}
        @media(max-width:380px){.dp-title{font-size:20px}.dp-step-card{padding:13px}.dp-amount{font-size:20px}}

        /* ONPASSIVE GLOBAL: royal blue, white and gold */
        .dp-overlay{background:rgba(8,46,112,.60)!important;color:#102A56!important}
        .dp-modal{background:#FFFFFF!important;border:1px solid #D6A51D!important;color:#102A56!important}
        .dp-head{background:linear-gradient(110deg,#082E70,#1454A6)!important;border-bottom:2px solid #D6A51D!important}
        .dp-kicker{background:rgba(255,255,255,.10)!important;border-color:#F4D46A!important;color:#FFE58A!important}
        .dp-title{color:#FFFFFF!important}
        .dp-title span{color:#F4D46A!important}
        .dp-subtitle{color:#EAF1FF!important}
        .dp-close{background:rgba(255,255,255,.12)!important;border-color:rgba(255,255,255,.55)!important;color:#FFFFFF!important}
        .dp-content{background:#FFFFFF!important}
        .dp-step-card{background:linear-gradient(145deg,#FFFFFF,#F1F6FF)!important;border:1px solid #C7D7EB!important;border-top:3px solid #D6A51D!important;box-shadow:0 12px 30px rgba(8,46,112,.08)!important}
        .dp-step-heading{border-bottom-color:#D8E3F3!important}
        .dp-step-icon{background:linear-gradient(145deg,#F4D46A,#D6A51D)!important;color:#082E70!important;box-shadow:0 5px 15px rgba(214,165,29,.20)!important}
        .dp-step-title{color:#082E70!important}
        .dp-step-caption{color:#0D4A9B!important}
        .dp-step-count{background:#EAF1FC!important;border-color:#D6A51D!important;color:#082E70!important}
        .dp-label{color:#526987!important}
        .dp-currency{color:#0D4A9B!important}
        .dp-amount{background:#FFFFFF!important;border-color:#B9CBE3!important;color:#102A56!important;box-shadow:inset 0 1px 5px rgba(8,46,112,.04)!important}
        .dp-amount:focus{border-color:#0D4A9B!important;box-shadow:0 0 0 3px rgba(13,74,155,.12)!important}
        .dp-amount::placeholder{color:#8292A8!important}
        .dp-unit{background:#EAF1FC!important;border-color:#C7D7EB!important;color:#0D4A9B!important}
        .dp-hint{color:#607493!important}
        .dp-presets{gap:8px}
        .dp-preset{background:#FFFFFF!important;border-color:#C7D7EB!important;color:#0D3B82!important}
        .dp-preset:hover,.dp-preset.active{background:#EAF2FF!important;border-color:#D6A51D!important;color:#082E70!important;box-shadow:0 0 0 2px rgba(214,165,29,.12)!important}
        .dp-primary{background:linear-gradient(110deg,#F4D46A,#D6A51D)!important;border:1px solid #B18412!important;color:#082E70!important;box-shadow:0 6px 18px rgba(214,165,29,.20)!important}
        .dp-secondary{background:#FFFFFF!important;border-color:#B9CBE3!important;color:#082E70!important}
        .dp-pay-grid .dp-panel{background:#F5F8FE!important;border-color:#C7D7EB!important}
        .dp-amount-line{background:#FFFFFF!important;border-color:#D6A51D!important}
        .dp-amount-line strong{color:#082E70!important}
        .dp-amount-line small{color:#9A720A!important}
        .dp-qr{background:#FFFFFF!important;border-color:#D6A51D!important}
        .dp-qr-label{color:#082E70!important}
        .dp-address-label{color:#526987!important}
        .dp-address-row .dp-address{background:#FFFFFF!important;border-color:#B9CBE3!important;color:#102A56!important}
        .dp-copy{background:#EAF1FC!important;border-color:#D6A51D!important;color:#082E70!important}
        .dp-copy.copied{background:#EAF7EF!important;border-color:#86C69A!important;color:#176B3A!important}
        .dp-live{color:#082E70!important}
        .dp-live-dot{background:#D6A51D!important;box-shadow:0 0 9px rgba(214,165,29,.5)!important}
        .dp-listening{background:#EAF1FC!important;border-color:#D6A51D!important;color:#0D4A9B!important}
        .dp-scan-status{background:#FFFFFF!important;border-color:#C7D7EB!important;color:#526987!important}
        .dp-instructions{background:#FFFFFF!important;border-color:#C7D7EB!important}
        .dp-instruction{color:#526987!important}
        .dp-instruction-num{background:#EAF1FC!important;color:#0D4A9B!important}
        .dp-note{background:#FFF8E8!important;border-color:#E7C66C!important;color:#795B0B!important}
        .dp-loading{color:#0D4A9B!important}
        .dp-loading p{color:#526987!important}
        .dp-result-overlay{background:rgba(8,46,112,.66)!important}
        .dp-result-card{background:#FFFFFF!important;border:1px solid #D6A51D!important;box-shadow:0 25px 80px rgba(8,46,112,.25)!important}
        .dp-result-icon{background:#EAF1FC!important;border-color:#C7D7EB!important;color:#0D4A9B!important}
        .dp-result-icon.pending{color:#9A720A!important}
        .dp-result-icon.error{color:#B42318!important}
        .dp-result-eyebrow{color:#9A720A!important}
        .dp-result-title{color:#082E70!important}
        .dp-result-description{color:#526987!important}
        .dp-result-note{background:#F5F8FE!important;border-color:#C7D7EB!important;color:#526987!important}
        .dp-result-button{background:linear-gradient(110deg,#F4D46A,#D6A51D)!important;border:1px solid #B18412!important;color:#082E70!important}
        @media(max-width:700px){.dp-overlay{background:rgba(8,46,112,.60)!important}}

      `}</style>

      <div className="dp-overlay">
        <section className="dp-modal" role="dialog" aria-modal="true" aria-label="Deposit USDT BEP-20">
          <header className="dp-head">
            <div className="dp-head-main">
              <div className="dp-kicker"><Wallet size={11}/> Deposit gateway <span style={{opacity:.65}}>●</span> BNB Smart Chain (BEP-20) only</div>
              <h2 className="dp-title">Deposit <span>USDT</span> (BEP-20)</h2>
              <p className="dp-subtitle">{step === "amount" ? "Specify the amount of USDT to deposit and generate your personal BEP-20 deposit QR code." : `Send exactly $${Number(amount).toFixed(2)} USDT to your personal dedicated BEP-20 address below.`}</p>
            </div>
            <button type="button" onClick={onClose} className="dp-close" aria-label="Close deposit modal"><X size={17}/></button>
          </header>

          <div className="dp-content">
            {loading ? (
              <div className="dp-loading"><RefreshCcw size={28} className="animate-spin"/><p>GENERATING YOUR DEPOSIT ADDRESS...</p></div>
            ) : step === "amount" ? (
              <div className="dp-step-card">
                <div className="dp-step-heading">
                  <div className="dp-step-icon"><Wallet size={21}/></div>
                  <div><h3 className="dp-step-title">Enter Deposit Amount</h3><div className="dp-step-caption">BNB Smart Chain (BEP-20) only · Fund wallet</div></div>
                  <span className="dp-step-count">STEP 1/2</span>
                </div>
                <label className="dp-label" htmlFor="dp-amount">Deposit amount</label>
                <div className="dp-amount-wrap">
                  <span className="dp-currency">$</span>
                  <input id="dp-amount" className="dp-amount" type="number" min="5" step="0.01" inputMode="decimal" placeholder="0.00" value={amount} onChange={(e)=>setAmount(e.target.value)}/>
                  <span className="dp-unit">● USDT</span>
                </div>
                <div className="dp-hint">Minimum: <strong style={{color:"#082E70"}}>$5.00 USDT</strong> · Auto-settlement after blockchain confirmation</div>
                <div className="dp-presets">
                  {[15,35,75,100,200,500].map((v)=><button key={v} type="button" className={`dp-preset ${Number(amount)===v?"active":""}`} onClick={()=>setAmount(String(v))}>${v}</button>)}
                </div>
                <button type="button" className="dp-primary" onClick={handleContinueToPayment} disabled={!address}><Sparkles size={15}/> View Deposit QR <ArrowRight size={15}/></button>
                <div className="dp-note"><ShieldCheck size={15}/><span>Use only the BNB Smart Chain (BEP-20) network. Your deposit is credited only after the blockchain payment is detected and confirmed.</span></div>
              </div>
            ) : (
              <div className="dp-pay-grid">
                <section className="dp-panel">
                  <div className="dp-step-heading" style={{paddingBottom:12}}>
                    <div className="dp-step-icon"><QrCode size={20}/></div>
                    <div><h3 className="dp-step-title">Deposit USDT</h3><div className="dp-step-caption">Send exactly · BEP-20 network</div></div>
                    <span className="dp-step-count">STEP 2/2</span>
                  </div>
                  <div className="dp-amount-line"><strong>${Number(amount).toFixed(2)}</strong><small>USDT</small></div>
                  <div className="dp-qr-wrap">
                    <div className="dp-qr">
                      {address ? <QRCodeCanvas value={address} size={190} level="H" includeMargin={true}/> : <div style={{width:190,height:190,display:"grid",placeItems:"center",color:"#607493",fontSize:11}}>Address unavailable</div>}
                      <div className="dp-qr-label"><QrCode size={11}/> Scan to pay · BEP-20</div>
                    </div>
                  </div>
                  <div className="dp-address-label"><span>Deposit wallet address</span><span style={{color:"#D6A51D"}}>Permanent vault</span></div>
                  <div className="dp-address-row">
                    <input className="dp-address" type="text" readOnly value={address} onFocus={(e)=>e.target.select()} aria-label="Deposit wallet address"/>
                    <button type="button" onClick={copyText} disabled={!address} className={`dp-copy ${copied?"copied":""}`}>{copied?<><CheckCircle2 size={13}/> Copied</>:<><Copy size={13}/> Copy</>}</button>
                  </div>
                  <div className="dp-hint" style={{marginTop:10}}>Credits automatically to <strong style={{color:"#0D4A9B"}}>Fund Wallet (USDT)</strong></div>
                </section>

                <section className="dp-panel">
                  <div className="dp-live"><span><i className="dp-live-dot"/> LIVE BLOCKCHAIN SCANNER</span><span className="dp-listening">LISTENING</span></div>
                  <div className="dp-scan-status">{verifying?"Checking blockchain for your incoming USDT payment...":"Scanner is ready. Submit a check after sending your USDT on-chain."}</div>
                  <div className="dp-instructions">
                    <div className="dp-instruction"><span className="dp-instruction-num">1</span><span>Send exactly <strong style={{color:"#0D4A9B"}}>${Number(amount).toFixed(2)} USDT (BEP-20)</strong> from Binance, Trust Wallet, Bybit, OKX or MetaMask to the address shown.</span></div>
                    <div className="dp-instruction"><span className="dp-instruction-num">2</span><span>After sending, press the button below. The system checks the blockchain and credits your Fund Wallet only after confirmation.</span></div>
                  </div>
                  <button type="button" className="dp-primary" onClick={handleVerifyDeposit} disabled={verifying||!address}>{verifying?<><RefreshCcw size={15} className="animate-spin"/> Checking payment...</>:<><RefreshCcw size={15}/> Check &amp; settle incoming crypto <ArrowRight size={15}/></>}</button>
                  <button type="button" className="dp-secondary" onClick={()=>setStep("amount")}>← Change deposit amount</button>
                  <div className="dp-note"><AlertTriangle size={15}/><span><strong>Network warning:</strong> Send only USDT through BNB Smart Chain (BEP-20). Other networks may result in loss of funds.</span></div>
                </section>
              </div>
            )}
          </div>
        </section>
      </div>

      {popup && (
        <div className="dp-result-overlay" role="dialog" aria-modal="true" aria-labelledby="dp-result-title">
          <div className="dp-result-card">
            <div className={`dp-result-icon ${popup.type}`} >
              {popup.type==="success"?<CircleCheck size={39}/>:popup.type==="pending"?<Clock3 size={38}/>:<AlertTriangle size={38}/>}
            </div>
            <div className="dp-result-eyebrow">{popup.type==="success"?"TRANSACTION CONFIRMED":popup.type==="pending"?"PAYMENT STATUS":"DEPOSIT GATEWAY"}</div>
            <h2 className="dp-result-title" id="dp-result-title">{popup.type==="success"?"Deposit Successful!":popup.title||"Unable to continue"}</h2>
            {popup.type==="success"?<p className="dp-result-description">{successMessage}</p>:<p className="dp-result-description">{popup.message}</p>}
            {popup.type!=="error"&&<div className="dp-result-note"><Info size={15}/><span>{popup.type==="success"?"Your payment has been verified by the system. Your wallet balance is now updated.":"Blockchain confirmations can take time. Make sure your transaction was sent using the correct BEP-20 network."}</span></div>}
            <button type="button" className="dp-result-button" onClick={popup.type==="success"?closeSuccess:()=>setPopup(null)}>{popup.type==="success"?"DONE":popup.type==="pending"?"OK, GOT IT":"CLOSE"}</button>
            {popup.type==="pending"&&<button type="button" className="dp-secondary" onClick={()=>{setPopup(null);handleVerifyDeposit();}}>Try verification again</button>}
          </div>
        </div>
      )}
    </>
  );
}
