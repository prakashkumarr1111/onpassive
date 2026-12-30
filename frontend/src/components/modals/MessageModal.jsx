 


// // import React from "react";
// // import {
// //   X,
// //   Info,
// //   CheckCircle2,
// //   AlertCircle,
// //   TriangleAlert,
// //   Sparkles,
// // } from "lucide-react";

// // const MessageModal = ({
// //   isOpen,
// //   onClose,
// //   title = "Message",
// //   message = "",
// //   type = "info",
// //   zIndex = 2000,
// // }) => {
// //   if (!isOpen) return null;

// //   const themes = {
// //     success: {
// //       icon: CheckCircle2,
// //       color: "#08783f",
// //       light: "#eaf7ed",
// //       border: "#cce9d3",
// //       heading: "SUCCESS",
// //     },
// //     error: {
// //       icon: AlertCircle,
// //       color: "#dc3d3d",
// //       light: "#fff0f0",
// //       border: "#f5d0d0",
// //       heading: "ERROR",
// //     },
// //     warning: {
// //       icon: TriangleAlert,
// //       color: "#bd841c",
// //       light: "#fff8e8",
// //       border: "#f1dfb5",
// //       heading: "WARNING",
// //     },
// //     info: {
// //       icon: Info,
// //       color: "#08783f",
// //       light: "#edf7ef",
// //       border: "#d3e9d7",
// //       heading: "INFORMATION",
// //     },
// //   };

// //   const current = themes[type] || themes.info;
// //   const Icon = current.icon;

// //   return (
// //     <div
// //       className="hp-message-overlay"
// //       style={{ zIndex }}
// //       onClick={onClose}
// //     >
// //       <style>{`
// //         .hp-message-overlay {
// //           position: fixed;
// //           inset: 0;
// //           display: flex;
// //           justify-content: center;
// //           align-items: center;
// //           padding: 14px;
// //           background: rgba(5, 25, 15, .65);
// //           backdrop-filter: blur(5px);
// //           animation: hpMessageFade .2s ease-out;
// //           font-family: Inter, Arial, sans-serif;
// //         }

// //         .hp-message-overlay * {
// //           box-sizing: border-box;
// //         }

// //         .hp-message-box {
// //           position: relative;
// //           width: 100%;
// //           max-width: 355px;
// //           overflow: hidden;
// //           border: 1px solid #dce9dc;
// //           border-radius: 19px;
// //           background: #fff;
// //           box-shadow: 0 20px 55px rgba(0,0,0,.22);
// //           animation: hpMessagePop .25s ease-out;
// //         }

// //         .hp-message-header {
// //           display: flex;
// //           align-items: center;
// //           justify-content: space-between;
// //           padding: 12px 15px;
// //           border-bottom: 2px solid #e3bd50;
// //           background: linear-gradient(110deg, #07552e, #087b43);
// //         }

// //         .hp-message-brand {
// //           display: flex;
// //           align-items: center;
// //           gap: 8px;
// //           color: white;
// //           font-size: 12px;
// //           font-weight: 950;
// //           letter-spacing: .6px;
// //         }

// //         .hp-message-brand svg {
// //           color: #f7d777;
// //         }

// //         .hp-message-close {
// //           display: grid;
// //           place-items: center;
// //           width: 29px;
// //           height: 29px;
// //           border: 1px solid #ffffff35;
// //           border-radius: 9px;
// //           background: #ffffff12;
// //           color: white;
// //           cursor: pointer;
// //           transition: .2s;
// //         }

// //         .hp-message-close:hover {
// //           background: #ffffff25;
// //           transform: rotate(90deg);
// //         }

// //         .hp-message-content {
// //           padding: 23px 21px 8px;
// //           text-align: center;
// //         }

// //         .hp-message-icon {
// //           display: grid;
// //           place-items: center;
// //           width: 67px;
// //           height: 67px;
// //           margin: 0 auto 13px;
// //           border: 1px solid;
// //           border-radius: 20px;
// //           box-shadow: 0 4px 12px rgba(0,0,0,.04);
// //         }

// //         .hp-message-status {
// //           margin-bottom: 6px;
// //           font-size: 9px;
// //           font-weight: 950;
// //           letter-spacing: 1.8px;
// //         }

// //         .hp-message-title {
// //           margin: 0;
// //           font-size: 19px;
// //           line-height: 1.35;
// //           font-weight: 950;
// //           overflow-wrap: anywhere;
// //         }

