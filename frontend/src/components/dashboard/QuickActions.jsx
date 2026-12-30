 


import React from "react";
import {
  Landmark,
  Boxes,
  ArrowLeftRight,
  Banknote,
  Wallet,
} from "lucide-react";

const QuickActions = ({
  onDepositClick,
  onTopUpClick,
  onWalletTransferClick,
  onWithdrawClick,
  onCreditToWalletClick,
  disabled = false,
}) => {
  const actions = [
    {
      label: "Deposit",
      hint: "Add Funds",
      icon: Landmark,
      onClick: onDepositClick,
    },
    {
      label: "Top-Up",
      hint: "Activate Package",
      icon: Boxes,
      onClick: onTopUpClick,
    },
    {
      label: "Transfer",
      hint: "Move Funds",
      icon: ArrowLeftRight,
      onClick: onWalletTransferClick,
    },
    {
      label: "Withdraw",
      hint: "Cash Out",
      icon: Banknote,
      onClick: onWithdrawClick,
    },
    {
      label: "Fund to Wallet",
      hint: "Credit Funds",
      icon: Wallet,
      onClick: onCreditToWalletClick,
    },
  ];

  return (
    <>
      <style>{`
        .og-quick-actions,
        .og-quick-actions * {
          box-sizing: border-box;
        }

        .og-quick-actions {
          width: 100%;
          min-width: 0;
          font-family: inherit;
        }

        .og-quick-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 12px;
          width: 100%;
        }

        .og-quick-action {
          position: relative;
          isolation: isolate;
          display: flex;
          min-width: 0;
          min-height: 120px;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 11px;
          overflow: hidden;
          padding: 14px 5px;
          border: 1px solid #D6A51D70;
          border-radius: 19px;
          background: linear-gradient(
            145deg,
            #FFFFFF 0%,
            #F8FBFF 55%,
            #EAF2FF 100%
          );
          box-shadow:
            0 7px 20px rgba(8,46,112,.07),
            inset 0 1px 0 #FFFFFF;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          transition: all .25s ease;
        }

        .og-quick-action::before {
          content: "";
          position: absolute;
          z-index: -1;
          width: 115px;
          height: 115px;
          right: -65px;
          bottom: -70px;
          border: 1px solid rgba(214,165,29,.22);
          border-radius: 50%;
          box-shadow: 0 0 0 12px rgba(214,165,29,.035);
        }

        .og-quick-action::after {
          content: "";
          position: absolute;
          top: 0;
          left: 20%;
          right: 20%;
          height: 2px;
          background: linear-gradient(
            90deg,
            transparent,
            #D6A51D,
            transparent
          );
        }

        .og-quick-action:not(:disabled):hover {
          transform: translateY(-4px);
          border-color: #D6A51D;
          box-shadow:
            0 14px 28px rgba(8,46,112,.13),
            0 0 0 2px rgba(214,165,29,.08);
        }

        .og-quick-action:not(:disabled):active {
          transform: scale(.97);
        }

        .og-quick-action:disabled {
          opacity: .45;
          cursor: not-allowed;
        }

        .og-quick-action:focus-visible {
          outline: 2px solid #D6A51D;
          outline-offset: 3px;
        }

        .og-quick-icon {
          position: relative;
          display: grid;
          width: 53px;
          height: 53px;
          flex: 0 0 auto;
          place-items: center;
          border: 1px solid #E4C65D;
          border-radius: 17px;
          color: #FFFFFF;
          background: linear-gradient(
            145deg,
            #1761B5 0%,
            #0D438E 48%,
            #082E70 100%
          );
          box-shadow:
            0 6px 13px rgba(8,46,112,.20),
            inset 0 1px 0 rgba(255,255,255,.28);
          transition: all .25s ease;
        }

        .og-quick-icon::after {
          content: "";
          position: absolute;
          bottom: -6px;
          left: 50%;
          width: 21px;
          height: 2px;
          border-radius: 5px;
          background: #D6A51D;
          transform: translateX(-50%);
        }

        .og-quick-action:not(:disabled):hover .og-quick-icon {
          transform: translateY(-2px);
          color: #FFE58A;
          border-color: #F4D46A;
          box-shadow: 0 8px 18px rgba(8,46,112,.25);
        }

        .og-quick-label {
          display: block;
          width: 100%;
          color: #082E70;
          font-size: 10px;
          font-weight: 950;
          letter-spacing: .45px;
          line-height: 1.3;
          text-align: center;
          text-transform: uppercase;
          overflow-wrap: anywhere;
        }

        .og-quick-hint {
          display: block;
          width: 100%;
          margin-top: -7px;
          color: #71819A;
          font-size: 9px;
          font-weight: 650;
          line-height: 1.25;
          text-align: center;
          overflow-wrap: anywhere;
        }

        .og-quick-action:not(:disabled):hover .og-quick-label {
          color: #A77C0C;
        }

        @media (min-width: 600px) {
          .og-quick-grid {
            gap: 15px;
          }

          .og-quick-action {
            min-height: 132px;
            padding: 16px 8px;
            border-radius: 20px;
          }

          .og-quick-icon {
            width: 58px;
            height: 58px;
            border-radius: 18px;
          }

          .og-quick-label {
            font-size: 11px;
          }

          .og-quick-hint {
            font-size: 10px;
          }
        }

        @media (max-width: 420px) {
          .og-quick-grid {
            gap: 6px;
          }

          .og-quick-action {
            min-height: 102px;
            gap: 9px;
            padding: 10px 2px;
            border-radius: 14px;
          }

          .og-quick-icon {
            width: 42px;
            height: 42px;
            border-radius: 13px;
          }

          .og-quick-icon svg {
            width: 20px;
            height: 20px;
          }

          .og-quick-label {
            font-size: 8px;
            letter-spacing: 0;
          }

          .og-quick-hint {
            font-size: 7px;
            margin-top: -5px;
          }
        }

        @media (max-width: 350px) {
          .og-quick-grid {
            gap: 4px;
          }

          .og-quick-action {
            min-height: 92px;
            padding: 8px 1px;
            border-radius: 11px;
          }

          .og-quick-icon {
            width: 36px;
            height: 36px;
            border-radius: 11px;
          }

          .og-quick-icon svg {
            width: 17px;
            height: 17px;
          }

          .og-quick-label {
            font-size: 7px;
          }

          .og-quick-hint {
            font-size: 6px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .og-quick-action,
          .og-quick-icon {
            transition: none;
          }
        }
      `}</style>

      <div className="og-quick-actions" aria-label="Quick wallet actions">
        <div className="og-quick-grid">
          {actions.map((action) => {
            const Icon = action.icon;
            const isDisabled =
              disabled || typeof action.onClick !== "function";

            return (
              <button
                key={action.label}
                type="button"
                onClick={action.onClick}
                disabled={isDisabled}
                className="og-quick-action"
                aria-label={`${action.label}: ${action.hint}`}
                title={action.label}
              >
                <span className="og-quick-icon" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.9} />
                </span>

                <span className="og-quick-label">
                  {action.label}
                </span>

                <span className="og-quick-hint">
                  {action.hint}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default QuickActions;
