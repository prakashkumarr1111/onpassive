// import React from "react";
// import {
//   PiggyBank,
//   PackagePlus,
//   ArrowLeftRight,
//   HandCoins,
//   WalletCards,
//   ArrowUpRight,
// } from "lucide-react";

// const QuickActions = ({
//   onDepositClick,
//   onTopUpClick,
//   onWalletTransferClick,
//   onWithdrawClick,
//   onCreditToWalletClick,
//   disabled = false,
// }) => {
//   const actions = [
//     {
//       label: "Deposit",
//       hint: "Add funds",
//       icon: PiggyBank,
//       onClick: onDepositClick,
//     },
//     {
//       label: "Top-Up",
//       hint: "Activate",
//       icon: PackagePlus,
//       onClick: onTopUpClick,
//     },
//     {
//       label: "Transfer",
//       hint: "Move funds",
//       icon: ArrowLeftRight,
//       onClick: onWalletTransferClick,
//     },
//     {
//       label: "Withdraw",
//       hint: "Cash out",
//       icon: HandCoins,
//       onClick: onWithdrawClick,
//     },
//     {
//       label: "To Wallet",
//       hint: "Credit funds",
//       icon: WalletCards,
//       onClick: onCreditToWalletClick,
//     },
//   ];

//   return (
//     <>
//       <style>{`
//         .espresso-quick-actions,
//         .espresso-quick-actions * {
//           box-sizing: border-box;
//         }

//         .espresso-quick-actions {
//           width: 100%;
//           min-width: 0;
//           font-family: inherit;
//         }

//         .espresso-quick-grid {
//           display: grid;
//           grid-template-columns: repeat(5, minmax(0, 1fr));
//           gap: 10px;
//           width: 100%;
//         }

//         .espresso-quick-action {
//           position: relative;
//           display: flex;
//           min-width: 0;
//           min-height: 112px;
//           flex-direction: column;
//           align-items: center;
//           justify-content: center;
//           gap: 10px;
//           overflow: hidden;
//           padding: 13px 6px 11px;
//           border: 1px solid rgba(194,169,143,.21);
//           border-radius: 17px;
//           color: #e9dfd4;
//           background:
//             radial-gradient(circle at 50% 0%, rgba(194,169,143,.10), transparent 65%),
//             linear-gradient(145deg, #2a231e 0%, #211b17 100%);
//           box-shadow: 0 8px 22px rgba(0,0,0,.15), inset 0 1px 0 rgba(255,255,255,.035);
//           cursor: pointer;
//           -webkit-tap-highlight-color: transparent;
//           transition: transform .2s ease, border-color .2s ease, background .2s ease,
//             box-shadow .2s ease, opacity .2s ease;
//         }

//         .espresso-quick-action::before {
//           content: "";
//           position: absolute;
//           top: 0;
//           left: 18%;
//           right: 18%;
//           height: 1px;
//           background: linear-gradient(90deg, transparent, rgba(222,198,169,.52), transparent);
//           opacity: .8;
//           pointer-events: none;
//         }

//         .espresso-quick-action:not(:disabled):hover {
//           transform: translateY(-3px);
//           border-color: rgba(222,198,169,.55);
//           background:
//             radial-gradient(circle at 50% 0%, rgba(194,169,143,.17), transparent 68%),
//             linear-gradient(145deg, #332920 0%, #251e18 100%);
//           box-shadow: 0 12px 26px rgba(0,0,0,.24), 0 0 0 1px rgba(194,169,143,.06);
//         }

//         .espresso-quick-action:not(:disabled):active {
//           transform: scale(.96);
//         }

//         .espresso-quick-action:disabled {
//           opacity: .42;
//           cursor: not-allowed;
//           filter: grayscale(.25);
//         }

//         .espresso-quick-action:focus-visible {
//           outline: 2px solid #dec6a9;
//           outline-offset: 3px;
//         }

//         .espresso-quick-icon {
//           position: relative;
//           display: grid;
//           width: 49px;
//           height: 49px;
//           flex: 0 0 auto;
//           place-items: center;
//           border: 1px solid rgba(194,169,143,.30);
//           border-radius: 15px;
//           color: #dec6a9;
//           background: linear-gradient(145deg, rgba(194,169,143,.19), rgba(194,169,143,.055));
//           box-shadow: inset 0 1px 0 rgba(255,255,255,.06), 0 5px 13px rgba(0,0,0,.13);
//           transition: transform .2s ease, color .2s ease, border-color .2s ease, background .2s ease;
//         }

//         .espresso-quick-icon::after {
//           content: "";
//           position: absolute;
//           right: 50%;
//           bottom: -5px;
//           width: 18px;
//           height: 2px;
//           border-radius: 10px;
//           background: #c2a98f;
//           transform: translateX(50%);
//           opacity: .8;
//         }