// //         .hp-message-text {
// //           max-height: 155px;
// //           overflow-y: auto;
// //           margin-top: 10px;
// //           padding: 0 5px;
// //           color: #637368;
// //           font-size: 12px;
// //           line-height: 1.7;
// //           font-weight: 650;
// //           overflow-wrap: anywhere;
// //           white-space: pre-wrap;
// //           scrollbar-width: thin;
// //           scrollbar-color: #c5d8c6 transparent;
// //         }

// //         .hp-message-text::-webkit-scrollbar {
// //           width: 4px;
// //         }

// //         .hp-message-text::-webkit-scrollbar-thumb {
// //           background: #c5d8c6;
// //           border-radius: 10px;
// //         }

// //         .hp-message-footer {
// //           padding: 19px 21px 20px;
// //         }

// //         .hp-message-button {
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //           width: 100%;
// //           min-height: 43px;
// //           padding: 11px 15px;
// //           border: 1px solid #d4b34f;
// //           border-radius: 11px;
// //           background: linear-gradient(100deg, #087b43, #07552e);
// //           color: white;
// //           font-size: 11px;
// //           font-weight: 950;
// //           letter-spacing: 1px;
// //           text-transform: uppercase;
// //           cursor: pointer;
// //           box-shadow: 0 4px 12px #08783f25;
// //           transition: .2s;
// //         }

// //         .hp-message-button:hover {
// //           transform: translateY(-1px);
// //           box-shadow: 0 6px 15px #08783f35;
// //         }

// //         .hp-message-button:active {
// //           transform: scale(.98);
// //         }

// //         .hp-message-footer-note {
// //           margin-top: 10px;
// //           text-align: center;
// //           color: #98a69b;
// //           font-size: 9px;
// //           font-weight: 750;
// //         }

// //         @keyframes hpMessageFade {
// //           from { opacity: 0; }
// //           to { opacity: 1; }
// //         }

// //         @keyframes hpMessagePop {
// //           from {
// //             opacity: 0;
// //             transform: translateY(12px) scale(.96);
// //           }
// //           to {
// //             opacity: 1;
// //             transform: translateY(0) scale(1);
// //           }
// //         }

// //         @media (max-width: 380px) {
// //           .hp-message-box {
// //             max-width: 100%;
// //             border-radius: 16px;
// //           }

// //           .hp-message-content {
// //             padding: 19px 15px 6px;
// //           }

// //           .hp-message-title {
// //             font-size: 17px;
// //           }

// //           .hp-message-footer {
// //             padding: 15px;
// //           }
// //         }

// //         @media (prefers-reduced-motion: reduce) {
// //           .hp-message-overlay,
// //           .hp-message-box {
// //             animation: none;
// //           }
// //         }
// //       `}</style>

// //       <div
// //         className="hp-message-box"
// //         onClick={(e) => e.stopPropagation()}
// //       >
// //         {/* Header */}
// //         <div className="hp-message-header">
// //           <div className="hp-message-brand">
// //             <Sparkles size={16} />
// //             HELPING POOLS
// //           </div>

// //           <button
// //             type="button"
// //             onClick={onClose}
// //             className="hp-message-close"
// //             aria-label="Close message"
// //           >
// //             <X size={17} />
// //           </button>
// //         </div>

// //         {/* Message Content */}
// //         <div className="hp-message-content">
// //           <div
// //             className="hp-message-icon"
// //             style={{
// //               color: current.color,
// //               background: current.light,
// //               borderColor: current.border,
// //             }}
// //           >
// //             <Icon size={33} strokeWidth={2.3} />
// //           </div>

// //           <div
// //             className="hp-message-status"
// //             style={{ color: current.color }}
// //           >
// //             {current.heading}
// //           </div>

// //           <h2
// //             className="hp-message-title"
// //             style={{ color: current.color }}
// //           >
// //             {title}
// //           </h2>

// //           <div className="hp-message-text">
// //             {message}
// //           </div>
// //         </div>

// //         {/* Footer */}
// //         <div className="hp-message-footer">
// //           <button
// //             type="button"
// //             onClick={onClose}
// //             className="hp-message-button"
// //           >
// //             <CheckCircle2 size={15} style={{ marginRight: 7 }} />
// //             Done
// //           </button>

// //           <div className="hp-message-footer-note">
// //             HELPING POOLS • MEMBER NOTIFICATION
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default MessageModal;


// import React, { useEffect } from "react";
// import {
//   X,
//   Info,
//   CheckCircle2,
//   AlertCircle,
//   TriangleAlert,
//   Sparkles,
//   ShieldCheck,
//   ArrowRight,
// } from "lucide-react";

// const MessageModal = ({
//   isOpen,
//   onClose,
//   title = "Message",
//   message = "",
//   type = "info",
//   zIndex = 2000,
// }) => {
//   useEffect(() => {
//     if (!isOpen) return undefined;

