 


// // // import React from "react";
// // // import {
// // //   CheckCircle2,
// // //   Zap,
// // //   Landmark,
// // //   ArrowRightLeft,
// // //   Gift,
// // //   ShieldCheck,
// // //   ArrowDownLeft,
// // //   User,
// // //   CalendarDays,
// // //   X,
// // //   Sparkles,
// // // } from "lucide-react";

// // // const SuccessModal = ({
// // //   isOpen,
// // //   onClose,
// // //   type = "credit",
// // //   userId = "",
// // //   userName = "",
// // //   amount = 0,
// // //   reward = 0,
// // //   spinQuantity = 0,
// // //   customTitle = "",
// // //   customMessage = "",
// // //   source = "",
// // //   zIndex = 2000,
// // // }) => {
// // //   if (!isOpen) return null;

// // //   const currentDate = new Date().toLocaleDateString("en-GB", {
// // //     day: "2-digit",
// // //     month: "short",
// // //     year: "numeric",
// // //   });

// // //   const SuccessLayout = ({ title, icon: Icon, children }) => (
// // //     <div className="hp-success-content">
// // //       <div className="hp-success-icon">
// // //         <Icon size={31} strokeWidth={2.3} />
// // //         <span className="hp-success-icon-check">
// // //           <CheckCircle2 size={16} />
// // //         </span>
// // //       </div>

// // //       <div className="hp-success-label">TRANSACTION SUCCESSFUL</div>

// // //       <h2 className="hp-success-title">{title}</h2>

// // //       <div className="hp-success-details">{children}</div>

// // //       <div className="hp-success-meta">
// // //         <span>
// // //           <CalendarDays size={12} />
// // //           {currentDate}
// // //         </span>
// // //         <span className="hp-secure-badge">
// // //           <ShieldCheck size={13} />
// // //            Transaction
// // //         </span>
// // //       </div>
// // //     </div>
// // //   );

// // //   const UserInfoBlock = ({ idLabel }) => (
// // //     <div className="hp-user-info">
// // //       <div className="hp-info-row">
// // //         <span>{idLabel}</span>
// // //         <strong>{userId || "N/A"}</strong>
// // //       </div>

// // //       {userName && userName !== "N/A" && (
// // //         <div className="hp-info-row hp-info-name">
// // //           <span>
// // //             <User size={11} />
// // //             Name
// // //           </span>
// // //           <strong>{userName}</strong>
// // //         </div>
// // //       )}
// // //     </div>
// // //   );

// // //   const AmountBlock = ({ label, value, suffix = "", prefix = "" }) => (
// // //     <div className="hp-amount-block">
// // //       <span className="hp-amount-label">{label}</span>
// // //       <strong className="hp-amount-value">
// // //         {prefix}{value}{suffix}
// // //       </strong>
// // //     </div>
// // //   );

// // //   const DetailCard = ({ children }) => (
// // //     <div className="hp-detail-card">{children}</div>
// // //   );

// // //   const renderContent = () => {
// // //     if (customTitle || customMessage) {
// // //       return (
// // //         <SuccessLayout title={customTitle || "Success"} icon={CheckCircle2}>
// // //           <p className="hp-custom-message">{customMessage}</p>
// // //         </SuccessLayout>
// // //       );
// // //     }

// // //     switch (type) {
// // //       case "withdrawal": {
// // //         const isPlan = source && source.toLowerCase().startsWith("plan");

// // //         return (
// // //           <SuccessLayout
// // //             title={isPlan ? "Withdrawal Success" : "Withdrawal Success"}
// // //             icon={Landmark}
// // //           >
// // //             <DetailCard>
// // //               <UserInfoBlock idLabel="User ID" />
// // //               <AmountBlock
// // //                 label="Amount Processed"
// // //                 value={amount}
// // //                 prefix="$"
// // //               />
// // //             </DetailCard>
// // //           </SuccessLayout>
// // //         );
// // //       }

// // //       case "convert":
// // //         return (
// // //           <SuccessLayout title="Conversion Done" icon={ArrowRightLeft}>
// // //             <DetailCard>
// // //               <UserInfoBlock idLabel="User ID" />
// // //               <AmountBlock
// // //                 label="Converted Value"
// // //                 value={amount}
// // //                 suffix=" CCT"
// // //               />
// // //             </DetailCard>
// // //           </SuccessLayout>
// // //         );

// // //       case "stake":
// // //         return (
// // //           <SuccessLayout title="Staking Done" icon={ShieldCheck}>
// // //             <DetailCard>
// // //               <UserInfoBlock idLabel="User ID" />
// // //               <AmountBlock
// // //                 label="Staked Amount"
// // //                 value={amount}
// // //                 suffix=" CCT"
// // //               />
// // //             </DetailCard>
// // //           </SuccessLayout>
// // //         );

// // //       case "deposit":
// // //         return (
// // //           <SuccessLayout title="Deposit Successful" icon={ArrowDownLeft}>
// // //             <DetailCard>
// // //               <AmountBlock
// // //                 label="Fund Added"
// // //                 value={amount}
// // //                 prefix="+ $"
// // //               />
// // //             </DetailCard>
// // //           </SuccessLayout>
// // //         );

// // //       case "credit_to_wallet":
// // //         return (
// // //           <SuccessLayout title="Credit To Wallet Successful" icon={ArrowDownLeft}>
// // //             <DetailCard>
// // //               <UserInfoBlock idLabel="User ID" />
// // //               {source && (
// // //                 <div className="hp-source-row">
// // //                   <span>Source</span>
// // //                   <strong>{source}</strong>
// // //                 </div>
// // //               )}
// // //               <AmountBlock
// // //                 label="Amount Added"
// // //                 value={amount}
// // //                 prefix="+ $"
// // //               />
// // //             </DetailCard>
// // //           </SuccessLayout>
// // //         );

// // //       case "credit":
// // //         return (
// // //           <SuccessLayout title="Wallet Credited" icon={ArrowDownLeft}>
// // //             <DetailCard>
// // //               {source && (
// // //                 <div className="hp-source-row">
// // //                   <span>Source</span>
// // //                   <strong>{source}</strong>
// // //                 </div>
// // //               )}
// // //               <AmountBlock
// // //                 label="Amount Added"
// // //                 value={amount}
// // //                 prefix="+ $"
// // //               />
// // //             </DetailCard>
// // //           </SuccessLayout>
// // //         );

// // //       case "transfer":
// // //         return (
// // //           <SuccessLayout title="Wallet Transfer Done" icon={ArrowRightLeft}>
// // //             <DetailCard>
// // //               <UserInfoBlock idLabel="Sent To" />
// // //               <AmountBlock
// // //                 label="Transfer Amount"
// // //                 value={amount}
// // //                 prefix="$"
// // //               />
// // //             </DetailCard>
// // //           </SuccessLayout>
// // //         );

// // //       case "cct_transfer":
// // //         return (
// // //           <SuccessLayout title="CCT Transfer Done" icon={ArrowRightLeft}>
// // //             <DetailCard>
// // //               <UserInfoBlock idLabel="Sent To" />
// // //               <AmountBlock
// // //                 label="Transfer Amount"
// // //                 value={amount}
// // //                 suffix=" CCT"
// // //               />
// // //             </DetailCard>
// // //           </SuccessLayout>
// // //         );

// // //       case "usdt_transfer":
// // //         return (
// // //           <SuccessLayout title="USDT Transfer Done" icon={ArrowRightLeft}>
// // //             <DetailCard>
// // //               <UserInfoBlock idLabel="Sent To" />
// // //               <AmountBlock
// // //                 label="Transfer Amount"
// // //                 value={amount}
// // //                 prefix="$"
// // //               />
// // //             </DetailCard>
// // //           </SuccessLayout>
// // //         );

// // //       case "topup":
// // //         return (
// // //           <SuccessLayout title=" Activated" icon={Zap}>
// // //             <DetailCard>
// // //               <UserInfoBlock idLabel="User ID" />
// // //               <AmountBlock
// // //                 label="Activation Value"
// // //                 value={amount}
// // //                 prefix="$"
// // //               />
// // //             </DetailCard>
// // //           </SuccessLayout>
// // //         );

// // //       case "buy":
// // //         return (
// // //           <SuccessLayout title="Spins Purchased" icon={Gift}>
// // //             <DetailCard>
// // //               <AmountBlock
// // //                 label={`Cost: $${amount}`}
// // //                 value={spinQuantity}
// // //                 suffix=" Spins"
// // //               />
// // //             </DetailCard>
// // //           </SuccessLayout>
// // //         );

// // //       case "spin":
// // //         return (
// // //           <SuccessLayout title="Spin Reward" icon={Gift}>
// // //             <DetailCard>
// // //               <AmountBlock
// // //                 label="You Won"
// // //                 value={reward}
// // //                 prefix="$"
// // //               />
// // //             </DetailCard>
// // //           </SuccessLayout>
// // //         );

// // //       default:
// // //         return null;
// // //     }
// // //   };

// // //   return (
// // //     <div className="hp-success-overlay" style={{ zIndex }}>
// // //       <style>{`
// // //         .hp-success-overlay {
// // //           --hp-green: #08783f;
// // //           --hp-dark: #07552e;
// // //           --hp-gold: #e4bd50;
// // //           position: fixed;
// // //           inset: 0;
// // //           display: flex;
// // //           align-items: center;
// // //           justify-content: center;
// // //           padding: 14px;
// // //           background: rgba(5, 24, 14, .68);
// // //           backdrop-filter: blur(5px);
// // //           font-family: Inter, Arial, sans-serif;
// // //           animation: hpSuccessFade .2s ease-out;
// // //         }

// // //         .hp-success-overlay * {
// // //           box-sizing: border-box;
// // //         }

// // //         .hp-success-modal {
// // //           position: relative;
// // //           width: 100%;
// // //           max-width: 375px;
// // //           max-height: 92vh;
// // //           overflow-y: auto;
// // //           border: 1px solid #dcebdc;
// // //           border-radius: 19px;
// // //           background: #fff;
// // //           box-shadow: 0 22px 60px rgba(0,0,0,.25);
// // //           animation: hpSuccessPop .25s ease-out;
// // //         }

// // //         .hp-success-header {
// // //           display: flex;
// // //           justify-content: space-between;
// // //           align-items: center;
// // //           padding: 12px 15px;
// // //           background: linear-gradient(110deg, #07552e, #087b43);
// // //           border-bottom: 3px solid var(--hp-gold);
// // //         }

// // //         .hp-success-brand {
// // //           display: flex;
// // //           align-items: center;
// // //           gap: 8px;
// // //           color: #fff;
// // //           font-size: 12px;
// // //           font-weight: 950;
// // //           letter-spacing: .7px;
// // //         }

// // //         .hp-success-brand svg {
// // //           color: #f9dc80;
// // //         }

// // //         .hp-success-close {
// // //           display: grid;
// // //           place-items: center;
// // //           width: 29px;
// // //           height: 29px;
// // //           border: 1px solid #ffffff35;
// // //           border-radius: 9px;
// // //           background: #ffffff12;
// // //           color: white;
// // //           cursor: pointer;
// // //           transition: .2s;
// // //         }

// // //         .hp-success-close:hover {
// // //           background: #ffffff25;
// // //         }

// // //         .hp-success-content {
// // //           position: relative;
// // //           display: flex;
// // //           flex-direction: column;
// // //           align-items: center;
// // //           padding: 22px 20px 8px;
// // //           text-align: center;
// // //         }

