import React from "react";
import { Send } from "lucide-react";

export default function FloatingTelegramButton() {
  return (
    <>
      <a
        href="https://t.me/onpassiveglobal2027"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-telegram-button"
        aria-label="Join ONPASSIVE GLOBAL on Telegram"
        title="Join our Telegram channel"
      >
        <Send size={27} strokeWidth={2.5} />
      </a>

      <style>{`
        .floating-telegram-button {
          position: fixed;
          right: 22px;
          bottom: 28px;
          z-index: 99999;
          width: 62px;
          height: 62px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid rgba(255,255,255,.65);
          border-radius: 50%;
          color: #fff;
          background: linear-gradient(145deg, #35c9f4 0%, #079bd7 100%);
          box-shadow: 0 7px 22px rgba(0, 145, 205, .38),
                      inset 0 1px 3px rgba(255,255,255,.35);
          text-decoration: none;
          cursor: pointer;
          transition: transform .2s ease, box-shadow .2s ease;
          -webkit-tap-highlight-color: transparent;
        }

        .floating-telegram-button:hover {
          transform: translateY(-3px) scale(1.04);
          box-shadow: 0 10px 26px rgba(0, 145, 205, .48),
                      inset 0 1px 3px rgba(255,255,255,.35);
        }

        .floating-telegram-button:active {
          transform: scale(.96);
        }

        @media (max-width: 600px) {
          .floating-telegram-button {
            right: 14px;
            bottom: 20px;
            width: 54px;
            height: 54px;
          }

          .floating-telegram-button svg {
            width: 23px;
            height: 23px;
          }
        }
      `}</style>
    </>
  );
}