//     const handleKeyDown = (event) => {
//       if (event.key === "Escape") onClose?.();
//     };

//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, [isOpen, onClose]);

//   if (!isOpen) return null;

//   const themes = {
//     success: {
//       icon: CheckCircle2,
//       label: "SUCCESS",
//       accent: "#83B99A",
//       surface: "rgba(81, 142, 105, .13)",
//       border: "rgba(131, 185, 154, .30)",
//     },
//     error: {
//       icon: AlertCircle,
//       label: "ERROR",
//       accent: "#E58A83",
//       surface: "rgba(190, 79, 72, .13)",
//       border: "rgba(229, 138, 131, .30)",
//     },
//     warning: {
//       icon: TriangleAlert,
//       label: "WARNING",
//       accent: "#B98508",
//       surface: "rgba(214, 165, 29, .12)",
//       border: "rgba(185, 133, 8, .28)",
//     },
//     info: {
//       icon: Info,
//       label: "INFORMATION",
//       accent: "#1454A6",
//       surface: "rgba(20, 84, 166, .09)",
//       border: "rgba(20, 84, 166, .22)",
//     },
//   };

//   const current = themes[type] || themes.info;
//   const Icon = current.icon;

//   return (
//     <div
//       className="onpassive-message-overlay"
//       style={{ zIndex }}
//       onClick={onClose}
//       role="presentation"
//     >
//       <style>{`
//         .onpassive-message-overlay,
//         .onpassive-message-overlay * {
//           box-sizing: border-box;
//         }

//         .onpassive-message-overlay {
//           --em-bg: #f4f8ff;
//           --em-panel: #ffffff;
//           --em-panel-soft: #eaf1fc;
//           --em-line: rgba(8, 46, 112, .13);
//           --em-gold: #d6a51d;
//           --em-gold-bright: #f0c94f;
//           position: fixed;
//           inset: 0;
//           display: grid;
//           place-items: center;
//           padding: max(14px, env(safe-area-inset-top)) 18px max(14px, env(safe-area-inset-bottom));
//           overflow-y: auto;
//           background: rgba(5, 24, 58, .56);
//           -webkit-backdrop-filter: blur(10px);
//           backdrop-filter: blur(10px);
//           font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
//           animation: onpassiveMessageFade .22s ease-out both;
//         }

//         .onpassive-message-card {
//           position: relative;
//           width: min(100%, 420px);
//           max-height: min( min(720px, 88dvh), 88vh);
//           overflow: hidden;
//           border: 1px solid rgba(214,165,29,.34);
//           border-radius: 24px;
//           color: #102a56;
//           background: linear-gradient(155deg, #ffffff 0%, #f8fbff 58%, #edf4ff 100%);
//           box-shadow: 0 28px 90px rgba(4,24,60,.30), 0 0 0 1px rgba(255,255,255,.7) inset;
//           animation: onpassiveMessageRise .30s cubic-bezier(.2,.8,.2,1) both;
//         }

//         .onpassive-message-card::before {
//           content: "";
//           position: absolute;
//           inset: 0 18% auto;
//           height: 1px;
//           background: linear-gradient(90deg, transparent, rgba(214,165,29,.85), transparent);
//           pointer-events: none;
//         }

//         .onpassive-message-top {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 12px;
//           padding: 17px 19px;
//           border-bottom: 1px solid var(--em-line);
//           background: linear-gradient(90deg, rgba(8,46,112,.045), rgba(214,165,29,.07));
//         }

//         .onpassive-message-brand {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           min-width: 0;
//           color: #082e70;
//           font-size: 11px;
//           font-weight: 850;
//           letter-spacing: 1.7px;
//           text-transform: uppercase;
//         }

//         .onpassive-message-brand-mark {
//           display: grid;
//           width: 31px;
//           height: 31px;
//           flex: 0 0 auto;
//           place-items: center;
//           border: 1px solid rgba(214,165,29,.38);
//           border-radius: 10px;
//           color: #9a7100;
//           background: linear-gradient(145deg, rgba(214,165,29,.18), rgba(20,84,166,.06));
//         }

//         .onpassive-message-close {
//           display: grid;
//           width: 35px;
//           height: 35px;
//           flex: 0 0 auto;
//           place-items: center;
//           border: 1px solid rgba(8,46,112,.13);
//           border-radius: 11px;
//           color: #526987;
//           background: #f2f6fd;
//           cursor: pointer;
//           transition: color .18s ease, background .18s ease, border-color .18s ease, transform .18s ease;
//         }