// // //         .hp-success-icon {
// // //           position: relative;
// // //           display: grid;
// // //           place-items: center;
// // //           width: 68px;
// // //           height: 68px;
// // //           margin-bottom: 12px;
// // //           border: 2px solid #c9e6ce;
// // //           border-radius: 21px;
// // //           background: linear-gradient(145deg, #f1faef, #dff3e2);
// // //           color: var(--hp-green);
// // //           box-shadow: 0 5px 16px #08783f15;
// // //         }

// // //         .hp-success-icon-check {
// // //           position: absolute;
// // //           right: -5px;
// // //           bottom: -4px;
// // //           display: grid;
// // //           place-items: center;
// // //           width: 25px;
// // //           height: 25px;
// // //           border: 2px solid white;
// // //           border-radius: 50%;
// // //           background: var(--hp-green);
// // //           color: white;
// // //         }

// // //         .hp-success-label {
// // //           color: #a17d24;
// // //           font-size: 9px;
// // //           font-weight: 950;
// // //           letter-spacing: 1.6px;
// // //         }

// // //         .hp-success-title {
// // //           margin: 6px 0 13px;
// // //           color: #16462b;
// // //           font-size: 20px;
// // //           line-height: 1.3;
// // //           font-weight: 950;
// // //           overflow-wrap: anywhere;
// // //         }

// // //         .hp-success-details {
// // //           width: 100%;
// // //         }

// // //         .hp-detail-card {
// // //           width: 100%;
// // //           padding: 13px;
// // //           border: 1px solid #d9ead7;
// // //           border-radius: 13px;
// // //           background: #f3faf1;
// // //         }

// // //         .hp-user-info {
// // //           width: 100%;
// // //           padding: 10px 11px;
// // //           margin-bottom: 11px;
// // //           border: 1px solid #e0ebe0;
// // //           border-radius: 10px;
// // //           background: #fff;
// // //         }

// // //         .hp-info-row {
// // //           display: flex;
// // //           justify-content: space-between;
// // //           align-items: center;
// // //           gap: 10px;
// // //           text-align: left;
// // //         }

// // //         .hp-info-row span,
// // //         .hp-source-row span {
// // //           color: #809087;
// // //           font-size: 9px;
// // //           font-weight: 850;
// // //           letter-spacing: .5px;
// // //           text-transform: uppercase;
// // //         }

// // //         .hp-info-row strong {
// // //           color: #254832;
// // //           font-family: monospace;
// // //           font-size: 12px;
// // //           font-weight: 950;
// // //           overflow-wrap: anywhere;
// // //           text-align: right;
// // //         }

// // //         .hp-info-name {
// // //           padding-top: 8px;
// // //           margin-top: 8px;
// // //           border-top: 1px solid #edf2eb;
// // //         }

// // //         .hp-info-name span {
// // //           display: flex;
// // //           align-items: center;
// // //           gap: 4px;
// // //         }

// // //         .hp-info-name strong {
// // //           color: var(--hp-green);
// // //           font-family: inherit;
// // //           font-size: 11px;
// // //           text-transform: uppercase;
// // //         }

// // //         .hp-source-row {
// // //           display: flex;
// // //           justify-content: space-between;
// // //           align-items: center;
// // //           gap: 10px;
// // //           padding: 10px;
// // //           margin-bottom: 10px;
// // //           border: 1px solid #e0ebe0;
// // //           border-radius: 9px;
// // //           background: white;
// // //         }

// // //         .hp-source-row strong {
// // //           color: var(--hp-green);
// // //           font-size: 11px;
// // //           font-weight: 950;
// // //           text-transform: uppercase;
// // //           overflow-wrap: anywhere;
// // //         }

// // //         .hp-amount-block {
// // //           display: flex;
// // //           flex-direction: column;
// // //           align-items: center;
// // //           gap: 5px;
// // //           padding: 9px 5px;
// // //         }

// // //         .hp-amount-label {
// // //           color: #7b8e80;
// // //           font-size: 9px;
// // //           font-weight: 900;
// // //           letter-spacing: 1px;
// // //           text-transform: uppercase;
// // //         }

// // //         .hp-amount-value {
// // //           color: var(--hp-green);
// // //           font-size: clamp(27px, 7vw, 37px);
// // //           line-height: 1.2;
// // //           font-weight: 950;
// // //           overflow-wrap: anywhere;
// // //         }

// // //         .hp-custom-message {
// // //           margin: 0;
// // //           padding: 12px 5px;
// // //           color: #5c7162;
// // //           font-size: 12px;
// // //           font-weight: 650;
// // //           line-height: 1.7;
// // //           overflow-wrap: anywhere;
// // //           white-space: pre-wrap;
// // //         }

// // //         .hp-success-meta {
// // //           display: flex;
// // //           flex-direction: column;
// // //           align-items: center;
// // //           gap: 8px;
// // //           margin-top: 17px;
// // //         }

// // //         .hp-success-meta > span {
// // //           display: flex;
// // //           align-items: center;
// // //           gap: 5px;
// // //           color: #849389;
// // //           font-size: 9px;
// // //           font-weight: 800;
// // //         }

// // //         .hp-success-meta svg {
// // //           color: var(--hp-green);
// // //         }

// // //         .hp-success-meta .hp-secure-badge {
// // //           padding: 6px 10px;
// // //           border: 1px solid #d5e9d5;
// // //           border-radius: 30px;
// // //           background: #edf8ec;
// // //           color: var(--hp-green);
// // //           text-transform: uppercase;
// // //           letter-spacing: .5px;
// // //         }

// // //         .hp-success-footer {
// // //           padding: 14px 20px 19px;
// // //         }

// // //         .hp-success-button {
// // //           display: flex;
// // //           justify-content: center;
// // //           align-items: center;
// // //           gap: 8px;
// // //           width: 100%;
// // //           min-height: 44px;
// // //           padding: 11px 15px;
// // //           border: 1px solid #d6b653;
// // //           border-radius: 10px;
// // //           background: linear-gradient(105deg, #087b43, #07552e);
// // //           color: white;
// // //           font-size: 10px;
// // //           font-weight: 950;
// // //           letter-spacing: 1px;
// // //           text-transform: uppercase;
// // //           cursor: pointer;
// // //           box-shadow: 0 4px 13px #08783f25;
// // //           transition: .2s;
// // //         }

// // //         .hp-success-button:hover {
// // //           transform: translateY(-1px);
// // //           box-shadow: 0 6px 17px #08783f35;
// // //         }

// // //         .hp-success-button:active {
// // //           transform: scale(.98);
// // //         }

// // //         @keyframes hpSuccessFade {
// // //           from { opacity: 0; }
// // //           to { opacity: 1; }
// // //         }

// // //         @keyframes hpSuccessPop {
// // //           from {
// // //             opacity: 0;
// // //             transform: translateY(12px) scale(.97);
// // //           }
// // //           to {
// // //             opacity: 1;
// // //             transform: translateY(0) scale(1);
// // //           }
// // //         }

// // //         @media (max-width: 380px) {
// // //           .hp-success-modal {
// // //             border-radius: 16px;
// // //           }

// // //           .hp-success-content {
// // //             padding: 18px 13px 7px;
// // //           }

// // //           .hp-success-title {
// // //             font-size: 18px;
// // //           }

// // //           .hp-success-footer {
// // //             padding: 12px 14px 15px;
// // //           }

// // //           .hp-detail-card {
// // //             padding: 10px;
// // //           }
// // //         }

// // //         @media (prefers-reduced-motion: reduce) {
// // //           .hp-success-overlay,
// // //           .hp-success-modal {
// // //             animation: none;
// // //           }
// // //         }
// // //       `}</style>

// // //       <div className="hp-success-modal">
// // //         <div className="hp-success-header">
// // //           <div className="hp-success-brand">
// // //             <Sparkles size={16} />
// // //             HELPING POOLS
// // //           </div>

// // //           <button
// // //             type="button"
// // //             className="hp-success-close"
// // //             onClick={onClose}
// // //             aria-label="Close success modal"
// // //           >
// // //             <X size={17} />
// // //           </button>
// // //         </div>

// // //         {renderContent()}

// // //         <div className="hp-success-footer">
// // //           <button
// // //             type="button"
// // //             onClick={onClose}
// // //             className="hp-success-button"
// // //           >
// // //             <CheckCircle2 size={16} />
// // //             Done
// // //           </button>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default SuccessModal;

 



// // import React from "react";
// // import {
// //   CheckCircle2,
// //   Zap,
// //   Landmark,
// //   ArrowRightLeft,
// //   Gift,
// //   ShieldCheck,
// //   ArrowDownLeft,
// //   User,
// //   CalendarDays,
// //   X,
// //   Sparkles,
// // } from "lucide-react";

// // const SuccessModal = ({
// //   isOpen,
// //   onClose,
// //   type = "credit",
// //   userId = "",
// //   userName = "",
// //   amount = 0,
// //   reward = 0,
// //   spinQuantity = 0,
// //   customTitle = "",
// //   customMessage = "",
// //   source = "",
// //   zIndex = 2000,
// // }) => {
// //   if (!isOpen) return null;

// //   const currentDate = new Date().toLocaleDateString("en-GB", {
// //     day: "2-digit",
// //     month: "short",
// //     year: "numeric",
// //   });

// //   const SuccessLayout = ({ title, icon: Icon, children }) => (
// //     <div className="hp-success-content">
// //       <div className="hp-success-icon">
// //         <Icon size={31} strokeWidth={2.3} />
// //         <span className="hp-success-icon-check">
// //           <CheckCircle2 size={16} />
// //         </span>
// //       </div>

// //       <div className="hp-success-label">TRANSACTION SUCCESSFUL</div>

// //       <h2 id="hp-success-title" className="hp-success-title">{title}</h2>

// //       <div className="hp-success-details">{children}</div>

// //       <div className="hp-success-meta">
// //         <span>
// //           <CalendarDays size={12} />
// //           {currentDate}
// //         </span>
// //         <span className="hp-secure-badge">
// //           <ShieldCheck size={13} />
// //            Transaction
// //         </span>
// //       </div>
// //     </div>
// //   );

// //   const UserInfoBlock = ({ idLabel }) => (
// //     <div className="hp-user-info">
// //       <div className="hp-info-row">
// //         <span>{idLabel}</span>
// //         <strong>{userId || "N/A"}</strong>
// //       </div>

// //       {userName && userName !== "N/A" && (
// //         <div className="hp-info-row hp-info-name">
// //           <span>
// //             <User size={11} />
// //             Name
// //           </span>
// //           <strong>{userName}</strong>
// //         </div>
// //       )}
// //     </div>
// //   );

// //   const AmountBlock = ({ label, value, suffix = "", prefix = "" }) => (
// //     <div className="hp-amount-block">
// //       <span className="hp-amount-label">{label}</span>
// //       <strong className="hp-amount-value">
// //         {prefix}{value}{suffix}
// //       </strong>
// //     </div>
// //   );

// //   const DetailCard = ({ children }) => (
// //     <div className="hp-detail-card">{children}</div>
// //   );

// //   const renderContent = () => {
// //     if (customTitle || customMessage) {
// //       return (
// //         <SuccessLayout title={customTitle || "Success"} icon={CheckCircle2}>
// //           <p className="hp-custom-message">{customMessage}</p>
// //         </SuccessLayout>
// //       );
// //     }

// //     switch (type) {
// //       case "withdrawal": {
// //         const isPlan = source && source.toLowerCase().startsWith("plan");

