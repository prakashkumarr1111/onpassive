import React from "react";
import {
  Wallet,
  TrendingUp,
  Users,
  Layers,
  Sparkles,
} from "lucide-react";

const IncomeSummary = ({ income = {}, user = {} }) => {
  const getValidAmount = (...values) => {
    for (const value of values) {
      if (value !== undefined && value !== null && value !== "") {
        const amount = Number(value);
        if (Number.isFinite(amount)) return amount;
      }
    }
    return 0;
  };

  const isLeader = String(user.role || "").toLowerCase() === "leader";

  // const roiIncome = getValidAmount(
  //   income.totalPlanIncome,
  //   income.roiIncome,
  //   income.totalRoiIncome,
  //   income.helpingPoolIncome,
  //   income.totalHelpingPoolIncome,
  //   user.totalPlanIncome,
  //   user.totalRoiIncome,
  //   user.roiIncome,
  //   user.planIncome,
  //   income.planIncome
  // );
//   const roiIncome = getValidAmount(
//   income.totalPlanIncome,
//   income.roiIncome,
//   income.totalRoiIncome,
//   income.helpingPoolIncome,
//   income.totalHelpingPoolIncome,
//   income.dailyIncome,
//   income.planIncome,
//   user.totalPlanIncome,
//   user.totalRoiIncome,
//   user.roiIncome,
//   user.planIncome
// );

const roiIncome = getValidAmount(
  user.totalRoiIncome,
  user.roiIncome,
  income.totalRoiIncome,
  income.roiIncome
);

  const directBaseIncome = getValidAmount(
    income.totalDirectIncome,
    income.directIncome,
    user.totalDirectIncome,
    user.directIncome
  );

  const recycleDirectIncome = getValidAmount(
    income.totalRecycleDirectIncome,
    income.recycleDirectIncome,
    income.recycledDirectIncome,
    income.recycleIncome,
    user.totalRecycleDirectIncome,
    user.recycleDirectIncome,
    user.recycledDirectIncome,
    user.recycleIncome
  );

  const directIncome = directBaseIncome + recycleDirectIncome;

  const levelIncome = getValidAmount(
    user.totalLevelIncome,
    user.levelIncome,
    income.totalLevelIncome,
    income.levelIncome
  );

  const royaltyIncome = isLeader
    ? 0
    : getValidAmount(
        user.totalRoyaltyIncome,
        user.royaltyIncome,
        income.totalRoyaltyIncome,
        income.royaltyIncome
      );

  const totalIncome = roiIncome + directIncome + levelIncome + royaltyIncome;

  const formatAmount = (value) =>
    `$${(Number(value) || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const cards = [
    {
      label: "Total Income",
      value: totalIncome,
       icon: Wallet,
      className: "total",
      eyebrow: "LIFETIME EARNINGS",
    },
    {
label: "International Level Payouts",
eyebrow: "PACKAGE RETURNS",
      value: roiIncome,
       icon: TrendingUp,
      className: "roi",
      eyebrow: "PACKAGE RETURNS",
    },
    {
      label: "Direct Income",
      value: directIncome,
       icon: Users,
      className: "direct",
      eyebrow: "NETWORK REWARDS",
    },
    {
      label: "Level Income",
      value: levelIncome,
       icon: Layers,
      className: "level",
      eyebrow: "LEVEL REWARDS",
    },
  ];

  return (
    <section className="w-full" aria-label="Income summary">
      <div className="mb-3 flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#EAF1FC] text-[#0D4A9B]">
          <Sparkles size={16} />
        </span>
        <div>
          <h2 className="text-base font-extrabold tracking-tight text-[#102A56] sm:text-lg">
            Income Overview
          </h2>
          <p className="text-[11px] font-medium text-[#607493] sm:text-xs">
            Your earnings at a glance
          </p>
        </div>
      </div>

      <div className="onpassive-income-grid">
        {cards.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.label}
              className={`onpassive-income-card ${item.className}`}
            >
              <div className="onpassive-income-top">
                <div className="min-w-0">
                  <p className="onpassive-income-eyebrow">{item.eyebrow}</p>
                  <h3 className="onpassive-income-label">{item.label}</h3>
                </div>
                <div className="onpassive-income-icon" aria-hidden="true">
                  <Icon size={21} strokeWidth={2.1} />
                </div>
              </div>
              <p className="onpassive-income-value">{formatAmount(item.value)}</p>
              <div className="onpassive-income-bottom">
                <span className="onpassive-income-dot" />
                <p className="onpassive-income-detail">{item.detail}</p>
              </div>
            </article>
          );
        })}
      </div>

      <style>{`
        .onpassive-income-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 13px;
          width: 100%;
        }
        .onpassive-income-card {
          --accent: #D6A51D;
          position: relative;
          isolation: isolate;
          min-width: 0;
          min-height: 164px;
          overflow: hidden;
          padding: 19px 20px 16px;
          border: 1px solid #DCE6F5;
          border-radius: 20px;
          background: linear-gradient(145deg, #FFFFFF 0%, #F7FAFF 100%);
          box-shadow: 0 8px 24px rgba(13, 55, 112, .07), inset 0 1px 0 #FFFFFF;
          transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease;
        }
        .onpassive-income-card::before {
          content: "";
          position: absolute;
          z-index: -1;
          width: 145px;
          height: 145px;
          right: -58px;
          bottom: -77px;
          border: 1px solid rgba(214, 165, 29, .20);
          border-radius: 50%;
          box-shadow: 0 0 0 16px rgba(214, 165, 29, .045), 0 0 0 34px rgba(13, 74, 155, .025);
          pointer-events: none;
        }
        .onpassive-income-card::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 4px;
          height: 100%;
          background: linear-gradient(180deg, #F4D46A, #D6A51D 55%, #0D4A9B);
          border-radius: 20px 0 0 20px;
        }
        .onpassive-income-card:hover {
          transform: translateY(-3px);
          border-color: rgba(214, 165, 29, .65);
          box-shadow: 0 14px 30px rgba(13, 55, 112, .12);
        }
        .onpassive-income-card.total { --accent: #D6A51D; }
        .onpassive-income-card.roi { --accent: #0D4A9B; }
        .onpassive-income-card.direct { --accent: #B8860B; }
        .onpassive-income-card.level { --accent: #2767B4; }
        .onpassive-income-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
        .onpassive-income-eyebrow {
          margin: 0 0 4px;
          color: #8293AD;
          font-size: 9px;
          font-weight: 850;
          letter-spacing: 1.15px;
          line-height: 1.3;
        }
        .onpassive-income-label {
          margin: 0;
          color: #173B70;
          font-size: clamp(12px, 1.35vw, 15px);
          font-weight: 850;
          letter-spacing: -.2px;
          line-height: 1.3;
        }
        .onpassive-income-icon {
          display: grid;
          width: 42px;
          height: 42px;
          flex: 0 0 42px;
          place-items: center;
          border: 1px solid color-mix(in srgb, var(--accent) 24%, white);
          border-radius: 13px;
          background: linear-gradient(145deg, #FFFFFF, #EDF3FC);
          color: var(--accent);
          box-shadow: 0 4px 12px rgba(13, 55, 112, .07);
        }
        .onpassive-income-value {
          margin: 17px 0 0;
          color: #082E70;
          font-size: clamp(22px, 3vw, 35px);
          font-weight: 950;
          letter-spacing: -1.15px;
          line-height: 1.12;
          overflow-wrap: anywhere;
          font-variant-numeric: tabular-nums;
        }
        .onpassive-income-bottom { display: flex; align-items: center; gap: 7px; margin-top: 9px; }
        .onpassive-income-dot { width: 6px; height: 6px; flex: 0 0 6px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 12%, white); }
        .onpassive-income-detail { margin: 0; color: #71839F; font-size: 11px; font-weight: 550; line-height: 1.4; }
        @media (max-width: 620px) {
          .onpassive-income-grid { gap: 10px; }
          .onpassive-income-card { min-height: 143px; padding: 15px 13px 13px; border-radius: 16px; }
          .onpassive-income-icon { width: 35px; height: 35px; flex-basis: 35px; border-radius: 11px; }
          .onpassive-income-value { margin-top: 14px; font-size: clamp(19px, 5.1vw, 27px); letter-spacing: -.8px; }
          .onpassive-income-detail { font-size: 10px; }
        }
        @media (max-width: 360px) {
          .onpassive-income-grid { gap: 7px; }
          .onpassive-income-card { min-height: 132px; padding: 12px 10px 11px; }
          .onpassive-income-eyebrow { font-size: 8px; letter-spacing: .75px; }
          .onpassive-income-label { font-size: 11px; }
          .onpassive-income-icon { width: 30px; height: 30px; flex-basis: 30px; }
          .onpassive-income-value { font-size: 18px; }
          .onpassive-income-detail { font-size: 9px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .onpassive-income-card { transition: none; }
        }
      `}</style>
    </section>
  );
};

export default IncomeSummary;