//         .onpassive-message-close:hover {
//           color: #fff;
//           border-color: rgba(214,165,29,.6);
//           background: rgba(214,165,29,.12);
//           transform: rotate(90deg);
//         }

//         .onpassive-message-close:focus-visible,
//         .onpassive-message-action:focus-visible {
//           outline: 2px solid #d6a51d;
//           outline-offset: 3px;
//         }

//         .onpassive-message-body {
//           padding: 30px 27px 13px;
//           text-align: center;
//         }

//         .onpassive-message-icon-wrap {
//           position: relative;
//           display: grid;
//           width: 78px;
//           height: 78px;
//           place-items: center;
//           margin: 0 auto 19px;
//           border: 1px solid var(--message-border);
//           border-radius: 25px;
//           color: var(--message-accent);
//           background: var(--message-surface);
//           box-shadow: 0 12px 35px rgba(0,0,0,.20), inset 0 1px 0 rgba(255,255,255,.05);
//         }

//         .onpassive-message-icon-wrap::after {
//           content: "";
//           position: absolute;
//           inset: -7px;
//           border: 1px solid color-mix(in srgb, var(--message-accent) 20%, transparent);
//           border-radius: 29px;
//           opacity: .65;
//           animation: onpassiveMessagePulse 2.4s ease-in-out infinite;
//         }

//         .onpassive-message-eyebrow {
//           display: inline-flex;
//           align-items: center;
//           gap: 7px;
//           margin-bottom: 9px;
//           color: var(--message-accent);
//           font-size: 9px;
//           font-weight: 900;
//           letter-spacing: 2.2px;
//         }

//         .onpassive-message-eyebrow::before,
//         .onpassive-message-eyebrow::after {
//           content: "";
//           width: 17px;
//           height: 1px;
//           background: currentColor;
//           opacity: .55;
//         }

//         .onpassive-message-title {
//           margin: 0;
//           color: #102a56;
//           font-size: clamp(20px, 5vw, 24px);
//           line-height: 1.25;
//           font-weight: 760;
//           letter-spacing: -.55px;
//           overflow-wrap: anywhere;
//         }

//         .onpassive-message-divider {
//           width: 54px;
//           height: 2px;
//           margin: 17px auto 15px;
//           border-radius: 99px;
//           background: linear-gradient(90deg, transparent, var(--em-gold), transparent);
//         }

//         .onpassive-message-copy {
//           max-height: min(28vh, 190px);
//           overflow-y: auto;
//           margin: 0;
//           padding: 0 5px 2px;
//           color: #526987;
//           font-size: 13px;
//           font-weight: 450;
//           line-height: 1.8;
//           overflow-wrap: anywhere;
//           white-space: pre-wrap;
//           scrollbar-width: thin;
//           scrollbar-color: rgba(8,46,112,.28) transparent;
//         }

//         .onpassive-message-copy::-webkit-scrollbar { width: 4px; }
//         .onpassive-message-copy::-webkit-scrollbar-thumb {
//           border-radius: 10px;
//           background: rgba(8,46,112,.28);
//         }

//         .onpassive-message-footer {
//           padding: 18px 27px 23px;
//         }

//         .onpassive-message-action {
//           display: flex;
//           min-height: 49px;
//           width: 100%;
//           align-items: center;
//           justify-content: center;
//           gap: 9px;
//           border: 1px solid rgba(255,229,138,.85);
//           border-radius: 13px;
//           color: #082e70;
//           background: linear-gradient(110deg, #f4d46a 0%, #d6a51d 52%, #f4d46a 100%);
//           box-shadow: 0 8px 22px rgba(8,46,112,.16), inset 0 1px 0 rgba(255,255,255,.55);
//           font-size: 11px;
//           font-weight: 900;
//           letter-spacing: 1.4px;
//           text-transform: uppercase;
//           cursor: pointer;
//           transition: transform .18s ease, filter .18s ease, box-shadow .18s ease;
//         }

//         .onpassive-message-action:hover {
//           filter: brightness(1.08);
//           transform: translateY(-2px);
//           box-shadow: 0 12px 28px rgba(8,46,112,.22), inset 0 1px 0 rgba(255,255,255,.5);
//         }

//         .onpassive-message-action:active { transform: translateY(0) scale(.99); }

//         .onpassive-message-footnote {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 6px;
//           margin-top: 14px;
//           color: #607493;
//           font-size: 9px;
//           font-weight: 750;
//           letter-spacing: 1.05px;
//           text-align: center;
//           text-transform: uppercase;
//         }

//         @keyframes onpassiveMessageFade {
//           from { opacity: 0; }
//           to { opacity: 1; }
//         }