// //         return (
// //           <SuccessLayout
// //             title={isPlan ? "Withdrawal Success" : "Withdrawal Success"}
// //             icon={Landmark}
// //           >
// //             <DetailCard>
// //               <UserInfoBlock idLabel="User ID" />
// //               <AmountBlock
// //                 label="Amount Processed"
// //                 value={amount}
// //                 prefix="$"
// //               />
// //             </DetailCard>
// //           </SuccessLayout>
// //         );
// //       }

// //       case "convert":
// //         return (
// //           <SuccessLayout title="Conversion Done" icon={ArrowRightLeft}>
// //             <DetailCard>
// //               <UserInfoBlock idLabel="User ID" />
// //               <AmountBlock
// //                 label="Converted Value"
// //                 value={amount}
// //                 suffix=" CCT"
// //               />
// //             </DetailCard>
// //           </SuccessLayout>
// //         );

// //       case "stake":
// //         return (
// //           <SuccessLayout title="Staking Done" icon={ShieldCheck}>
// //             <DetailCard>
// //               <UserInfoBlock idLabel="User ID" />
// //               <AmountBlock
// //                 label="Staked Amount"
// //                 value={amount}
// //                 suffix=" CCT"
// //               />
// //             </DetailCard>
// //           </SuccessLayout>
// //         );

// //       case "deposit":
// //         return (
// //           <SuccessLayout title="Deposit Successful" icon={ArrowDownLeft}>
// //             <DetailCard>
// //               <AmountBlock
// //                 label="Fund Added"
// //                 value={amount}
// //                 prefix="+ $"
// //               />
// //             </DetailCard>
// //           </SuccessLayout>
// //         );

// //       case "credit_to_wallet":
// //         return (
// //           <SuccessLayout title="Credit To Wallet Successful" icon={ArrowDownLeft}>
// //             <DetailCard>
// //               <UserInfoBlock idLabel="User ID" />
// //               {source && (
// //                 <div className="hp-source-row">
// //                   <span>Source</span>
// //                   <strong>{source}</strong>
// //                 </div>
// //               )}
// //               <AmountBlock
// //                 label="Amount Added"
// //                 value={amount}
// //                 prefix="+ $"
// //               />
// //             </DetailCard>
// //           </SuccessLayout>
// //         );

// //       case "credit":
// //         return (
// //           <SuccessLayout title="Wallet Credited" icon={ArrowDownLeft}>
// //             <DetailCard>
// //               {source && (
// //                 <div className="hp-source-row">
// //                   <span>Source</span>
// //                   <strong>{source}</strong>
// //                 </div>
// //               )}
// //               <AmountBlock
// //                 label="Amount Added"
// //                 value={amount}
// //                 prefix="+ $"
// //               />
// //             </DetailCard>
// //           </SuccessLayout>
// //         );

// //       case "transfer":
// //         return (
// //           <SuccessLayout title="Wallet Transfer Done" icon={ArrowRightLeft}>
// //             <DetailCard>
// //               <UserInfoBlock idLabel="Sent To" />
// //               <AmountBlock
// //                 label="Transfer Amount"
// //                 value={amount}
// //                 prefix="$"
// //               />
// //             </DetailCard>
// //           </SuccessLayout>
// //         );

// //       case "cct_transfer":
// //         return (
// //           <SuccessLayout title="CCT Transfer Done" icon={ArrowRightLeft}>
// //             <DetailCard>
// //               <UserInfoBlock idLabel="Sent To" />
// //               <AmountBlock
// //                 label="Transfer Amount"
// //                 value={amount}
// //                 suffix=" CCT"
// //               />
// //             </DetailCard>
// //           </SuccessLayout>
// //         );

// //       case "usdt_transfer":
// //         return (
// //           <SuccessLayout title="USDT Transfer Done" icon={ArrowRightLeft}>
// //             <DetailCard>
// //               <UserInfoBlock idLabel="Sent To" />
// //               <AmountBlock
// //                 label="Transfer Amount"
// //                 value={amount}
// //                 prefix="$"
// //               />
// //             </DetailCard>
// //           </SuccessLayout>
// //         );

// //       case "topup":
// //         return (
// //           <SuccessLayout title=" Activated" icon={Zap}>
// //             <DetailCard>
// //               <UserInfoBlock idLabel="User ID" />
// //               <AmountBlock
// //                 label="Activation Value"
// //                 value={amount}
// //                 prefix="$"
// //               />
// //             </DetailCard>
// //           </SuccessLayout>
// //         );

// //       case "buy":
// //         return (
// //           <SuccessLayout title="Spins Purchased" icon={Gift}>
// //             <DetailCard>
// //               <AmountBlock
// //                 label={`Cost: $${amount}`}
// //                 value={spinQuantity}
// //                 suffix=" Spins"
// //               />
// //             </DetailCard>
// //           </SuccessLayout>
// //         );

// //       case "spin":
// //         return (
// //           <SuccessLayout title="Spin Reward" icon={Gift}>
// //             <DetailCard>
// //               <AmountBlock
// //                 label="You Won"
// //                 value={reward}
// //                 prefix="$"
// //               />
// //             </DetailCard>
// //           </SuccessLayout>
// //         );

// //       default:
// //         return null;
// //     }
// //   };

// //   return (
// //     <div className="hp-success-overlay" style={{ zIndex }}>
// //       <style>{`
// //         .hp-success-overlay {
// //           --espresso-bg: #F4F8FF;
// //           --espresso-card: #FFFFFF;
// //           --espresso-panel: #EAF1FC;
// //           --espresso-line: rgba(8,46,112,.16);
// //           --espresso-gold: #B88712;
// //           --espresso-gold-bright: #D6A51D;
// //           --espresso-text: #102A56;
// //           --espresso-muted: #607493;
// //           position: fixed;
// //           inset: 0;
// //           z-index: ${zIndex};
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           padding: max(16px, env(safe-area-inset-top)) 16px max(16px, env(safe-area-inset-bottom));
// //           overflow-y: auto;
// //           background:
// //             radial-gradient(ellipse at 50% 12%, rgba(214,165,29,.13), transparent 48%),
// //             rgba(8,30,70,.62);
// //           -webkit-backdrop-filter: blur(12px);
// //           backdrop-filter: blur(12px);
// //           font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
// //           animation: espressoOverlayIn .22s ease-out both;
// //         }
// //         .hp-success-overlay * { box-sizing: border-box; }
// //         .hp-success-modal {
// //           position: relative;
// //           width: min(100%, 410px);
// //           max-height: min(88dvh, 720px);
// //           overflow: auto;
// //           border: 1px solid var(--espresso-line);
// //           border-radius: 25px;
// //           color: var(--espresso-text);
// //           background: linear-gradient(155deg, #FFFFFF 0%, #F7FAFF 58%, #EAF1FC 100%);
// //           box-shadow: 0 28px 100px rgba(0,0,0,.58), 0 0 0 1px rgba(255,255,255,.025) inset;
// //           animation: espressoModalIn .34s cubic-bezier(.2,.8,.2,1) both;
// //           scrollbar-width: thin;
// //           scrollbar-color: rgba(8,46,112,.22) transparent;
// //         }
// //         .hp-success-modal:before {
// //           content: "";
// //           position: absolute;
// //           inset: 0 18% auto;
// //           height: 1px;
// //           background: linear-gradient(90deg, transparent, var(--espresso-gold-bright), transparent);
// //           opacity: .8;
// //           pointer-events: none;
// //         }
// //         .hp-success-header {
// //           display: flex;
// //           justify-content: space-between;
// //           align-items: center;
// //           gap: 12px;
// //           padding: 17px 19px;
// //           border-bottom: 1px solid var(--espresso-line);
// //           background: rgba(255,255,255,.018);
// //         }
// //         .hp-success-brand {
// //           display: flex;
// //           align-items: center;
// //           gap: 9px;
// //           color: var(--espresso-gold-bright);
// //           font-size: 11px;
// //           font-weight: 850;
// //           letter-spacing: 1.7px;
// //         }
// //         .hp-success-brand svg { color: var(--espresso-gold); }
// //         .hp-success-close {
// //           display: grid;
// //           place-items: center;
// //           width: 35px;
// //           height: 35px;
// //           flex: 0 0 35px;
// //           border: 1px solid var(--espresso-line);
// //           border-radius: 12px;
// //           color: #29466F;
// //           background: rgba(8,46,112,.035);
// //           cursor: pointer;
// //           transition: background .2s, border-color .2s, transform .2s;
// //         }
// //         .hp-success-close:hover {
// //           background: rgba(214,165,29,.12);
// //           border-color: rgba(214,165,29,.55);
// //           transform: rotate(5deg);
// //         }
// //         .hp-success-content {
// //           position: relative;
// //           display: flex;
// //           flex-direction: column;
// //           align-items: center;
// //           padding: 27px 23px 9px;
// //           text-align: center;
// //         }
// //         .hp-success-icon {
// //           position: relative;
// //           display: grid;
// //           place-items: center;
// //           width: 76px;
// //           height: 76px;
// //           margin: 2px 0 17px;
// //           border: 1px solid rgba(214,165,29,.42);
// //           border-radius: 25px;
// //           color: var(--espresso-gold-bright);
// //           background: linear-gradient(145deg, rgba(214,165,29,.17), rgba(8,46,112,.045));
// //           box-shadow: 0 12px 35px rgba(0,0,0,.25), 0 0 30px rgba(214,165,29,.09), inset 0 1px rgba(255,255,255,.08);
// //           animation: espressoIconIn .5s .08s cubic-bezier(.2,.8,.2,1) both;
// //         }
// //         .hp-success-icon-check {
// //           position: absolute;
// //           right: -7px;
// //           bottom: -5px;
// //           display: grid;
// //           place-items: center;
// //           width: 27px;
// //           height: 27px;
// //           border: 3px solid #FFFFFF;
// //           border-radius: 50%;
// //           color: #FFFFFF;
// //           background: var(--espresso-gold-bright);
// //           box-shadow: 0 4px 12px rgba(0,0,0,.3);
// //         }
// //         .hp-success-label {
// //           color: var(--espresso-gold);
// //           font-size: 9px;
// //           font-weight: 900;
// //           letter-spacing: 2.2px;
// //         }
// //         .hp-success-title {
// //           max-width: 100%;
// //           margin: 8px 0 17px;
// //           color: #102A56;
// //           font-size: clamp(20px, 5vw, 24px);
// //           line-height: 1.25;
// //           font-weight: 800;
// //           letter-spacing: -.55px;
// //           overflow-wrap: anywhere;
// //         }
// //         .hp-success-details { width: 100%; }
// //         .hp-detail-card {
// //           width: 100%;
// //           padding: 15px;
// //           border: 1px solid var(--espresso-line);
// //           border-radius: 17px;
// //           background: linear-gradient(145deg, #F4F8FF, #FFFFFF);
// //           box-shadow: inset 0 1px rgba(8,46,112,.035);
// //         }
// //         .hp-user-info {
// //           width: 100%;
// //           padding: 12px 13px;
// //           margin-bottom: 12px;
// //           border: 1px solid rgba(8,46,112,.13);
// //           border-radius: 12px;
// //           background: rgba(8,46,112,.035);
// //         }
// //         .hp-info-row, .hp-source-row {
// //           display: flex;
// //           justify-content: space-between;
// //           align-items: center;
// //           gap: 12px;
// //           text-align: left;
// //         }
// //         .hp-info-row span, .hp-source-row span {
// //           color: var(--espresso-muted);
// //           font-size: 10px;
// //           font-weight: 750;
// //           letter-spacing: .8px;
// //           text-transform: uppercase;
// //         }
// //         .hp-info-row strong {
// //           max-width: 65%;
// //           color: #173B70;
// //           font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
// //           font-size: 12px;
// //           font-weight: 800;
// //           overflow-wrap: anywhere;
// //           text-align: right;
// //         }
// //         .hp-info-name {
// //           padding-top: 10px;
// //           margin-top: 10px;
// //           border-top: 1px solid rgba(214,165,29,.12);
// //         }
// //         .hp-info-name span { display: flex; align-items: center; gap: 5px; }
// //         .hp-info-name strong {
// //           color: var(--espresso-gold-bright);
// //           font-family: inherit;
// //           font-size: 11px;
// //           text-transform: none;
// //         }
// //         .hp-source-row {
// //           padding: 11px 12px;
// //           margin-bottom: 11px;
// //           border: 1px solid rgba(8,46,112,.13);
// //           border-radius: 11px;
// //           background: rgba(8,46,112,.035);
// //         }
// //         .hp-source-row strong {
// //           max-width: 68%;
// //           color: var(--espresso-gold-bright);
// //           font-size: 11px;
// //           font-weight: 800;
// //           text-align: right;
// //           overflow-wrap: anywhere;
// //         }
// //         .hp-amount-block {
// //           display: flex;
// //           flex-direction: column;
// //           align-items: center;
// //           gap: 7px;
// //           padding: 13px 6px 8px;
// //         }
// //         .hp-amount-label {
// //           color: var(--espresso-muted);
// //           font-size: 9px;
// //           font-weight: 850;
// //           letter-spacing: 1.45px;
// //           text-transform: uppercase;
// //         }
// //         .hp-amount-value {
// //           max-width: 100%;
// //           color: var(--espresso-gold-bright);
// //           font-size: clamp(29px, 8vw, 40px);
// //           line-height: 1.15;
// //           font-weight: 850;
// //           letter-spacing: -1.2px;
// //           overflow-wrap: anywhere;
// //           text-shadow: 0 4px 24px rgba(214,165,29,.12);
// //         }
// //         .hp-custom-message {
// //           margin: 0;
// //           padding: 12px 5px;
// //           color: #526987;
// //           font-size: 13px;
// //           font-weight: 500;
// //           line-height: 1.75;
// //           overflow-wrap: anywhere;
// //           white-space: pre-wrap;
// //         }
// //         .hp-success-meta {
// //           display: flex;
// //           flex-wrap: wrap;
// //           justify-content: center;
// //           align-items: center;
// //           gap: 9px;
// //           margin-top: 18px;
// //         }
// //         .hp-success-meta > span {
// //           display: flex;
// //           align-items: center;
// //           gap: 6px;
// //           color: #607493;
// //           font-size: 10px;
// //           font-weight: 700;
// //         }
// //         .hp-success-meta svg { color: var(--espresso-gold); }
// //         .hp-success-meta .hp-secure-badge {
// //           padding: 7px 11px;
// //           border: 1px solid rgba(8,46,112,.16);
// //           border-radius: 30px;
// //           color: var(--espresso-gold-bright);
// //           background: rgba(214,165,29,.09);
// //           letter-spacing: .55px;
// //           text-transform: uppercase;
// //         }
// //         .hp-success-footer { padding: 16px 23px 22px; }
// //         .hp-success-button {
// //           display: flex;
// //           justify-content: center;
// //           align-items: center;
// //           gap: 9px;
// //           width: 100%;
// //           min-height: 49px;
// //           padding: 12px 16px;
// //           border: 1px solid rgba(255,229,138,.8);
// //           border-radius: 13px;
// //           color: #082E70;
// //           background: linear-gradient(110deg, #D6A51D, #FFE58A 52%, #D6A51D);
// //           box-shadow: 0 8px 22px rgba(0,0,0,.25), inset 0 1px rgba(255,255,255,.35);
// //           font-size: 11px;
// //           font-weight: 900;
// //           letter-spacing: 1.35px;
// //           text-transform: uppercase;
// //           cursor: pointer;
// //           transition: transform .2s, filter .2s, box-shadow .2s;
// //         }
// //         .hp-success-button:hover {
// //           filter: brightness(1.08);
// //           transform: translateY(-2px);
// //           box-shadow: 0 12px 25px rgba(0,0,0,.32);
// //         }
// //         .hp-success-button:active { transform: scale(.985); }
// //         .hp-success-close:focus-visible, .hp-success-button:focus-visible {
// //           outline: 2px solid var(--espresso-gold-bright);
// //           outline-offset: 3px;
// //         }
// //         @keyframes espressoOverlayIn { from { opacity: 0; } to { opacity: 1; } }
// //         @keyframes espressoModalIn {
// //           from { opacity: 0; transform: translateY(18px) scale(.965); }
// //           to { opacity: 1; transform: translateY(0) scale(1); }
// //         }
// //         @keyframes espressoIconIn {
// //           from { opacity: 0; transform: scale(.72) rotate(-8deg); }
// //           to { opacity: 1; transform: scale(1) rotate(0); }
// //         }
// //         @media (max-width: 420px) {
// //           .hp-success-overlay { padding-left: 12px; padding-right: 12px; }
// //           .hp-success-modal { border-radius: 21px; }
// //           .hp-success-header { padding: 14px 15px; }
// //           .hp-success-content { padding: 23px 15px 7px; }
// //           .hp-detail-card { padding: 12px; }
// //           .hp-success-footer { padding: 13px 15px 17px; }
// //         }
// //         @media (prefers-reduced-motion: reduce) {
// //           .hp-success-overlay, .hp-success-modal, .hp-success-icon { animation: none; }
// //           .hp-success-close, .hp-success-button { transition: none; }
// //         }
// //       `}</style>