//         .espresso-quick-action:not(:disabled):hover .espresso-quick-icon {
//           transform: translateY(-2px);
//           color: #f0dfca;
//           border-color: rgba(222,198,169,.65);
//           background: linear-gradient(145deg, rgba(194,169,143,.27), rgba(194,169,143,.09));
//         }

//         .espresso-quick-label {
//           display: block;
//           width: 100%;
//           min-height: 13px;
//           color: #e8ded3;
//           font-size: 10px;
//           font-weight: 850;
//           letter-spacing: .65px;
//           line-height: 1.25;
//           text-align: center;
//           text-transform: uppercase;
//           overflow-wrap: anywhere;
//           transition: color .2s ease;
//         }

//         .espresso-quick-hint {
//           display: block;
//           width: 100%;
//           margin-top: -6px;
//           color: #887b6f;
//           font-size: 9px;
//           font-weight: 550;
//           line-height: 1.2;
//           text-align: center;
//           overflow-wrap: anywhere;
//         }

//         .espresso-quick-action:not(:disabled):hover .espresso-quick-label {
//           color: #dec6a9;
//         }

//         @media (min-width: 600px) {
//           .espresso-quick-grid { gap: 12px; }
//           .espresso-quick-action {
//             min-height: 124px;
//             gap: 11px;
//             padding: 15px 8px 13px;
//             border-radius: 18px;
//           }
//           .espresso-quick-icon {
//             width: 54px;
//             height: 54px;
//             border-radius: 16px;
//           }
//           .espresso-quick-label { font-size: 11px; letter-spacing: .8px; }
//           .espresso-quick-hint { font-size: 10px; }
//         }

//         @media (max-width: 420px) {
//           .espresso-quick-grid { gap: 6px; }
//           .espresso-quick-action {
//             min-height: 96px;
//             gap: 8px;
//             padding: 9px 2px 8px;
//             border-radius: 13px;
//           }
//           .espresso-quick-icon {
//             width: 40px;
//             height: 40px;
//             border-radius: 12px;
//           }
//           .espresso-quick-icon svg { width: 19px; height: 19px; }
//           .espresso-quick-label {
//             font-size: 8px;
//             letter-spacing: .15px;
//             line-height: 1.3;
//           }
//           .espresso-quick-hint {
//             margin-top: -5px;
//             font-size: 7px;
//           }
//         }

//         @media (max-width: 350px) {
//           .espresso-quick-grid { gap: 4px; }
//           .espresso-quick-action {
//             min-height: 88px;
//             padding: 8px 1px 7px;
//             border-radius: 11px;
//           }
//           .espresso-quick-icon {
//             width: 36px;
//             height: 36px;
//             border-radius: 10px;
//           }
//           .espresso-quick-icon svg { width: 17px; height: 17px; }
//           .espresso-quick-label { font-size: 7px; letter-spacing: 0; }
//           .espresso-quick-hint { font-size: 6.5px; }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .espresso-quick-action,
//           .espresso-quick-icon,
//           .espresso-quick-label { transition: none; }
//         }
//       `}</style>

//       <div className="espresso-quick-actions" aria-label="Quick wallet actions">
//         <div className="espresso-quick-grid">
//           {actions.map((action) => {
//             const Icon = action.icon;
//             const isDisabled = disabled || typeof action.onClick !== "function";

//             return (
//               <button
//                 key={action.label}
//                 type="button"
//                 onClick={action.onClick}
//                 disabled={isDisabled}
//                 className="espresso-quick-action"
//                 aria-label={`${action.label}: ${action.hint}`}
//                 title={action.label}
//               >
//                 <span className="espresso-quick-icon" aria-hidden="true">
//                   <Icon size={23} strokeWidth={1.9} />
//                 </span>

//                 <span className="espresso-quick-label">{action.label}</span>
//                 <span className="espresso-quick-hint">{action.hint}</span>
//               </button>
//             );
//           })}
//         </div>
//       </div>
//     </>
//   );
// };

// export default QuickActions;


import React from "react";
import { PiggyBank, PackagePlus, ArrowLeftRight, HandCoins, WalletCards } from "lucide-react";