//         @keyframes onpassiveMessageRise {
//           from { opacity: 0; transform: translateY(17px) scale(.965); }
//           to { opacity: 1; transform: translateY(0) scale(1); }
//         }

//         @keyframes onpassiveMessagePulse {
//           0%, 100% { transform: scale(1); opacity: .35; }
//           50% { transform: scale(1.045); opacity: .8; }
//         }

//         @media (max-width: 480px) {
//           .onpassive-message-overlay { padding: 14px; }
//           .onpassive-message-card { width: 100%; border-radius: 20px; }
//           .onpassive-message-top { padding: 14px 15px; }
//           .onpassive-message-body { padding: 25px 19px 10px; }
//           .onpassive-message-icon-wrap { width: 70px; height: 70px; border-radius: 22px; }
//           .onpassive-message-footer { padding: 15px 19px 19px; }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .onpassive-message-overlay,
//           .onpassive-message-card,
//           .onpassive-message-icon-wrap::after { animation: none !important; }
//           .onpassive-message-close,
//           .onpassive-message-action { transition: none !important; }
//         }
//       `}</style>

//       <section
//         className="onpassive-message-card"
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="onpassive-message-title"
//         aria-describedby="espresso-message-description"
//         onClick={(event) => event.stopPropagation()}
//         style={{
//           "--message-accent": current.accent,
//           "--message-surface": current.surface,
//           "--message-border": current.border,
//         }}
//       >
//         <header className="onpassive-message-top">
//           <div className="onpassive-message-brand">
//             <span className="onpassive-message-brand-mark">
//               <Sparkles size={16} />
//             </span>
//             <span>ONPASSIVE GLOBAL</span>
//           </div>

//           <button
//             type="button"
//             onClick={onClose}
//             className="onpassive-message-close"
//             aria-label="Close message"
//           >
//             <X size={17} />
//           </button>
//         </header>

//         <main className="onpassive-message-body">
//           <div className="onpassive-message-icon-wrap" aria-hidden="true">
//             <Icon size={35} strokeWidth={1.9} />
//           </div>

//           <div className="onpassive-message-eyebrow">{current.label}</div>

//           <h2 id="onpassive-message-title" className="onpassive-message-title">
//             {title}
//           </h2>

//           <div className="onpassive-message-divider" />

//           <p id="espresso-message-description" className="onpassive-message-copy">
//             {message}
//           </p>
//         </main>

//         <footer className="onpassive-message-footer">
//           <button
//             type="button"
//             onClick={onClose}
//             className="onpassive-message-action"
//           >
//             <CheckCircle2 size={16} />
//             Got it
//             <ArrowRight size={15} />
//           </button>

//           <div className="onpassive-message-footnote">
//             <ShieldCheck size={12} />
//             Secure account notification
//           </div>
//         </footer>
//       </section>
//     </div>
//   );
// };

// export default MessageModal;