// //       <div className="hp-success-modal" role="dialog" aria-modal="true" aria-labelledby="hp-success-title">
// //         <div className="hp-success-header">
// //           <div className="hp-success-brand">
// //             <Sparkles size={16} />
// //             ONPASSIVE GLOBAL
// //           </div>

// //           <button
// //             type="button"
// //             className="hp-success-close"
// //             onClick={onClose}
// //             aria-label="Close success modal"
// //           >
// //             <X size={17} />
// //           </button>
// //         </div>

// //         {renderContent()}

// //         <div className="hp-success-footer">
// //           <button
// //             type="button"
// //             onClick={onClose}
// //             className="hp-success-button"
// //           >
// //             <CheckCircle2 size={16} />
// //             Done
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default SuccessModal;



// import React from "react";
// import {
//   CheckCircle2,
//   Zap,
//   Landmark,
//   ArrowRightLeft,
//   Gift,
//   ShieldCheck,
//   ArrowDownLeft,
//   User,
//   CalendarDays,
//   X,
//   Sparkles,
// } from "lucide-react";

// const SuccessModal = ({
//   isOpen,
//   onClose,
//   type = "credit",
//   userId = "",
//   userName = "",
//   amount = 0,
//   reward = 0,
//   spinQuantity = 0,
//   customTitle = "",
//   customMessage = "",
//   source = "",
//   zIndex = 2000,
// }) => {
//   if (!isOpen) return null;

//   const currentDate = new Date().toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });

//   const SuccessLayout = ({ title, icon: Icon, children }) => (
//     <div className="hp-success-content">
       

//       <div className="hp-success-label">TRANSACTION SUCCESSFUL</div>

//       <h2 id="hp-success-title" className="hp-success-title">{title}</h2>

//       <div className="hp-success-details">{children}</div>

//       <div className="hp-success-meta">
//         <span>
//           <CalendarDays size={12} />
//           {currentDate}
//         </span>
//         <span className="hp-secure-badge">
//           <ShieldCheck size={13} />
//            Transaction
//         </span>
//       </div>
//     </div>
//   );

//   const UserInfoBlock = ({ idLabel }) => (
//     <div className="hp-user-info">
//       <div className="hp-info-row">
//         <span>{idLabel}</span>
//         <strong>{userId || "N/A"}</strong>
//       </div>

//       {userName && userName !== "N/A" && (
//         <div className="hp-info-row hp-info-name">
//           <span>
//             <User size={11} />
//             Name
//           </span>
//           <strong>{userName}</strong>
//         </div>
//       )}
//     </div>
//   );

//   const AmountBlock = ({ label, value, suffix = "", prefix = "" }) => (
//     <div className="hp-amount-block">
//       <span className="hp-amount-label">{label}</span>
//       <strong className="hp-amount-value">
//         {prefix}{value}{suffix}
//       </strong>
//     </div>
//   );

//   const DetailCard = ({ children }) => (
//     <div className="hp-detail-card">{children}</div>
//   );

//   const renderContent = () => {
//     if (customTitle || customMessage) {
//       return (
//         <SuccessLayout title={customTitle || "Success"} icon={CheckCircle2}>
//           <p className="hp-custom-message">{customMessage}</p>
//         </SuccessLayout>
//       );
//     }

//     switch (type) {
//       case "withdrawal": {
//         const isPlan = source && source.toLowerCase().startsWith("plan");

//         return (
//           <SuccessLayout
//             title={isPlan ? "Withdrawal Success" : "Withdrawal Success"}
//             icon={Landmark}
//           >
//             <DetailCard>
//               <UserInfoBlock idLabel="User ID" />
//               <AmountBlock
//                 label="Amount Processed"
//                 value={amount}
//                 prefix="$"
//               />
//             </DetailCard>
//           </SuccessLayout>
//         );
//       }

//       case "convert":
//         return (
//           <SuccessLayout title="Conversion Done" icon={ArrowRightLeft}>
//             <DetailCard>
//               <UserInfoBlock idLabel="User ID" />
//               <AmountBlock
//                 label="Converted Value"
//                 value={amount}
//                 suffix=" CCT"
//               />
//             </DetailCard>
//           </SuccessLayout>
//         );

//       case "stake":
//         return (
//           <SuccessLayout title="Staking Done" icon={ShieldCheck}>
//             <DetailCard>
//               <UserInfoBlock idLabel="User ID" />
//               <AmountBlock
//                 label="Staked Amount"
//                 value={amount}
//                 suffix=" CCT"
//               />
//             </DetailCard>
//           </SuccessLayout>
//         );

//       case "deposit":
//         return (
//           <SuccessLayout title="Deposit Successful" icon={ArrowDownLeft}>
//             <DetailCard>
//               <AmountBlock
//                 label="Fund Added"
//                 value={amount}
//                 prefix="+ $"
//               />
//             </DetailCard>
//           </SuccessLayout>
//         );

//       case "credit_to_wallet":
//         return (
//           <SuccessLayout title="Credit To Wallet Successful" icon={ArrowDownLeft}>
//             <DetailCard>
//               <UserInfoBlock idLabel="User ID" />
//               {source && (
//                 <div className="hp-source-row">
//                   <span>Source</span>
//                   <strong>{source}</strong>
//                 </div>
//               )}
//               <AmountBlock
//                 label="Amount Added"
//                 value={amount}
//                 prefix="+ $"
//               />
//             </DetailCard>
//           </SuccessLayout>
//         );

//       case "credit":
//         return (
//           <SuccessLayout title="Wallet Credited" icon={ArrowDownLeft}>
//             <DetailCard>
//               {source && (
//                 <div className="hp-source-row">
//                   <span>Source</span>
//                   <strong>{source}</strong>
//                 </div>
//               )}
//               <AmountBlock
//                 label="Amount Added"
//                 value={amount}
//                 prefix="+ $"
//               />
//             </DetailCard>
//           </SuccessLayout>
//         );

//       case "transfer":
//         return (
//           <SuccessLayout title="Wallet Transfer Done" icon={ArrowRightLeft}>
//             <DetailCard>
//               <UserInfoBlock idLabel="Sent To" />
//               <AmountBlock
//                 label="Transfer Amount"
//                 value={amount}
//                 prefix="$"
//               />
//             </DetailCard>
//           </SuccessLayout>
//         );