const QuickActions = ({ onDepositClick, onTopUpClick, onWalletTransferClick, onWithdrawClick, onCreditToWalletClick, disabled = false }) => {
  const actions = [
    { label: "Deposit", hint: "Add funds", icon: PiggyBank, onClick: onDepositClick },
    { label: "Top-Up", hint: "Activate", icon: PackagePlus, onClick: onTopUpClick },
    { label: "Transfer", hint: "Move funds", icon: ArrowLeftRight, onClick: onWalletTransferClick },
    { label: "Withdraw", hint: "Cash out", icon: HandCoins, onClick: onWithdrawClick },
    { label: "To Wallet", hint: "Credit funds", icon: WalletCards, onClick: onCreditToWalletClick },
  ];

  return (
    <>
      <style>{`
        .og-quick-actions,.og-quick-actions *{box-sizing:border-box}
        .og-quick-actions{width:100%;min-width:0;font-family:inherit}
        .og-quick-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;width:100%}
        .og-quick-action{position:relative;display:flex;min-width:0;min-height:112px;flex-direction:column;align-items:center;justify-content:center;gap:10px;overflow:hidden;padding:13px 6px 11px;border:1px solid #D6A51D66;border-radius:17px;color:#082E70;background:linear-gradient(155deg,#FFFFFF 0%,#F5F9FF 62%,#EAF2FF 100%);box-shadow:0 7px 20px rgba(8,46,112,.09),inset 0 1px 0 #FFFFFF;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .2s ease,border-color .2s ease,background .2s ease,box-shadow .2s ease,opacity .2s ease}
        .og-quick-action:before{content:"";position:absolute;top:0;left:16%;right:16%;height:2px;background:linear-gradient(90deg,transparent,#D6A51D,transparent);opacity:.9;pointer-events:none}
        .og-quick-action:not(:disabled):hover{transform:translateY(-3px);border-color:#D6A51D;background:linear-gradient(145deg,#FFFFFF 0%,#EEF5FF 100%);box-shadow:0 13px 26px rgba(8,46,112,.15),0 0 0 2px rgba(214,165,29,.10)}
        .og-quick-action:not(:disabled):active{transform:scale(.97)}
        .og-quick-action:disabled{opacity:.45;cursor:not-allowed;filter:grayscale(.2)}
        .og-quick-action:focus-visible{outline:2px solid #D6A51D;outline-offset:3px}
        .og-quick-icon{position:relative;display:grid;width:49px;height:49px;flex:0 0 auto;place-items:center;border:1px solid #D6A51D80;border-radius:15px;color:#FFFFFF;background:linear-gradient(145deg,#1454A6 0%,#082E70 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.24),0 6px 14px rgba(8,46,112,.20);transition:transform .2s ease,color .2s ease,border-color .2s ease,background .2s ease}
        .og-quick-icon:after{content:"";position:absolute;right:50%;bottom:-5px;width:18px;height:2px;border-radius:10px;background:#D6A51D;transform:translateX(50%)}
        .og-quick-action:not(:disabled):hover .og-quick-icon{transform:translateY(-2px);color:#FFE58A;border-color:#F4D46A;background:linear-gradient(145deg,#1B62B8 0%,#0A367C 100%)}
        .og-quick-label{display:block;width:100%;min-height:13px;color:#082E70;font-size:10px;font-weight:900;letter-spacing:.65px;line-height:1.25;text-align:center;text-transform:uppercase;overflow-wrap:anywhere;transition:color .2s ease}
        .og-quick-hint{display:block;width:100%;margin-top:-6px;color:#607493;font-size:9px;font-weight:600;line-height:1.2;text-align:center;overflow-wrap:anywhere}
        .og-quick-action:not(:disabled):hover .og-quick-label{color:#B18412}
        @media(min-width:600px){.og-quick-grid{gap:12px}.og-quick-action{min-height:124px;gap:11px;padding:15px 8px 13px;border-radius:18px}.og-quick-icon{width:54px;height:54px;border-radius:16px}.og-quick-label{font-size:11px;letter-spacing:.8px}.og-quick-hint{font-size:10px}}
        @media(max-width:420px){.og-quick-grid{gap:6px}.og-quick-action{min-height:96px;gap:8px;padding:9px 2px 8px;border-radius:13px}.og-quick-icon{width:40px;height:40px;border-radius:12px}.og-quick-icon svg{width:19px;height:19px}.og-quick-label{font-size:8px;letter-spacing:.15px;line-height:1.3}.og-quick-hint{margin-top:-5px;font-size:7px}}
        @media(max-width:350px){.og-quick-grid{gap:4px}.og-quick-action{min-height:88px;padding:8px 1px 7px;border-radius:11px}.og-quick-icon{width:36px;height:36px;border-radius:10px}.og-quick-icon svg{width:17px;height:17px}.og-quick-label{font-size:7px;letter-spacing:0}.og-quick-hint{font-size:6.5px}}
        @media(prefers-reduced-motion:reduce){.og-quick-action,.og-quick-icon,.og-quick-label{transition:none}}
      `}</style>
      <div className="og-quick-actions" aria-label="Quick wallet actions">
        <div className="og-quick-grid">
          {actions.map((action) => {
            const Icon = action.icon;
            const isDisabled = disabled || typeof action.onClick !== "function";
            return (
              <button key={action.label} type="button" onClick={action.onClick} disabled={isDisabled} className="og-quick-action" aria-label={`${action.label}: ${action.hint}`} title={action.label}>
                <span className="og-quick-icon" aria-hidden="true"><Icon size={23} strokeWidth={1.9} /></span>
                <span className="og-quick-label">{action.label}</span>
                <span className="og-quick-hint">{action.hint}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default QuickActions;