import React, { useEffect } from "react";
import {
  X,
  Info,
  CheckCircle2,
  AlertCircle,
  TriangleAlert,
  Sparkles,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const MessageModal = ({
  isOpen,
  onClose,
  title = "Message",
  message = "",
  type = "info",
  zIndex = 2000,
}) => {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const themes = {
    success: {
      icon: CheckCircle2,
      label: "SUCCESS",
      accent: "#83B99A",
      surface: "rgba(81, 142, 105, .13)",
      border: "rgba(131, 185, 154, .30)",
    },
    error: {
      icon: AlertCircle,
      label: "ERROR",
      accent: "#E58A83",
      surface: "rgba(190, 79, 72, .13)",
      border: "rgba(229, 138, 131, .30)",
    },
    warning: {
      icon: TriangleAlert,
      label: "WARNING",
      accent: "#B98508",
      surface: "rgba(214, 165, 29, .12)",
      border: "rgba(185, 133, 8, .28)",
    },
    info: {
      icon: Info,
      label: "INFORMATION",
      accent: "#1454A6",
      surface: "rgba(20, 84, 166, .09)",
      border: "rgba(20, 84, 166, .22)",
    },
  };

  const current = themes[type] || themes.info;
  const Icon = current.icon;

  return (
    <div
      className="onpassive-message-overlay"
      style={{ zIndex }}
      onClick={onClose}
      role="presentation"
    >
      <style>{`
        .onpassive-message-overlay,
        .onpassive-message-overlay * {
          box-sizing: border-box;
        }

        .onpassive-message-overlay {
          --em-bg: #f4f8ff;
          --em-panel: #ffffff;
          --em-panel-soft: #eaf1fc;
          --em-line: rgba(8, 46, 112, .13);
          --em-gold: #d6a51d;
          --em-gold-bright: #f0c94f;
          position: fixed;
          inset: 0;
          display: grid;
          place-items: center;
          padding: max(14px, env(safe-area-inset-top)) 18px max(14px, env(safe-area-inset-bottom));
          overflow-y: auto;
          background: rgba(5, 24, 58, .56);
          -webkit-backdrop-filter: blur(10px);
          backdrop-filter: blur(10px);
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          animation: onpassiveMessageFade .22s ease-out both;
        }

        .onpassive-message-card {
          position: relative;
          width: min(100%, 420px);
          max-height: min( min(720px, 88dvh), 88vh);
          overflow: hidden;
          border: 1px solid rgba(214,165,29,.34);
          border-radius: 24px;
          color: #102a56;
          background: linear-gradient(155deg, #ffffff 0%, #f8fbff 58%, #edf4ff 100%);
          box-shadow: 0 28px 90px rgba(4,24,60,.30), 0 0 0 1px rgba(255,255,255,.7) inset;
          animation: onpassiveMessageRise .30s cubic-bezier(.2,.8,.2,1) both;
        }

        .onpassive-message-card::before {
          content: "";
          position: absolute;
          inset: 0 18% auto;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(214,165,29,.85), transparent);
          pointer-events: none;
        }

        .onpassive-message-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 17px 19px;
          border-bottom: 1px solid var(--em-line);
          background: linear-gradient(90deg, rgba(8,46,112,.045), rgba(214,165,29,.07));
        }

        .onpassive-message-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          color: #082e70;
          font-size: 11px;
          font-weight: 850;
          letter-spacing: 1.7px;
          text-transform: uppercase;
        }

        .onpassive-message-brand-mark {
          display: grid;
          width: 31px;
          height: 31px;
          flex: 0 0 auto;
          place-items: center;
          border: 1px solid rgba(214,165,29,.38);
          border-radius: 10px;
          color: #9a7100;
          background: linear-gradient(145deg, rgba(214,165,29,.18), rgba(20,84,166,.06));
        }

        .onpassive-message-close {
          display: grid;
          width: 35px;
          height: 35px;
          flex: 0 0 auto;
          place-items: center;
          border: 1px solid rgba(8,46,112,.13);
          border-radius: 11px;
          color: #526987;
          background: #f2f6fd;
          cursor: pointer;
          transition: color .18s ease, background .18s ease, border-color .18s ease, transform .18s ease;
        }

        .onpassive-message-close:hover {
          color: #fff;
          border-color: rgba(214,165,29,.6);
          background: rgba(214,165,29,.12);
          transform: rotate(90deg);
        }

        .onpassive-message-close:focus-visible,
        .onpassive-message-action:focus-visible {
          outline: 2px solid #d6a51d;
          outline-offset: 3px;
        }

        .onpassive-message-body {
          padding: 30px 27px 13px;
          text-align: center;
        }

        .onpassive-message-icon-wrap {
          position: relative;
          display: grid;
          width: 78px;
          height: 78px;
          place-items: center;
          margin: 0 auto 19px;
          border: 1px solid var(--message-border);
          border-radius: 25px;
          color: var(--message-accent);
          background: var(--message-surface);
          box-shadow: 0 12px 35px rgba(0,0,0,.20), inset 0 1px 0 rgba(255,255,255,.05);
        }

        .onpassive-message-icon-wrap::after {
          content: "";
          position: absolute;
          inset: -7px;
          border: 1px solid color-mix(in srgb, var(--message-accent) 20%, transparent);
          border-radius: 29px;
          opacity: .65;
          animation: onpassiveMessagePulse 2.4s ease-in-out infinite;
        }

        .onpassive-message-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          margin-bottom: 9px;
          color: var(--message-accent);
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 2.2px;
        }

        .onpassive-message-eyebrow::before,
        .onpassive-message-eyebrow::after {
          content: "";
          width: 17px;
          height: 1px;
          background: currentColor;
          opacity: .55;
        }

        .onpassive-message-title {
          margin: 0;
          color: #102a56;
          font-size: clamp(20px, 5vw, 24px);
          line-height: 1.25;
          font-weight: 760;
          letter-spacing: -.55px;
          overflow-wrap: anywhere;
        }

        .onpassive-message-divider {
          width: 54px;
          height: 2px;
          margin: 17px auto 15px;
          border-radius: 99px;
          background: linear-gradient(90deg, transparent, var(--em-gold), transparent);
        }

        .onpassive-message-copy {
          max-height: min(28vh, 190px);
          overflow-y: auto;
          margin: 0;
          padding: 0 5px 2px;
          color: #526987;
          font-size: 13px;
          font-weight: 450;
          line-height: 1.8;
          overflow-wrap: anywhere;
          white-space: pre-wrap;
          scrollbar-width: thin;
          scrollbar-color: rgba(8,46,112,.28) transparent;
        }

        .onpassive-message-copy::-webkit-scrollbar { width: 4px; }
        .onpassive-message-copy::-webkit-scrollbar-thumb {
          border-radius: 10px;
          background: rgba(8,46,112,.28);
        }

        .onpassive-message-footer {
          padding: 18px 27px 23px;
        }

        .onpassive-message-action {
          display: flex;
          min-height: 49px;
          width: 100%;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border: 1px solid rgba(255,229,138,.85);
          border-radius: 13px;
          color: #082e70;
          background: linear-gradient(110deg, #f4d46a 0%, #d6a51d 52%, #f4d46a 100%);
          box-shadow: 0 8px 22px rgba(8,46,112,.16), inset 0 1px 0 rgba(255,255,255,.55);
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          cursor: pointer;
          transition: transform .18s ease, filter .18s ease, box-shadow .18s ease;
        }

        .onpassive-message-action:hover {
          filter: brightness(1.08);
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(8,46,112,.22), inset 0 1px 0 rgba(255,255,255,.5);
        }

        .onpassive-message-action:active { transform: translateY(0) scale(.99); }

        .onpassive-message-footnote {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          margin-top: 14px;
          color: #607493;
          font-size: 9px;
          font-weight: 750;
          letter-spacing: 1.05px;
          text-align: center;
          text-transform: uppercase;
        }

        @keyframes onpassiveMessageFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes onpassiveMessageRise {
          from { opacity: 0; transform: translateY(17px) scale(.965); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes onpassiveMessagePulse {
          0%, 100% { transform: scale(1); opacity: .35; }
          50% { transform: scale(1.045); opacity: .8; }
        }

        @media (max-width: 480px) {
          .onpassive-message-overlay { padding: 14px; }
          .onpassive-message-card { width: 100%; border-radius: 20px; }
          .onpassive-message-top { padding: 14px 15px; }
          .onpassive-message-body { padding: 25px 19px 10px; }
          .onpassive-message-icon-wrap { width: 70px; height: 70px; border-radius: 22px; }
          .onpassive-message-footer { padding: 15px 19px 19px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .onpassive-message-overlay,
          .onpassive-message-card,
          .onpassive-message-icon-wrap::after { animation: none !important; }
          .onpassive-message-close,
          .onpassive-message-action { transition: none !important; }
        }

        /* ONPASSIVE GLOBAL reference-matched royal blue & gold layout */
        .onpassive-message-overlay {
          background:
            radial-gradient(ellipse at 50% 8%, rgba(35,105,210,.24), transparent 48%),
            rgba(3,17,43,.78);
          -webkit-backdrop-filter: blur(15px);
          backdrop-filter: blur(15px);
          padding: max(12px, env(safe-area-inset-top)) 12px max(12px, env(safe-area-inset-bottom));
        }
        .onpassive-message-card {
          width: min(100%, 480px);
          max-height: min(94dvh, 860px);
          overflow: auto;
          border: 2px solid #D6A51D;
          border-radius: 27px;
          background: linear-gradient(155deg, #FFFFFF 0%, #F8FBFF 60%, #EAF2FF 100%);
          box-shadow: 0 30px 90px rgba(0,0,0,.48), 0 0 28px rgba(244,196,58,.16), inset 0 1px rgba(255,255,255,.9);
        }
        .onpassive-message-card::before { display: none; }
        .onpassive-message-top {
          min-height: 78px;
          padding: 16px 20px;
          border-bottom: 3px solid #E5B82E;
          background: linear-gradient(115deg, #06245F 0%, #0B3F91 58%, #082B70 100%);
        }
        .onpassive-message-brand {
          color: #FFFFFF;
          font-size: clamp(11px, 3vw, 14px);
          font-weight: 900;
          letter-spacing: 1.8px;
        }
        .onpassive-message-brand-mark {
          width: 36px;
          height: 36px;
          border: 1px solid rgba(255,224,120,.65);
          border-radius: 12px;
          color: #FFE078;
          background: rgba(255,255,255,.10);
        }
        .onpassive-message-close {
          width: 42px;
          height: 42px;
          border: 1px solid rgba(255,255,255,.55);
          border-radius: 14px;
          color: #FFFFFF;
          background: rgba(255,255,255,.12);
        }
        .onpassive-message-close:hover {
          color: #082E70;
          border-color: #FFE58A;
          background: #FFE58A;
        }
        .onpassive-message-body {
          padding: 29px 24px 13px;
        }
        .onpassive-message-icon-wrap {
          width: 104px;
          height: 104px;
          margin-bottom: 22px;
          border: 5px solid #E3B62C;
          border-radius: 50%;
          color: #FFFFFF;
          background: radial-gradient(circle at 32% 22%, #1686F5 0%, #0750B6 45%, #06245F 100%);
          box-shadow: 0 0 0 8px rgba(214,165,29,.10), 0 13px 28px rgba(5,45,110,.22), inset 0 2px 8px rgba(255,255,255,.35);
        }
        .onpassive-message-icon-wrap::after {
          border-color: rgba(214,165,29,.30);
        }
        .onpassive-message-eyebrow {
          color: #A87908;
          font-size: 10px;
          letter-spacing: 2.1px;
        }
        .onpassive-message-title {
          color: #082E70;
          font-size: clamp(23px, 6vw, 30px);
          font-weight: 900;
          letter-spacing: -.7px;
        }
        .onpassive-message-divider {
          width: 72px;
          height: 3px;
          margin: 17px auto;
          background: linear-gradient(90deg, transparent, #D6A51D, transparent);
        }
        .onpassive-message-copy {
          max-height: min(30vh, 220px);
          padding: 16px 17px;
          border: 1px solid #D7E1F1;
          border-radius: 16px;
          color: #24466F;
          background: linear-gradient(110deg, #F0F6FF, #FFFFFF 52%, #EAF2FF);
          box-shadow: inset 0 1px #FFFFFF, 0 7px 18px rgba(8,46,112,.05);
          font-size: 13px;
          line-height: 1.75;
          text-align: left;
        }
        .onpassive-message-footer {
          padding: 17px 22px 22px;
          border-top: 1px solid #E3EAF5;
          background: rgba(255,255,255,.72);
        }
        .onpassive-message-action {
          min-height: 59px;
          border: 2px solid #B8860B;
          border-radius: 18px;
          color: #082E70;
          background: linear-gradient(105deg, #D6A51D 0%, #FFE783 48%, #D6A51D 100%);
          box-shadow: 0 9px 20px rgba(154,111,9,.22), inset 0 2px 1px rgba(255,255,255,.65), inset 0 -2px 2px rgba(125,83,0,.18);
          font-size: 13px;
          letter-spacing: 1.8px;
        }
        .onpassive-message-action:hover {
          filter: brightness(1.05);
          box-shadow: 0 12px 24px rgba(154,111,9,.27);
        }
        .onpassive-message-footnote {
          color: #607493;
          font-size: 9px;
          letter-spacing: 1.05px;
        }
        @media (max-width: 480px) {
          .onpassive-message-card { border-radius: 22px; max-height: 95dvh; }
          .onpassive-message-top { min-height: 68px; padding: 13px 15px; }
          .onpassive-message-body { padding: 22px 15px 10px; }
          .onpassive-message-icon-wrap { width: 92px; height: 92px; }
          .onpassive-message-footer { padding: 13px 14px 16px; }
          .onpassive-message-action { min-height: 55px; }
        }

      `}</style>

      <section
        className="onpassive-message-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="onpassive-message-title"
        aria-describedby="espresso-message-description"
        onClick={(event) => event.stopPropagation()}
        style={{
          "--message-accent": current.accent,
          "--message-surface": current.surface,
          "--message-border": current.border,
        }}
      >
        <header className="onpassive-message-top">
          <div className="onpassive-message-brand">
            <span className="onpassive-message-brand-mark">
              <Sparkles size={16} />
            </span>
            <span>ONPASSIVE GLOBAL</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="onpassive-message-close"
            aria-label="Close message"
          >
            <X size={17} />
          </button>
        </header>

        <main className="onpassive-message-body">
          <div className="onpassive-message-icon-wrap" aria-hidden="true">
            <Icon size={35} strokeWidth={1.9} />
          </div>

          <div className="onpassive-message-eyebrow">{current.label}</div>

          <h2 id="onpassive-message-title" className="onpassive-message-title">
            {title}
          </h2>

          <div className="onpassive-message-divider" />

          <p id="espresso-message-description" className="onpassive-message-copy">
            {message}
          </p>
        </main>

        <footer className="onpassive-message-footer">
          <button
            type="button"
            onClick={onClose}
            className="onpassive-message-action"
          >
            <CheckCircle2 size={16} />
            Got it
            <ArrowRight size={15} />
          </button>

          <div className="onpassive-message-footnote">
            <ShieldCheck size={12} />
            Secure account notification
          </div>
        </footer>
      </section>
    </div>
  );
};

export default MessageModal;