//       case "cct_transfer":
//         return (
//           <SuccessLayout title="CCT Transfer Done" icon={ArrowRightLeft}>
//             <DetailCard>
//               <UserInfoBlock idLabel="Sent To" />
//               <AmountBlock
//                 label="Transfer Amount"
//                 value={amount}
//                 suffix=" CCT"
//               />
//             </DetailCard>
//           </SuccessLayout>
//         );

//       case "usdt_transfer":
//         return (
//           <SuccessLayout title="USDT Transfer Done" icon={ArrowRightLeft}>
//             <DetailCard>
//               <UserInfoBlock idLabel="Sent To" />
//               <AmountBlock
//                 label="Transfer Amount"
//                 value={amount}
//                 prefix="$"
//               />
//             </DetailCard>
//           </SuccessLayout>
//         );

//       case "topup":
//         return (
//           <SuccessLayout title=" Activated" icon={Zap}>
//             <DetailCard>
//               <UserInfoBlock idLabel="User ID" />
//               <AmountBlock
//                 label="Activation Value"
//                 value={amount}
//                 prefix="$"
//               />
//             </DetailCard>
//           </SuccessLayout>
//         );

//       case "buy":
//         return (
//           <SuccessLayout title="Spins Purchased" icon={Gift}>
//             <DetailCard>
//               <AmountBlock
//                 label={`Cost: $${amount}`}
//                 value={spinQuantity}
//                 suffix=" Spins"
//               />
//             </DetailCard>
//           </SuccessLayout>
//         );

//       case "spin":
//         return (
//           <SuccessLayout title="Spin Reward" icon={Gift}>
//             <DetailCard>
//               <AmountBlock
//                 label="You Won"
//                 value={reward}
//                 prefix="$"
//               />
//             </DetailCard>
//           </SuccessLayout>
//         );

//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="hp-success-overlay" style={{ zIndex }}>
//       <style>{`
//         .hp-success-overlay {
//           --espresso-bg: #F4F8FF;
//           --espresso-card: #FFFFFF;
//           --espresso-panel: #EAF1FC;
//           --espresso-line: rgba(8,46,112,.16);
//           --espresso-gold: #B88712;
//           --espresso-gold-bright: #D6A51D;
//           --espresso-text: #102A56;
//           --espresso-muted: #607493;
//           position: fixed;
//           inset: 0;
//           z-index: ${zIndex};
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           padding: max(16px, env(safe-area-inset-top)) 16px max(16px, env(safe-area-inset-bottom));
//           overflow-y: auto;
//           background:
//             radial-gradient(ellipse at 50% 12%, rgba(214,165,29,.13), transparent 48%),
//             rgba(8,30,70,.62);
//           -webkit-backdrop-filter: blur(12px);
//           backdrop-filter: blur(12px);
//           font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
//           animation: espressoOverlayIn .22s ease-out both;
//         }
//         .hp-success-overlay * { box-sizing: border-box; }
//         .hp-success-modal {
//           position: relative;
//           width: min(100%, 410px);
//           max-height: min(88dvh, 720px);
//           overflow: auto;
//           border: 1px solid var(--espresso-line);
//           border-radius: 25px;
//           color: var(--espresso-text);
//           background: linear-gradient(155deg, #FFFFFF 0%, #F7FAFF 58%, #EAF1FC 100%);
//           box-shadow: 0 28px 100px rgba(0,0,0,.58), 0 0 0 1px rgba(255,255,255,.025) inset;
//           animation: espressoModalIn .34s cubic-bezier(.2,.8,.2,1) both;
//           scrollbar-width: thin;
//           scrollbar-color: rgba(8,46,112,.22) transparent;
//         }
//         .hp-success-modal:before {
//           content: "";
//           position: absolute;
//           inset: 0 18% auto;
//           height: 1px;
//           background: linear-gradient(90deg, transparent, var(--espresso-gold-bright), transparent);
//           opacity: .8;
//           pointer-events: none;
//         }
//         .hp-success-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           gap: 12px;
//           padding: 17px 19px;
//           border-bottom: 1px solid var(--espresso-line);
//           background: rgba(255,255,255,.018);
//         }
//         .hp-success-brand {
//           display: flex;
//           align-items: center;
//           gap: 9px;
//           color: var(--espresso-gold-bright);
//           font-size: 11px;
//           font-weight: 850;
//           letter-spacing: 1.7px;
//         }
//         .hp-success-brand svg { color: var(--espresso-gold); }
//         .hp-success-close {
//           display: grid;
//           place-items: center;
//           width: 35px;
//           height: 35px;
//           flex: 0 0 35px;
//           border: 1px solid var(--espresso-line);
//           border-radius: 12px;
//           color: #29466F;
//           background: rgba(8,46,112,.035);
//           cursor: pointer;
//           transition: background .2s, border-color .2s, transform .2s;
//         }
//         .hp-success-close:hover {
//           background: rgba(214,165,29,.12);
//           border-color: rgba(214,165,29,.55);
//           transform: rotate(5deg);
//         }
//         .hp-success-content {
//           position: relative;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           padding: 27px 23px 9px;
//           text-align: center;
//         }
//         .hp-success-icon {
//           position: relative;
//           display: grid;
//           place-items: center;
//           width: 76px;
//           height: 76px;
//           margin: 2px 0 17px;
//           border: 1px solid rgba(214,165,29,.42);
//           border-radius: 25px;
//           color: var(--espresso-gold-bright);
//           background: linear-gradient(145deg, rgba(214,165,29,.17), rgba(8,46,112,.045));
//           box-shadow: 0 12px 35px rgba(0,0,0,.25), 0 0 30px rgba(214,165,29,.09), inset 0 1px rgba(255,255,255,.08);
//           animation: espressoIconIn .5s .08s cubic-bezier(.2,.8,.2,1) both;
//         }
//         .hp-success-icon-check {
//           position: absolute;
//           right: -7px;
//           bottom: -5px;
//           display: grid;
//           place-items: center;
//           width: 27px;
//           height: 27px;
//           border: 3px solid #FFFFFF;
//           border-radius: 50%;
//           color: #FFFFFF;
//           background: var(--espresso-gold-bright);
//           box-shadow: 0 4px 12px rgba(0,0,0,.3);
//         }
//         .hp-success-label {
//           color: var(--espresso-gold);
//           font-size: 9px;
//           font-weight: 900;
//           letter-spacing: 2.2px;
//         }
//         .hp-success-title {
//           max-width: 100%;
//           margin: 8px 0 17px;
//           color: #102A56;
//           font-size: clamp(20px, 5vw, 24px);
//           line-height: 1.25;
//           font-weight: 800;
//           letter-spacing: -.55px;
//           overflow-wrap: anywhere;
//         }
//         .hp-success-details { width: 100%; }
//         .hp-detail-card {
//           width: 100%;
//           padding: 15px;
//           border: 1px solid var(--espresso-line);
//           border-radius: 17px;
//           background: linear-gradient(145deg, #F4F8FF, #FFFFFF);
//           box-shadow: inset 0 1px rgba(8,46,112,.035);
//         }
//         .hp-user-info {
//           width: 100%;
//           padding: 12px 13px;
//           margin-bottom: 12px;
//           border: 1px solid rgba(8,46,112,.13);
//           border-radius: 12px;
//           background: rgba(8,46,112,.035);
//         }
//         .hp-info-row, .hp-source-row {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           gap: 12px;
//           text-align: left;
//         }
//         .hp-info-row span, .hp-source-row span {
//           color: var(--espresso-muted);
//           font-size: 10px;
//           font-weight: 750;
//           letter-spacing: .8px;
//           text-transform: uppercase;
//         }
//         .hp-info-row strong {
//           max-width: 65%;
//           color: #173B70;
//           font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
//           font-size: 12px;
//           font-weight: 800;
//           overflow-wrap: anywhere;
//           text-align: right;
//         }
//         .hp-info-name {
//           padding-top: 10px;
//           margin-top: 10px;
//           border-top: 1px solid rgba(214,165,29,.12);
//         }
//         .hp-info-name span { display: flex; align-items: center; gap: 5px; }
//         .hp-info-name strong {
//           color: var(--espresso-gold-bright);
//           font-family: inherit;
//           font-size: 11px;
//           text-transform: none;
//         }
//         .hp-source-row {
//           padding: 11px 12px;
//           margin-bottom: 11px;
//           border: 1px solid rgba(8,46,112,.13);
//           border-radius: 11px;
//           background: rgba(8,46,112,.035);
//         }
//         .hp-source-row strong {
//           max-width: 68%;
//           color: var(--espresso-gold-bright);
//           font-size: 11px;
//           font-weight: 800;
//           text-align: right;
//           overflow-wrap: anywhere;
//         }
//         .hp-amount-block {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           gap: 7px;
//           padding: 13px 6px 8px;
//         }
//         .hp-amount-label {
//           color: var(--espresso-muted);
//           font-size: 9px;
//           font-weight: 850;
//           letter-spacing: 1.45px;
//           text-transform: uppercase;
//         }
//         .hp-amount-value {
//           max-width: 100%;
//           color: var(--espresso-gold-bright);
//           font-size: clamp(29px, 8vw, 40px);
//           line-height: 1.15;
//           font-weight: 850;
//           letter-spacing: -1.2px;
//           overflow-wrap: anywhere;
//           text-shadow: 0 4px 24px rgba(214,165,29,.12);
//         }
//         .hp-custom-message {
//           margin: 0;
//           padding: 12px 5px;
//           color: #526987;
//           font-size: 13px;
//           font-weight: 500;
//           line-height: 1.75;
//           overflow-wrap: anywhere;
//           white-space: pre-wrap;
//         }
//         .hp-success-meta {
//           display: flex;
//           flex-wrap: wrap;
//           justify-content: center;
//           align-items: center;
//           gap: 9px;
//           margin-top: 18px;
//         }
//         .hp-success-meta > span {
//           display: flex;
//           align-items: center;
//           gap: 6px;
//           color: #607493;
//           font-size: 10px;
//           font-weight: 700;
//         }
//         .hp-success-meta svg { color: var(--espresso-gold); }
//         .hp-success-meta .hp-secure-badge {
//           padding: 7px 11px;
//           border: 1px solid rgba(8,46,112,.16);
//           border-radius: 30px;
//           color: var(--espresso-gold-bright);
//           background: rgba(214,165,29,.09);
//           letter-spacing: .55px;
//           text-transform: uppercase;
//         }
//         .hp-success-footer { padding: 16px 23px 22px; }
//         .hp-success-button {
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           gap: 9px;
//           width: 100%;
//           min-height: 49px;
//           padding: 12px 16px;
//           border: 1px solid rgba(255,229,138,.8);
//           border-radius: 13px;
//           color: #082E70;
//           background: linear-gradient(110deg, #D6A51D, #FFE58A 52%, #D6A51D);
//           box-shadow: 0 8px 22px rgba(0,0,0,.25), inset 0 1px rgba(255,255,255,.35);
//           font-size: 11px;
//           font-weight: 900;
//           letter-spacing: 1.35px;
//           text-transform: uppercase;
//           cursor: pointer;
//           transition: transform .2s, filter .2s, box-shadow .2s;
//         }
//         .hp-success-button:hover {
//           filter: brightness(1.08);
//           transform: translateY(-2px);
//           box-shadow: 0 12px 25px rgba(0,0,0,.32);
//         }
//         .hp-success-button:active { transform: scale(.985); }
//         .hp-success-close:focus-visible, .hp-success-button:focus-visible {
//           outline: 2px solid var(--espresso-gold-bright);
//           outline-offset: 3px;
//         }
//         @keyframes espressoOverlayIn { from { opacity: 0; } to { opacity: 1; } }
//         @keyframes espressoModalIn {
//           from { opacity: 0; transform: translateY(18px) scale(.965); }
//           to { opacity: 1; transform: translateY(0) scale(1); }
//         }
//         @keyframes espressoIconIn {
//           from { opacity: 0; transform: scale(.72) rotate(-8deg); }
//           to { opacity: 1; transform: scale(1) rotate(0); }
//         }
//         @media (max-width: 420px) {
//           .hp-success-overlay { padding-left: 12px; padding-right: 12px; }
//           .hp-success-modal { border-radius: 21px; }
//           .hp-success-header { padding: 14px 15px; }
//           .hp-success-content { padding: 23px 15px 7px; }
//           .hp-detail-card { padding: 12px; }
//           .hp-success-footer { padding: 13px 15px 17px; }
//         }
//         @media (prefers-reduced-motion: reduce) {
//           .hp-success-overlay, .hp-success-modal, .hp-success-icon { animation: none; }
//           .hp-success-close, .hp-success-button { transition: none; }
//         }


