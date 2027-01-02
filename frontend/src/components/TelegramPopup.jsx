
// import React from "react";
// import { Headset, Send } from "lucide-react";

// const TelegramPopup = () => {
//   const telegramUrl = "https://t.me/onpassiveglobal2027";

//   return (
//     <>
//       <div className="dashboard-floating-socials">

//         {/* Support Button */}
//         <a
//           href={telegramUrl}
//           target="_blank"
//           rel="noopener noreferrer"
//           aria-label="Contact support"
//           title="Contact Support"
//           className="dashboard-support-float"
//         >
//           <Headset size={23} strokeWidth={2.5} />
//         </a>

//         {/* Telegram Button */}
//         <a
//           href={telegramUrl}
//           target="_blank"
//           rel="noopener noreferrer"
//           aria-label="Join Telegram"
//           title="Join Telegram"
//           className="dashboard-telegram-float"
//         >
//           <Send size={22} strokeWidth={2.5} />
//         </a>

//       </div>

//       <style>{`
//         .dashboard-floating-socials {
//           position: fixed !important;
//           left: 26px !important;
//           bottom: 140x !important;
//           z-index: 2147483647 !important;

//           display: flex !important;
//           flex-direction: column !important;
//           align-items: center !important;
//           gap: 10px !important;

//           visibility: visible !important;
//           opacity: 1 !important;
//           pointer-events: auto !important;
//         }

//         .dashboard-support-float,
//         .dashboard-telegram-float {
//           width: 58px;
//           height: 58px;

//           display: flex !important;
//           align-items: center;
//           justify-content: center;

//           flex: 0 0 auto;
//           border-radius: 50%;
//           border: 2px solid rgba(255,255,255,.65);

//           color: #fff;
//           text-decoration: none;
//           cursor: pointer;

//           box-shadow: 0 7px 18px rgba(0,0,0,.18),
//                       inset 0 1px 3px rgba(255,255,255,.28);

//           transition: transform .2s ease, box-shadow .2s ease;
//           -webkit-tap-highlight-color: transparent;
//         }

//         .dashboard-support-float {
//           background: linear-gradient(145deg,#20D4B0,#05A98D);
//           box-shadow: 0 6px 18px rgba(0,169,141,.32);
//         }

//         .dashboard-telegram-float {
//           background: linear-gradient(145deg,#35C9F4,#079BD7);
//           box-shadow: 0 6px 18px rgba(0,145,205,.35);
//         }

//         .dashboard-support-float:hover,
//         .dashboard-telegram-float:hover {
//           transform: translateY(-2px) scale(1.04);
//         }

//         .dashboard-support-float:active,
//         .dashboard-telegram-float:active {
//           transform: scale(.96);
//         }

//         @media(max-width:600px) {
//           .dashboard-floating-socials {
//             left: 14px !important;
//             bottom: 160px !important;
//             gap: 9px !important;
//           }

//           .dashboard-support-float,
//           .dashboard-telegram-float {
//             width: 48px;
//             height: 48px;
//           }

//           .dashboard-support-float svg {
//             width: 20px;
//             height: 20px;
//           }

//           .dashboard-telegram-float svg {
//             width: 19px;
//             height: 19px;
//           }
//         }
//       `}</style>
//     </>
//   );
// };

// export default TelegramPopup;



import React from "react";
import { MessageCircle, Send } from "lucide-react";

const TelegramPopup = () => {
  const directMessageUrl = "https://t.me/Onpassiveglobal";
  const telegramUrl = "https://t.me/onpassiveglobal2027";

  return (
    <>
      <div className="dashboard-floating-socials">

        {/* Direct Message Button */}
        <a
          href={directMessageUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Send Direct Message"
          title="Direct Message"
          className="dashboard-support-float"
        >
          <MessageCircle size={23} strokeWidth={2.5} />
        </a>

        {/* Telegram Channel Button */}
        <a
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Join Telegram"
          title="Join Telegram"
          className="dashboard-telegram-float"
        >
          <Send size={22} strokeWidth={2.5} />
        </a>

      </div>

      <style>{`
        .dashboard-floating-socials {
          position: fixed !important;
          left: 26px !important;
          bottom: 140px !important;
          z-index: 2147483647 !important;

          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          gap: 10px !important;

          visibility: visible !important;
          opacity: 1 !important;
          pointer-events: auto !important;
        }

        .dashboard-support-float,
        .dashboard-telegram-float {
          width: 58px;
          height: 58px;

          display: flex !important;
          align-items: center;
          justify-content: center;

          flex: 0 0 auto;
          border-radius: 50%;
          border: 2px solid rgba(255,255,255,.65);

          color: #fff;
          text-decoration: none;
          cursor: pointer;

          box-shadow: 0 7px 18px rgba(0,0,0,.18),
                      inset 0 1px 3px rgba(255,255,255,.28);

          transition: transform .2s ease, box-shadow .2s ease;
          -webkit-tap-highlight-color: transparent;
        }

        .dashboard-support-float {
          background: linear-gradient(145deg,#20D4B0,#05A98D);
          box-shadow: 0 6px 18px rgba(0,169,141,.32);
        }

        .dashboard-telegram-float {
          background: linear-gradient(145deg,#35C9F4,#079BD7);
          box-shadow: 0 6px 18px rgba(0,145,205,.35);
        }

        .dashboard-support-float:hover,
        .dashboard-telegram-float:hover {
          transform: translateY(-2px) scale(1.04);
        }

        .dashboard-support-float:active,
        .dashboard-telegram-float:active {
          transform: scale(.96);
        }

        @media(max-width:600px) {
          .dashboard-floating-socials {
            left: 14px !important;
            bottom: 160px !important;
            gap: 9px !important;
          }

          .dashboard-support-float,
          .dashboard-telegram-float {
            width: 48px;
            height: 48px;
          }

          .dashboard-support-float svg {
            width: 20px;
            height: 20px;
          }

          .dashboard-telegram-float svg {
            width: 19px;
            height: 19px;
          }
        }
      `}</style>
    </>
  );
};

export default TelegramPopup;