//         /* ONPASSIVE GLOBAL — premium blue & gold success design */
//         .hp-success-overlay {
//           background: radial-gradient(ellipse at 50% 8%, rgba(40,105,205,.22), transparent 48%), rgba(3,17,43,.78);
//           -webkit-backdrop-filter: blur(15px);
//           backdrop-filter: blur(15px);
//           padding: max(12px, env(safe-area-inset-top)) 12px max(12px, env(safe-area-inset-bottom));
//         }
//         .hp-success-modal {
//           width: min(100%, 480px);
//           max-height: min(94dvh, 860px);
//           border: 2px solid #D6A51D;
//           border-radius: 27px;
//           overflow: auto;
//           background: linear-gradient(155deg, #FFFFFF 0%, #F8FBFF 60%, #EAF2FF 100%);
//           box-shadow: 0 30px 90px rgba(0,0,0,.48), 0 0 28px rgba(244,196,58,.16), inset 0 1px rgba(255,255,255,.9);
//         }
//         .hp-success-modal:before { display: none; }
//         .hp-success-header {
//           min-height: 78px;
//           padding: 16px 20px;
//           border-bottom: 3px solid #E5B82E;
//           background: linear-gradient(115deg, #06245F 0%, #0B3F91 58%, #082B70 100%);
//         }
//         .hp-success-brand {
//           gap: 10px;
//           color: #FFFFFF;
//           font-size: clamp(11px, 3vw, 14px);
//           font-weight: 900;
//           letter-spacing: 1.8px;
//           white-space: nowrap;
//         }
//         .hp-success-brand svg { color: #FFE078; width: 21px; height: 21px; }
//         .hp-success-close {
//           width: 42px; height: 42px; flex-basis: 42px;
//           border: 1px solid rgba(255,255,255,.55);
//           border-radius: 14px;
//           color: #FFFFFF;
//           background: rgba(255,255,255,.12);
//         }
//         .hp-success-close:hover { color: #082E70; background: #FFE58A; border-color: #FFE58A; }
//         .hp-success-content { padding: 25px 22px 10px; }
//         .hp-success-icon {
//           width: 112px; height: 112px;
//           margin: 0 0 21px;
//           border: 5px solid #E3B62C;
//           border-radius: 50%;
//           color: #FFFFFF;
//           background: radial-gradient(circle at 32% 22%, #1686F5 0%, #0750B6 45%, #06245F 100%);
//           box-shadow: 0 0 0 8px rgba(214,165,29,.10), 0 13px 28px rgba(5,45,110,.22), inset 0 2px 8px rgba(255,255,255,.35);
//         }
//         .hp-success-icon > svg { width: 43px; height: 43px; }
//         .hp-success-icon-check {
//           right: -5px; bottom: -2px;
//           width: 34px; height: 34px;
//           border: 3px solid #FFFFFF;
//           color: #082E70;
//           background: linear-gradient(145deg, #FFE58A, #D6A51D);
//         }
//         .hp-success-icon-check svg { width: 18px; height: 18px; }
//         .hp-success-label {
//           color: #A87908;
//           font-size: 11px;
//           letter-spacing: 2.1px;
//         }
//         .hp-success-title {
//           margin: 10px 0 21px;
//           color: #082E70;
//           font-size: clamp(23px, 6vw, 31px);
//           font-weight: 900;
//           letter-spacing: -.7px;
//         }
//         .hp-detail-card {
//           padding: 17px;
//           border: 2px solid #E1B52C;
//           border-radius: 22px;
//           background: linear-gradient(145deg, #FFFFFF, #F5F9FF);
//           box-shadow: 0 12px 25px rgba(8,46,112,.08), inset 0 1px #FFFFFF;
//         }
//         .hp-user-info {
//           padding: 12px 14px;
//           margin-bottom: 12px;
//           border: 1px solid #D7E1F1;
//           border-radius: 15px;
//           background: #FFFFFF;
//         }
//         .hp-info-row { min-height: 34px; }
//         .hp-info-row span, .hp-source-row span {
//           color: #62738D; font-size: 11px; letter-spacing: 1px;
//         }
//         .hp-info-row strong { color: #0B438F; font-size: 13px; }
//         .hp-info-name { border-top: 1px solid #E1E8F3; }
//         .hp-info-name strong { color: #0B438F; font-size: 13px; }
//         .hp-source-row {
//           min-height: 58px;
//           padding: 12px 14px;
//           margin-bottom: 12px;
//           border: 1px solid #D5E2F6;
//           border-radius: 14px;
//           background: linear-gradient(100deg, #F1F6FF, #E4EEFF);
//         }
//         .hp-source-row strong {
//           max-width: 70%; color: #0A438E; font-size: 13px;
//         }
//         .hp-amount-block {
//           min-height: 105px;
//           justify-content: center;
//           gap: 8px;
//           padding: 17px 12px;
//           border-radius: 16px;
//           background: linear-gradient(110deg, #EDF4FF, #DCEAFF 52%, #EFF5FF);
//         }
//         .hp-amount-label { color: #647895; font-size: 10px; letter-spacing: 1.65px; }
//         .hp-amount-value {
//           color: #08458F;
//           font-size: clamp(34px, 9vw, 46px);
//           text-shadow: none;
//         }
//         .hp-custom-message {
//           color: #425D82;
//           font-size: 14px;
//           line-height: 1.7;
//         }
//         .hp-success-meta {
//           gap: 10px;
//           margin-top: 19px;
//           padding: 10px 12px;
//           border: 1px solid #D7E4F8;
//           border-radius: 18px;
//           background: linear-gradient(110deg, #F0F6FF, #E5EFFF);
//         }
//         .hp-success-meta > span { color: #24466F; font-size: 11px; }
//         .hp-success-meta svg { color: #0B4A98; }
//         .hp-success-meta .hp-secure-badge {
//           padding: 8px 12px;
//           border: 1.5px solid #D6A51D;
//           color: #082E70;
//           background: linear-gradient(110deg, #FFF8DD, #FFFFFF);
//           font-size: 10px;
//         }
//         .hp-success-meta .hp-secure-badge svg { color: #0B4A98; }
//         .hp-success-footer {
//           padding: 17px 22px 22px;
//           border-top: 1px solid #E3EAF5;
//           background: rgba(255,255,255,.72);
//         }
//         .hp-success-button {
//           min-height: 61px;
//           border: 2px solid #B8860B;
//           border-radius: 19px;
//           color: #082E70;
//           background: linear-gradient(105deg, #D6A51D 0%, #FFE783 48%, #D6A51D 100%);
//           box-shadow: 0 9px 20px rgba(154,111,9,.22), inset 0 2px 1px rgba(255,255,255,.65), inset 0 -2px 2px rgba(125,83,0,.18);
//           font-size: 14px;
//           letter-spacing: 2px;
//         }
//         .hp-success-button svg { width: 20px; height: 20px; }
//         .hp-success-button:hover { filter: brightness(1.04); box-shadow: 0 12px 24px rgba(154,111,9,.27); }
//         @media (max-width: 420px) {
//           .hp-success-modal { border-radius: 22px; max-height: 95dvh; }
//           .hp-success-header { min-height: 68px; padding: 13px 15px; }
//           .hp-success-content { padding: 20px 14px 8px; }
//           .hp-success-icon { width: 96px; height: 96px; margin-bottom: 18px; }
//           .hp-detail-card { padding: 12px; }
//           .hp-success-meta { gap: 8px; }
//           .hp-success-footer { padding: 13px 14px 16px; }
//           .hp-success-button { min-height: 56px; }
//         }

//       `}</style>

//       <div className="hp-success-modal" role="dialog" aria-modal="true" aria-labelledby="hp-success-title">
//         <div className="hp-success-header">
//           <div className="hp-success-brand">
//             <Sparkles size={16} />
//             ONPASSIVE GLOBAL
//           </div>

//           <button
//             type="button"
//             className="hp-success-close"
//             onClick={onClose}
//             aria-label="Close success modal"
//           >
//             <X size={17} />
//           </button>
//         </div>

//         {renderContent()}

//         <div className="hp-success-footer">
//           <button
//             type="button"
//             onClick={onClose}
//             className="hp-success-button"
//           >
//             <CheckCircle2 size={16} />
//             Done
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SuccessModal;



import React from "react";
import {
  CheckCircle2,
  Zap,
  Landmark,
  ArrowRightLeft,
  Gift,
  ShieldCheck,
  ArrowDownLeft,
  User,
  CalendarDays,
  X,
  Sparkles,
} from "lucide-react";

const SuccessModal = ({
  isOpen,
  onClose,
  type = "credit",
  userId = "",
  userName = "",
  amount = 0,
  reward = 0,
  spinQuantity = 0,
  customTitle = "",
  customMessage = "",
  source = "",
  zIndex = 2000,
}) => {
  if (!isOpen) return null;

  const currentDate = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const SuccessLayout = ({ title, icon: Icon, children }) => (
    <div className="hp-success-content">
       

      <div className="hp-success-label">TRANSACTION SUCCESSFUL</div>

      <h2 id="hp-success-title" className="hp-success-title">{title}</h2>

      <div className="hp-success-details">{children}</div>

      <div className="hp-success-meta">
        <span>
          <CalendarDays size={12} />
          {currentDate}
        </span>
        <span className="hp-secure-badge">
          <ShieldCheck size={13} />
           Transaction
        </span>
      </div>
    </div>
  );

  const UserInfoBlock = ({ idLabel }) => (
    <div className="hp-user-info">
      <div className="hp-info-row">
        <span>{idLabel}</span>
        <strong>{userId || "N/A"}</strong>
      </div>

      {userName && userName !== "N/A" && (
        <div className="hp-info-row hp-info-name">
          <span>
            <User size={11} />
            Name
          </span>
          <strong>{userName}</strong>
        </div>
      )}
    </div>
  );

  const AmountBlock = ({ label, value, suffix = "", prefix = "" }) => (
    <div className="hp-amount-block">
      <span className="hp-amount-label">{label}</span>
      <strong className="hp-amount-value">
        {prefix}{value}{suffix}
      </strong>
    </div>
  );

  const DetailCard = ({ children }) => (
    <div className="hp-detail-card">{children}</div>
  );

  const renderContent = () => {
    if (customTitle || customMessage) {
      return (
        <SuccessLayout title={customTitle || "Success"} icon={CheckCircle2}>
          <p className="hp-custom-message">{customMessage}</p>
        </SuccessLayout>
      );
    }

    switch (type) {
      case "withdrawal": {
        const isPlan = source && source.toLowerCase().startsWith("plan");

        return (
          <SuccessLayout
            title={isPlan ? "Withdrawal Success" : "Withdrawal Success"}
            icon={Landmark}
          >
            <DetailCard>
              <UserInfoBlock idLabel="User ID" />
              <AmountBlock
                label="Amount Processed"
                value={amount}
                prefix="$"
              />
            </DetailCard>
          </SuccessLayout>
        );
      }

      case "convert":
        return (
          <SuccessLayout title="Conversion Done" icon={ArrowRightLeft}>
            <DetailCard>
              <UserInfoBlock idLabel="User ID" />
              <AmountBlock
                label="Converted Value"
                value={amount}
                suffix=" CCT"
              />
            </DetailCard>
          </SuccessLayout>
        );

      case "stake":
        return (
          <SuccessLayout title="Staking Done" icon={ShieldCheck}>
            <DetailCard>
              <UserInfoBlock idLabel="User ID" />
              <AmountBlock
                label="Staked Amount"
                value={amount}
                suffix=" CCT"
              />
            </DetailCard>
          </SuccessLayout>
        );

      case "deposit":
        return (
          <SuccessLayout title="Deposit Successful" icon={ArrowDownLeft}>
            <DetailCard>
              <AmountBlock
                label="Fund Added"
                value={amount}
                prefix="+ $"
              />
            </DetailCard>
          </SuccessLayout>
        );

      case "credit_to_wallet":
        return (
          <SuccessLayout title="Credit To Wallet Successful" icon={ArrowDownLeft}>
            <DetailCard>
              <UserInfoBlock idLabel="User ID" />
              {source && (
                <div className="hp-source-row">
                  <span>Source</span>
                  <strong>{source}</strong>
                </div>
              )}
              <AmountBlock
                label="Amount Added"
                value={amount}
                prefix="+ $"
              />
            </DetailCard>
          </SuccessLayout>
        );

      case "credit":
        return (
          <SuccessLayout title="Wallet Credited" icon={ArrowDownLeft}>
            <DetailCard>
              {source && (
                <div className="hp-source-row">
                  <span>Source</span>
                  <strong>{source}</strong>
                </div>
              )}
              <AmountBlock
                label="Amount Added"
                value={amount}
                prefix="+ $"
              />
            </DetailCard>
          </SuccessLayout>
        );

      case "transfer":
        return (
          <SuccessLayout title="Wallet Transfer Done" icon={ArrowRightLeft}>
            <DetailCard>
              <UserInfoBlock idLabel="Sent To" />
              <AmountBlock
                label="Transfer Amount"
                value={amount}
                prefix="$"
              />
            </DetailCard>
          </SuccessLayout>
        );

      case "cct_transfer":
        return (
          <SuccessLayout title="CCT Transfer Done" icon={ArrowRightLeft}>
            <DetailCard>
              <UserInfoBlock idLabel="Sent To" />
              <AmountBlock
                label="Transfer Amount"
                value={amount}
                suffix=" CCT"
              />
            </DetailCard>
          </SuccessLayout>
        );

      case "usdt_transfer":
        return (
          <SuccessLayout title="USDT Transfer Done" icon={ArrowRightLeft}>
            <DetailCard>
              <UserInfoBlock idLabel="Sent To" />
              <AmountBlock
                label="Transfer Amount"
                value={amount}
                prefix="$"
              />
            </DetailCard>
          </SuccessLayout>
        );

      case "topup":
        return (
          <SuccessLayout title=" Activated" icon={Zap}>
            <DetailCard>
              <UserInfoBlock idLabel="User ID" />
              <AmountBlock
                label="Amount"
                value={amount}
                prefix="$"
              />
            </DetailCard>
          </SuccessLayout>
        );

      case "buy":
        return (
          <SuccessLayout title="Spins Purchased" icon={Gift}>
            <DetailCard>
              <AmountBlock
                label={`Cost: $${amount}`}
                value={spinQuantity}
                suffix=" Spins"
              />
            </DetailCard>
          </SuccessLayout>
        );

      case "spin":
        return (
          <SuccessLayout title="Spin Reward" icon={Gift}>
            <DetailCard>
              <AmountBlock
                label="You Won"
                value={reward}
                prefix="$"
              />
            </DetailCard>
          </SuccessLayout>
        );

      default:
        return null;
    }
  };

  return (
    <div className="hp-success-overlay" style={{ zIndex }}>
      <style>{`
        .hp-success-overlay {
          --espresso-bg: #F4F8FF;
          --espresso-card: #FFFFFF;
          --espresso-panel: #EAF1FC;
          --espresso-line: rgba(8,46,112,.16);
          --espresso-gold: #B88712;
          --espresso-gold-bright: #D6A51D;
          --espresso-text: #102A56;
          --espresso-muted: #607493;
          position: fixed;
          inset: 0;
          z-index: ${zIndex};
          display: flex;
          align-items: center;
          justify-content: center;
          padding: max(16px, env(safe-area-inset-top)) 16px max(16px, env(safe-area-inset-bottom));
          overflow-y: auto;
          background:
            radial-gradient(ellipse at 50% 12%, rgba(214,165,29,.13), transparent 48%),
            rgba(8,30,70,.62);
          -webkit-backdrop-filter: blur(12px);
          backdrop-filter: blur(12px);
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          animation: espressoOverlayIn .22s ease-out both;
        }
        .hp-success-overlay * { box-sizing: border-box; }
        .hp-success-modal {
          position: relative;
          width: min(100%, 410px);
          max-height: min(88dvh, 720px);
          overflow: auto;
          border: 1px solid var(--espresso-line);
          border-radius: 25px;
          color: var(--espresso-text);
          background: linear-gradient(155deg, #FFFFFF 0%, #F7FAFF 58%, #EAF1FC 100%);
          box-shadow: 0 28px 100px rgba(0,0,0,.58), 0 0 0 1px rgba(255,255,255,.025) inset;
          animation: espressoModalIn .34s cubic-bezier(.2,.8,.2,1) both;
          scrollbar-width: thin;
          scrollbar-color: rgba(8,46,112,.22) transparent;
        }
        .hp-success-modal:before {
          content: "";
          position: absolute;
          inset: 0 18% auto;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--espresso-gold-bright), transparent);
          opacity: .8;
          pointer-events: none;
        }
        .hp-success-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          padding: 17px 19px;
          border-bottom: 1px solid var(--espresso-line);
          background: rgba(255,255,255,.018);
        }
        .hp-success-brand {
          display: flex;
          align-items: center;
          gap: 9px;
          color: var(--espresso-gold-bright);
          font-size: 11px;
          font-weight: 850;
          letter-spacing: 1.7px;
        }
        .hp-success-brand svg { color: var(--espresso-gold); }
        .hp-success-close {
          display: grid;
          place-items: center;
          width: 35px;
          height: 35px;
          flex: 0 0 35px;
          border: 1px solid var(--espresso-line);
          border-radius: 12px;
          color: #29466F;
          background: rgba(8,46,112,.035);
          cursor: pointer;
          transition: background .2s, border-color .2s, transform .2s;
        }
        .hp-success-close:hover {
          background: rgba(214,165,29,.12);
          border-color: rgba(214,165,29,.55);
          transform: rotate(5deg);
        }
        .hp-success-content {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 27px 23px 9px;
          text-align: center;
        }
        .hp-success-icon {
          position: relative;
          display: grid;
          place-items: center;
          width: 76px;
          height: 76px;
          margin: 2px 0 17px;
          border: 1px solid rgba(214,165,29,.42);
          border-radius: 25px;
          color: var(--espresso-gold-bright);
          background: linear-gradient(145deg, rgba(214,165,29,.17), rgba(8,46,112,.045));
          box-shadow: 0 12px 35px rgba(0,0,0,.25), 0 0 30px rgba(214,165,29,.09), inset 0 1px rgba(255,255,255,.08);
          animation: espressoIconIn .5s .08s cubic-bezier(.2,.8,.2,1) both;
        }
        .hp-success-icon-check {
          position: absolute;
          right: -7px;
          bottom: -5px;
          display: grid;
          place-items: center;
          width: 27px;
          height: 27px;
          border: 3px solid #FFFFFF;
          border-radius: 50%;
          color: #FFFFFF;
          background: var(--espresso-gold-bright);
          box-shadow: 0 4px 12px rgba(0,0,0,.3);
        }
        .hp-success-label {
          color: var(--espresso-gold);
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 2.2px;
        }
        .hp-success-title {
          max-width: 100%;
          margin: 8px 0 17px;
          color: #102A56;
          font-size: clamp(20px, 5vw, 24px);
          line-height: 1.25;
          font-weight: 800;
          letter-spacing: -.55px;
          overflow-wrap: anywhere;
        }
        .hp-success-details { width: 100%; }
        .hp-detail-card {
          width: 100%;
          padding: 15px;
          border: 1px solid var(--espresso-line);
          border-radius: 17px;
          background: linear-gradient(145deg, #F4F8FF, #FFFFFF);
          box-shadow: inset 0 1px rgba(8,46,112,.035);
        }
        .hp-user-info {
          width: 100%;
          padding: 12px 13px;
          margin-bottom: 12px;
          border: 1px solid rgba(8,46,112,.13);
          border-radius: 12px;
          background: rgba(8,46,112,.035);
        }
        .hp-info-row, .hp-source-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          text-align: left;
        }
        .hp-info-row span, .hp-source-row span {
          color: var(--espresso-muted);
          font-size: 10px;
          font-weight: 750;
          letter-spacing: .8px;
          text-transform: uppercase;
        }
        .hp-info-row strong {
          max-width: 65%;
          color: #173B70;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 12px;
          font-weight: 800;
          overflow-wrap: anywhere;
          text-align: right;
        }
        .hp-info-name {
          padding-top: 10px;
          margin-top: 10px;
          border-top: 1px solid rgba(214,165,29,.12);
        }
        .hp-info-name span { display: flex; align-items: center; gap: 5px; }
        .hp-info-name strong {
          color: var(--espresso-gold-bright);
          font-family: inherit;
          font-size: 11px;
          text-transform: none;
        }
        .hp-source-row {
          padding: 11px 12px;
          margin-bottom: 11px;
          border: 1px solid rgba(8,46,112,.13);
          border-radius: 11px;
          background: rgba(8,46,112,.035);
        }
        .hp-source-row strong {
          max-width: 68%;
          color: var(--espresso-gold-bright);
          font-size: 11px;
          font-weight: 800;
          text-align: right;
          overflow-wrap: anywhere;
        }
        .hp-amount-block {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 7px;
          padding: 13px 6px 8px;
        }
        .hp-amount-label {
          color: var(--espresso-muted);
          font-size: 9px;
          font-weight: 850;
          letter-spacing: 1.45px;
          text-transform: uppercase;
        }
        .hp-amount-value {
          max-width: 100%;
          color: var(--espresso-gold-bright);
          font-size: clamp(29px, 8vw, 40px);
          line-height: 1.15;
          font-weight: 850;
          letter-spacing: -1.2px;
          overflow-wrap: anywhere;
          text-shadow: 0 4px 24px rgba(214,165,29,.12);
        }
        .hp-custom-message {
          margin: 0;
          padding: 12px 5px;
          color: #526987;
          font-size: 13px;
          font-weight: 500;
          line-height: 1.75;
          overflow-wrap: anywhere;
          white-space: pre-wrap;
        }
        .hp-success-meta {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          gap: 9px;
          margin-top: 18px;
        }
        .hp-success-meta > span {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #607493;
          font-size: 10px;
          font-weight: 700;
        }
        .hp-success-meta svg { color: var(--espresso-gold); }
        .hp-success-meta .hp-secure-badge {
          padding: 7px 11px;
          border: 1px solid rgba(8,46,112,.16);
          border-radius: 30px;
          color: var(--espresso-gold-bright);
          background: rgba(214,165,29,.09);
          letter-spacing: .55px;
          text-transform: uppercase;
        }
        .hp-success-footer { padding: 16px 23px 22px; }
        .hp-success-button {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 9px;
          width: 100%;
          min-height: 49px;
          padding: 12px 16px;
          border: 1px solid rgba(255,229,138,.8);
          border-radius: 13px;
          color: #082E70;
          background: linear-gradient(110deg, #D6A51D, #FFE58A 52%, #D6A51D);
          box-shadow: 0 8px 22px rgba(0,0,0,.25), inset 0 1px rgba(255,255,255,.35);
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 1.35px;
          text-transform: uppercase;
          cursor: pointer;
          transition: transform .2s, filter .2s, box-shadow .2s;
        }
        .hp-success-button:hover {
          filter: brightness(1.08);
          transform: translateY(-2px);
          box-shadow: 0 12px 25px rgba(0,0,0,.32);
        }
        .hp-success-button:active { transform: scale(.985); }
        .hp-success-close:focus-visible, .hp-success-button:focus-visible {
          outline: 2px solid var(--espresso-gold-bright);
          outline-offset: 3px;
        }
        @keyframes espressoOverlayIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes espressoModalIn {
          from { opacity: 0; transform: translateY(18px) scale(.965); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes espressoIconIn {
          from { opacity: 0; transform: scale(.72) rotate(-8deg); }
          to { opacity: 1; transform: scale(1) rotate(0); }
        }
        @media (max-width: 420px) {
          .hp-success-overlay { padding-left: 12px; padding-right: 12px; }
          .hp-success-modal { border-radius: 21px; }
          .hp-success-header { padding: 14px 15px; }
          .hp-success-content { padding: 23px 15px 7px; }
          .hp-detail-card { padding: 12px; }
          .hp-success-footer { padding: 13px 15px 17px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hp-success-overlay, .hp-success-modal, .hp-success-icon { animation: none; }
          .hp-success-close, .hp-success-button { transition: none; }
        }


        /* ONPASSIVE GLOBAL — premium blue & gold success design */
        .hp-success-overlay {
          background: radial-gradient(ellipse at 50% 8%, rgba(40,105,205,.22), transparent 48%), rgba(3,17,43,.78);
          -webkit-backdrop-filter: blur(15px);
          backdrop-filter: blur(15px);
          padding: max(12px, env(safe-area-inset-top)) 12px max(12px, env(safe-area-inset-bottom));
        }
        .hp-success-modal {
          width: min(100%, 480px);
          max-height: min(94dvh, 860px);
          border: 2px solid #D6A51D;
          border-radius: 27px;
          overflow: auto;
          background: linear-gradient(155deg, #FFFFFF 0%, #F8FBFF 60%, #EAF2FF 100%);
          box-shadow: 0 30px 90px rgba(0,0,0,.48), 0 0 28px rgba(244,196,58,.16), inset 0 1px rgba(255,255,255,.9);
        }
        .hp-success-modal:before { display: none; }
        .hp-success-header {
          min-height: 78px;
          padding: 16px 20px;
          border-bottom: 3px solid #E5B82E;
          background: linear-gradient(115deg, #06245F 0%, #0B3F91 58%, #082B70 100%);
        }
        .hp-success-brand {
          gap: 10px;
          color: #FFFFFF;
          font-size: clamp(11px, 3vw, 14px);
          font-weight: 900;
          letter-spacing: 1.8px;
          white-space: nowrap;
        }
        .hp-success-brand svg { color: #FFE078; width: 21px; height: 21px; }
        .hp-success-close {
          width: 42px; height: 42px; flex-basis: 42px;
          border: 1px solid rgba(255,255,255,.55);
          border-radius: 14px;
          color: #FFFFFF;
          background: rgba(255,255,255,.12);
        }
        .hp-success-close:hover { color: #082E70; background: #FFE58A; border-color: #FFE58A; }
        .hp-success-content { padding: 25px 22px 10px; }
        .hp-success-icon {
          width: 112px; height: 112px;
          margin: 0 0 21px;
          border: 5px solid #E3B62C;
          border-radius: 50%;
          color: #FFFFFF;
          background: radial-gradient(circle at 32% 22%, #1686F5 0%, #0750B6 45%, #06245F 100%);
          box-shadow: 0 0 0 8px rgba(214,165,29,.10), 0 13px 28px rgba(5,45,110,.22), inset 0 2px 8px rgba(255,255,255,.35);
        }
        .hp-success-icon > svg { width: 43px; height: 43px; }
        .hp-success-icon-check {
          right: -5px; bottom: -2px;
          width: 34px; height: 34px;
          border: 3px solid #FFFFFF;
          color: #082E70;
          background: linear-gradient(145deg, #FFE58A, #D6A51D);
        }
        .hp-success-icon-check svg { width: 18px; height: 18px; }
        .hp-success-label {
          color: #A87908;
          font-size: 11px;
          letter-spacing: 2.1px;
        }
        .hp-success-title {
          margin: 10px 0 21px;
          color: #082E70;
          font-size: clamp(23px, 6vw, 31px);
          font-weight: 900;
          letter-spacing: -.7px;
        }
        .hp-detail-card {
          padding: 17px;
          border: 2px solid #E1B52C;
          border-radius: 22px;
          background: linear-gradient(145deg, #FFFFFF, #F5F9FF);
          box-shadow: 0 12px 25px rgba(8,46,112,.08), inset 0 1px #FFFFFF;
        }
        .hp-user-info {
          padding: 12px 14px;
          margin-bottom: 12px;
          border: 1px solid #D7E1F1;
          border-radius: 15px;
          background: #FFFFFF;
        }
        .hp-info-row { min-height: 34px; }
        .hp-info-row span, .hp-source-row span {
          color: #62738D; font-size: 11px; letter-spacing: 1px;
        }
        .hp-info-row strong { color: #0B438F; font-size: 13px; }
        .hp-info-name { border-top: 1px solid #E1E8F3; }
        .hp-info-name strong { color: #0B438F; font-size: 13px; }
        .hp-source-row {
          min-height: 58px;
          padding: 12px 14px;
          margin-bottom: 12px;
          border: 1px solid #D5E2F6;
          border-radius: 14px;
          background: linear-gradient(100deg, #F1F6FF, #E4EEFF);
        }
        .hp-source-row strong {
          max-width: 70%; color: #0A438E; font-size: 13px;
        }
        .hp-amount-block {
          min-height: 105px;
          justify-content: center;
          gap: 8px;
          padding: 17px 12px;
          border-radius: 16px;
          background: linear-gradient(110deg, #EDF4FF, #DCEAFF 52%, #EFF5FF);
        }
        .hp-amount-label { color: #647895; font-size: 10px; letter-spacing: 1.65px; }
        .hp-amount-value {
          color: #08458F;
          font-size: clamp(34px, 9vw, 46px);
          text-shadow: none;
        }
        .hp-custom-message {
          color: #425D82;
          font-size: 14px;
          line-height: 1.7;
        }
        .hp-success-meta {
          gap: 10px;
          margin-top: 19px;
          padding: 10px 12px;
          border: 1px solid #D7E4F8;
          border-radius: 18px;
          background: linear-gradient(110deg, #F0F6FF, #E5EFFF);
        }
        .hp-success-meta > span { color: #24466F; font-size: 11px; }
        .hp-success-meta svg { color: #0B4A98; }
        .hp-success-meta .hp-secure-badge {
          padding: 8px 12px;
          border: 1.5px solid #D6A51D;
          color: #082E70;
          background: linear-gradient(110deg, #FFF8DD, #FFFFFF);
          font-size: 10px;
        }
        .hp-success-meta .hp-secure-badge svg { color: #0B4A98; }
        .hp-success-footer {
          padding: 17px 22px 22px;
          border-top: 1px solid #E3EAF5;
          background: rgba(255,255,255,.72);
        }
        .hp-success-button {
          min-height: 61px;
          border: 2px solid #B8860B;
          border-radius: 19px;
          color: #082E70;
          background: linear-gradient(105deg, #D6A51D 0%, #FFE783 48%, #D6A51D 100%);
          box-shadow: 0 9px 20px rgba(154,111,9,.22), inset 0 2px 1px rgba(255,255,255,.65), inset 0 -2px 2px rgba(125,83,0,.18);
          font-size: 14px;
          letter-spacing: 2px;
        }
        .hp-success-button svg { width: 20px; height: 20px; }
        .hp-success-button:hover { filter: brightness(1.04); box-shadow: 0 12px 24px rgba(154,111,9,.27); }
        @media (max-width: 420px) {
          .hp-success-modal { border-radius: 22px; max-height: 95dvh; }
          .hp-success-header { min-height: 68px; padding: 13px 15px; }
          .hp-success-content { padding: 20px 14px 8px; }
          .hp-success-icon { width: 96px; height: 96px; margin-bottom: 18px; }
          .hp-detail-card { padding: 12px; }
          .hp-success-meta { gap: 8px; }
          .hp-success-footer { padding: 13px 14px 16px; }
          .hp-success-button { min-height: 56px; }
        }

        /* Compact reference-matched rows: amount and date align with User ID / Name */
        .hp-amount-block {
          min-height: 0;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 12px 14px;
          margin-top: 10px;
          border: 1px solid #D7E1F1;
          border-radius: 15px;
          background: #FFFFFF;
          text-align: left;
        }
        .hp-amount-label {
          color: #62738D;
          font-size: 11px;
          font-weight: 750;
          letter-spacing: .8px;
          text-transform: uppercase;
          text-align: left;
        }
        .hp-amount-value {
          max-width: 65%;
          color: #0B438F;
          font-size: 16px;
          line-height: 1.25;
          font-weight: 850;
          letter-spacing: -.25px;
          text-align: right;
          overflow-wrap: anywhere;
        }
        .hp-success-meta {
          width: 100%;
          justify-content: space-between;
          margin-top: 12px;
          padding: 11px 14px;
          border: 1px solid #D7E1F1;
          border-radius: 15px;
          background: #FFFFFF;
        }
        .hp-success-meta > span:first-child {
          color: #24466F;
          font-size: 11px;
          font-weight: 750;
        }
        .hp-success-meta .hp-secure-badge {
          padding: 6px 10px;
          font-size: 9px;
        }
        @media (max-width: 420px) {
          .hp-amount-block { padding: 11px 12px; }
          .hp-amount-value { font-size: 15px; }
          .hp-success-meta { padding: 10px 12px; }
        }

      `}</style>

      <div className="hp-success-modal" role="dialog" aria-modal="true" aria-labelledby="hp-success-title">
        <div className="hp-success-header">
          <div className="hp-success-brand">
            <Sparkles size={16} />
            ONPASSIVE GLOBAL
          </div>

          <button
            type="button"
            className="hp-success-close"
            onClick={onClose}
            aria-label="Close success modal"
          >
            <X size={17} />
          </button>
        </div>

        {renderContent()}

        <div className="hp-success-footer">
          <button
            type="button"
            onClick={onClose}
            className="hp-success-button"
          >
            <CheckCircle2 size={16} />
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;