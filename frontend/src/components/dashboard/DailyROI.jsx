
// import React, { useState } from "react";
// import {
//   Gem,
//   ChevronDown,
//   ChevronUp,
//   Users,
//   Network,
//   Wallet,
//   CalendarDays,
//   Crown
// } from "lucide-react";

// const packages = [
//   {
//     name: "Silver",
//     amount: 15,
//     start: 1,
//     end: 7,
//     total: 1069,
//     color: "silver",
//     levels: [
//       { level: 1, directs: "0", team: "8", income: 10, daily: "$0.5", days: 20 },
//       { level: 2, directs: "0", team: "+15", income: 18, daily: "$0.9", days: 20 },
//       { level: 3, directs: "1 Direct ($15)", team: "+30", income: 36, daily: "$1.2", days: 30 },
//       { level: 4, directs: "1 Direct ($15)", team: "+70", income: 50, daily: "$1.5", days: 40 },
//       { level: 5, directs: "2 Directs ($15)", team: "+150", income: 125, daily: "$2.5", days: 50 },
//       { level: 6, directs: "2 Directs ($15)", team: "+350", income: 260, daily: "$5", days: 52 },
//       { level: 7, directs: "3 Directs ($15)", team: "+800", income: 560, daily: "$8", days: 70 }
//     ]
//   },
//   {
//     name: "Gold",
//     amount: 35,
//     start: 8,
//     end: 12,
//     total: 10000,
//     color: "gold",
//     levels: [
//       { level: 8, directs: "2 Directs ($35)", team: "+1,500", income: 1000, daily: "$12.5", days: 80 },
//       { level: 9, directs: "3 Directs ($35)", team: "+2,500", income: 1500, daily: "$16.66", days: 90 },
//       { level: 10, directs: "3 Directs ($35)", team: "+3,000", income: 2000, daily: "$20", days: 100 },
//       { level: 11, directs: "4 Directs ($35)", team: "+4,000", income: 2500, daily: "$25", days: 100 },
//       { level: 12, directs: "4 Directs ($35)", team: "+5,000", income: 3000, daily: "$30", days: 100 }
//     ]
//   },
//   {
//     name: "Ruby",
//     amount: 75,
//     start: 13,
//     end: 17,
//     total: 25000,
//     color: "ruby",
//     levels: [
//       { level: 13, directs: "2 Directs ($75)", team: "+6,000", income: 4000, daily: "$33.33", days: 120 },
//       { level: 14, directs: "3 Directs ($75)", team: "+7,000", income: 4500, daily: "$37.5", days: 120 },
//       { level: 15, directs: "3 Directs ($75)", team: "+8,000", income: 5000, daily: "$41.66", days: 120 },
//       { level: 16, directs: "4 Directs ($75)", team: "+9,000", income: 5500, daily: "$45.83", days: 120 },
//       { level: 17, directs: "4 Directs ($75)", team: "+10,000", income: 6000, daily: "$50", days: 120 }
//     ]
//   },
//   {
//     name: "Diamond",
//     amount: 200,
//     start: 18,
//     end: 25,
//     total: 85200,
//     color: "diamond",
//     levels: [
//       { level: 18, directs: "2 Directs ($200)", team: "+11,000", income: 7000, daily: "$60", days: 120 },
//       { level: 19, directs: "4 Directs ($200)", team: "+12,000", income: 8000, daily: "$66.66", days: 120 },
//       { level: 20, directs: "5 Directs ($200)", team: "+13,000", income: 9000, daily: "$75", days: 120 },
//       { level: 21, directs: "5 Directs ($200)", team: "+14,000", income: 10000, daily: "$83.33", days: 120 },
//       { level: 22, directs: "5 Directs ($200)", team: "+15,000", income: 11000, daily: "$91.66", days: 120 },
//       { level: 23, directs: "6 Directs ($200)", team: "+16,000", income: 12000, daily: "$100", days: 120 },
//       { level: 24, directs: "6 Directs ($200)", team: "+17,000", income: 13000, daily: "$108.33", days: 120 },
//       { level: 25, directs: "6 Directs ($200)", team: "+20,000", income: 15000, daily: "$125", days: 120 }
//     ]
//   }
// ];

// const money = (value) =>
//   "$" + Number(value).toLocaleString("en-US");

// export default function Plan() {
//   const [expanded, setExpanded] = useState({
//     Silver: true,
//     Gold: true,
//     Ruby: true,
//     Diamond: true
//   });

//   const togglePackage = (name) => {
//     setExpanded((prev) => ({
//       ...prev,
//       [name]: !prev[name]
//     }));
//   };

//   return (
//     <div className="new-team-plan">
//       <style>{`
//         .new-team-plan {
//           --cyan: #00d9ed;
//           --dark: #031923;
//           --text: #eafaff;
//           width: 100%;
//           padding: 14px;
//           border-radius: 16px;
//           color: var(--text);
//           background: linear-gradient(145deg,#031923,#062d3b,#03151e);
//           font-family: Inter,Arial,sans-serif;
//           box-sizing: border-box;
//         }

//         .new-team-plan * {
//           box-sizing: border-box;
//         }

//         .plan-hero {
//           text-align: center;
//           padding: 24px 12px;
//           margin-bottom: 16px;
//           border: 1px solid #00d9ed;
//           border-radius: 15px;
//           background: linear-gradient(120deg,#063348,#07516a,#062335);
//           box-shadow: 0 0 18px #00cbe955;
//         }

//         .plan-hero h2 {
//           margin: 0;
//           font-size: clamp(21px,4vw,32px);
//           font-weight: 1000;
//           color: white;
//           letter-spacing: 1px;
//         }

//         .plan-hero h2 span {
//           color: #ffd75c;
//         }

//         .plan-hero p {
//           margin: 9px 0 0;
//           color: #bcecf4;
//           font-size: 12px;
//         }

//         .package-overview {
//           display: grid;
//           grid-template-columns: repeat(4,minmax(0,1fr));
//           gap: 10px;
//           margin-bottom: 18px;
//         }

//         .overview-card {
//           min-width: 0;
//           text-align: center;
//           padding: 15px 7px;
//           border: 1px solid var(--package-color);
//           border-radius: 12px;
//           background: linear-gradient(160deg,#092c39,#041720);
//           box-shadow: 0 0 12px color-mix(in srgb,var(--package-color) 30%,transparent);
//         }

//         .overview-card svg {
//           color: var(--package-color);
//         }

//         .overview-card h3 {
//           margin: 8px 0 4px;
//           font-size: 13px;
//           font-weight: 950;
//           color: var(--package-color);
//         }

//         .overview-card strong {
//           display: block;
//           color: white;
//           font-size: 21px;
//           font-weight: 1000;
//         }

//         .overview-card small {
//           display: block;
//           margin-top: 6px;
//           color: #b7dce5;
//           font-size: 10px;
//           font-weight: 800;
//         }

//         .plan-package {
//           margin-bottom: 17px;
//           overflow: hidden;
//           border: 1px solid var(--package-color);
//           border-radius: 13px;
//           background: #041923;
//           box-shadow: 0 0 13px color-mix(in srgb,var(--package-color) 20%,transparent);
//         }

//         .package-header {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 12px;
//           width: 100%;
//           padding: 17px;
//           color: white;
//           text-align: left;
//           background: linear-gradient(110deg,#073a4c,#06232f);
//           border: 0;
//           cursor: pointer;
//         }

//         .package-header-left {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           min-width: 0;
//         }

//         .package-gem {
//           display: grid;
//           place-items: center;
//           width: 43px;
//           height: 43px;
//           flex-shrink: 0;
//           color: var(--package-color);
//           border: 1px solid var(--package-color);
//           border-radius: 12px;
//           background: #ffffff0b;
//         }

//         .package-header h3 {
//           margin: 0;
//           color: var(--package-color);
//           font-size: 18px;
//           font-weight: 1000;
//         }

//         .package-header small {
//           display: block;
//           margin-top: 5px;
//           color: #c0e5eb;
//           font-size: 11px;
//         }

//         .package-price {
//           color: white;
//           font-size: 22px;
//           font-weight: 1000;
//           white-space: nowrap;
//         }

//         .package-table-wrap {
//           width: 100%;
//           overflow-x: auto;
//         }

//         .package-table {
//           width: 100%;
//           min-width: 720px;
//           border-collapse: collapse;
//           text-align: center;
//         }

//         .package-table th {
//           padding: 13px 9px;
//           color: var(--package-color);
//           background: #0a3543;
//           border-bottom: 1px solid #176071;
//           font-size: 11px;
//           font-weight: 950;
//           white-space: nowrap;
//         }

//         .package-table td {
//           padding: 13px 9px;
//           color: #e8f9fc;
//           border-bottom: 1px solid #17404c;
//           font-size: 12px;
//           font-weight: 750;
//         }

//         .package-table tbody tr:nth-child(even) {
//           background: #ffffff08;
//         }

//         .level-number {
//           color: var(--package-color) !important;
//           font-size: 16px !important;
//           font-weight: 1000 !important;
//         }

//         .direct-requirement {
//           color: #ffe28a !important;
//         }

//         .team-income {
//           color: #ffda61 !important;
//           font-size: 15px !important;
//           font-weight: 1000 !important;
//         }

//         .daily-payout {
//           color: #5ee9f5 !important;
//           white-space: nowrap;
//         }

//         .package-total {
//           display: flex;
//           justify-content: space-between;
//           gap: 10px;
//           padding: 15px;
//           color: white;
//           background: #0b3542;
//           font-weight: 900;
//         }

//         .package-total strong {
//           color: #ffdc65;
//           font-size: 18px;
//         }

//         .plan-disclaimer {
//           margin-top: 16px;
//           padding: 13px;
//           border: 1px solid #816a32;
//           border-radius: 10px;
//           background: #3a3015;
//           color: #ffe8a5;
//           font-size: 11px;
//           line-height: 1.6;
//         }

//         .plan-footer {
//           margin-top: 15px;
//           color: #8bbbc6;
//           text-align: center;
//           font-size: 10px;
//         }

//         @media(max-width:650px) {
//           .package-overview {
//             grid-template-columns: repeat(2,minmax(0,1fr));
//           }

//           .overview-card strong {
//             font-size: 19px;
//           }

//           .package-header {
//             padding: 13px 10px;
//           }

//           .package-price {
//             font-size: 18px;
//           }

//           .package-header h3 {
//             font-size: 15px;
//           }
//         }
//       `}</style>

//       <div className="plan-hero">
//         <h2>
//           INTERNATIONAL <span>TEAM</span>
//         </h2>
//         <h2>INCOME PLAN</h2>
//         <p>Four Packages • 25 Levels • Team-Based Plan</p>
//       </div>

//       <div className="package-overview">
//         {packages.map((pkg) => (
//           <div
//             className="overview-card"
//             key={pkg.name}
//             style={{ "--package-color": getColor(pkg.color) }}
//           >
//             <Gem size={27} />
//             <h3>{pkg.name.toUpperCase()}</h3>
//             <strong>{money(pkg.amount)}</strong>
//             <small>
//               LEVEL {pkg.start}–{pkg.end}
//             </small>
//           </div>
//         ))}
//       </div>

//       {packages.map((pkg) => (
//         <section
//           className="plan-package"
//           key={pkg.name}
//           style={{ "--package-color": getColor(pkg.color) }}
//         >
//           <button
//             type="button"
//             className="package-header"
//             onClick={() => togglePackage(pkg.name)}
//             aria-expanded={!!expanded[pkg.name]}
//           >
//             <div className="package-header-left">
//               <div className="package-gem">
//                 <Gem size={25} />
//               </div>

//               <div>
//                 <h3>{pkg.name.toUpperCase()} PACKAGE</h3>
//                 <small>
//                   LEVEL {pkg.start} – {pkg.end}
//                   {" • "}
//                   {pkg.levels.length} Levels
//                 </small>
//               </div>
//             </div>

//             <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//               <span className="package-price">
//                 {money(pkg.amount)}
//               </span>
//               {expanded[pkg.name]
//                 ? <ChevronUp size={20} />
//                 : <ChevronDown size={20} />}
//             </div>
//           </button>

//           {expanded[pkg.name] && (
//             <>
//               <div className="package-table-wrap">
//                 <table className="package-table">
//                   <thead>
//                     <tr>
//                       <th>
//                         <Crown size={15} />
//                         <br />LEVEL
//                       </th>
//                       <th>
//                         <Users size={15} />
//                         <br />REQUIRED DIRECTS
//                       </th>
//                       <th>
//                         <Network size={15} />
//                         <br />TEAM
//                       </th>
//                       <th>
//                         <Wallet size={15} />
//                         <br />TEAM INCOME
//                       </th>
//                       <th>
//                         <CalendarDays size={15} />
//                         <br />DAILY PAYOUT
//                       </th>
//                     </tr>
//                   </thead>

//                   <tbody>
//                     {pkg.levels.map((row) => (
//                       <tr key={row.level}>
//                         <td className="level-number">
//                           {row.level}
//                         </td>
//                         <td className="direct-requirement">
//                           {row.directs}
//                         </td>
//                         <td>{row.team}</td>
//                         <td className="team-income">
//                           {money(row.income)}
//                         </td>
//                         <td className="daily-payout">
//                           {row.daily} × {row.days} Days
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               <div className="package-total">
//                 <span>
//                   {pkg.name} Package Total Team Income
//                 </span>
//                 <strong>{money(pkg.total)}</strong>
//               </div>
//             </>
//           )}
//         </section>
//       ))}

      
//       <div className="plan-footer">
//         INTERNATIONAL TEAM • 25 LEVEL PACKAGE PLAN
//       </div>
//     </div>
//   );
// }

// function getColor(color) {
//   const colors = {
//     silver: "#dce9f2",
//     gold: "#ffd04d",
//     ruby: "#ff536d",
//     diamond: "#36d9ff"
//   };

//   return colors[color] || "#00d9ed";
// }



import React, { useState } from "react";
import {
  Gem,
  ChevronDown,
  ChevronUp,
  Users,
  Network,
  Wallet,
  CalendarDays,
  Crown
} from "lucide-react";

const packages = [
  {
    name: "Silver",
    amount: 15,
    start: 1,
    end: 7,
    total: 1069,
    color: "silver",
    levels: [
      { level: 1, directs: "0", team: "8", income: 10, daily: "$0.5", days: 20 },
      { level: 2, directs: "0", team: "+15", income: 18, daily: "$0.9", days: 20 },
      { level: 3, directs: "1 Direct ($15)", team: "+30", income: 36, daily: "$1.2", days: 30 },
      { level: 4, directs: "1 Direct ($15)", team: "+70", income: 50, daily: "$1.5", days: 40 },
      { level: 5, directs: "2 Directs ($15)", team: "+150", income: 125, daily: "$2.5", days: 50 },
      { level: 6, directs: "2 Directs ($15)", team: "+350", income: 260, daily: "$5", days: 52 },
      { level: 7, directs: "3 Directs ($15)", team: "+800", income: 560, daily: "$8", days: 70 }
    ]
  },
  {
    name: "Gold",
    amount: 35,
    start: 8,
    end: 12,
    total: 10000,
    color: "gold",
    levels: [
      { level: 8, directs: "2 Directs ($35)", team: "+1,500", income: 1000, daily: "$12.5", days: 80 },
      { level: 9, directs: "3 Directs ($35)", team: "+2,500", income: 1500, daily: "$16.66", days: 90 },
      { level: 10, directs: "3 Directs ($35)", team: "+3,000", income: 2000, daily: "$20", days: 100 },
      { level: 11, directs: "4 Directs ($35)", team: "+4,000", income: 2500, daily: "$25", days: 100 },
      { level: 12, directs: "4 Directs ($35)", team: "+5,000", income: 3000, daily: "$30", days: 100 }
    ]
  },
  {
    name: "Ruby",
    amount: 75,
    start: 13,
    end: 17,
    total: 25000,
    color: "ruby",
    levels: [
      { level: 13, directs: "2 Directs ($75)", team: "+6,000", income: 4000, daily: "$33.33", days: 120 },
      { level: 14, directs: "3 Directs ($75)", team: "+7,000", income: 4500, daily: "$37.5", days: 120 },
      { level: 15, directs: "3 Directs ($75)", team: "+8,000", income: 5000, daily: "$41.66", days: 120 },
      { level: 16, directs: "4 Directs ($75)", team: "+9,000", income: 5500, daily: "$45.83", days: 120 },
      { level: 17, directs: "4 Directs ($75)", team: "+10,000", income: 6000, daily: "$50", days: 120 }
    ]
  },
  {
    name: "Diamond",
    amount: 200,
    start: 18,
    end: 25,
    total: 85200,
    color: "diamond",
    levels: [
      { level: 18, directs: "2 Directs ($200)", team: "+11,000", income: 7000, daily: "$60", days: 120 },
      { level: 19, directs: "4 Directs ($200)", team: "+12,000", income: 8000, daily: "$66.66", days: 120 },
      { level: 20, directs: "5 Directs ($200)", team: "+13,000", income: 9000, daily: "$75", days: 120 },
      { level: 21, directs: "5 Directs ($200)", team: "+14,000", income: 10000, daily: "$83.33", days: 120 },
      { level: 22, directs: "5 Directs ($200)", team: "+15,000", income: 11000, daily: "$91.66", days: 120 },
      { level: 23, directs: "6 Directs ($200)", team: "+16,000", income: 12000, daily: "$100", days: 120 },
      { level: 24, directs: "6 Directs ($200)", team: "+17,000", income: 13000, daily: "$108.33", days: 120 },
      { level: 25, directs: "6 Directs ($200)", team: "+20,000", income: 15000, daily: "$125", days: 120 }
    ]
  }
];

const money = (value) =>
  "$" + Number(value).toLocaleString("en-US");

export default function Plan() {
  const [expanded, setExpanded] = useState({
    Silver: true,
    Gold: true,
    Ruby: true,
    Diamond: true
  });

  const togglePackage = (name) => {
    setExpanded((prev) => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  return (
    <div className="new-team-plan">
      <style>{`

        .new-team-plan{
          --navy:#082E70;--blue:#0D4A9B;--gold:#D6A51D;--ink:#102A56;
          width:100%;padding:clamp(12px,2vw,22px);border-radius:22px;
          color:var(--ink);background:linear-gradient(135deg,#F8FBFF 0%,#EAF2FF 55%,#FFFDF7 100%);
          font-family:Inter,ui-sans-serif,Arial,sans-serif;box-sizing:border-box;
        }
        .new-team-plan *{box-sizing:border-box}
        .plan-hero{
          position:relative;isolation:isolate;overflow:hidden;text-align:center;
          padding:clamp(25px,4vw,42px) 18px;margin-bottom:18px;
          border:1px solid var(--gold);border-radius:22px;
          background:linear-gradient(120deg,#082E70 0%,#1454A6 56%,#082B67 100%);
          box-shadow:0 16px 38px #0D3B8220;
        }
        .plan-hero:before,.plan-hero:after{
          content:"";position:absolute;z-index:-1;border:1px solid #F4D46A55;
          width:230px;height:230px;border-radius:50%;top:-160px;left:-70px;
          box-shadow:0 0 0 20px #F4D46A0D,0 0 0 42px #F4D46A08;
        }
        .plan-hero:after{left:auto;right:-85px;top:auto;bottom:-175px}
        .plan-hero h2{margin:0;color:#fff;font-size:clamp(21px,4vw,34px);font-weight:950;letter-spacing:.7px;line-height:1.2}
        .plan-hero h2 span{color:#F4D46A}
        .plan-hero p{margin:11px 0 0;color:#EAF1FF;font-size:12px;font-weight:650;letter-spacing:.3px}
        .package-overview{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px;margin:0 0 22px}
        .overview-card{
          min-width:0;position:relative;overflow:hidden;text-align:center;padding:17px 9px 15px;
          border:1px solid var(--package-color);border-radius:17px;
          background:linear-gradient(160deg,#fff 0%,#F2F7FF 100%);
          box-shadow:0 8px 22px #0D3B8210;transition:transform .2s ease,box-shadow .2s ease;
        }
        .overview-card:after{content:"";position:absolute;left:12%;right:12%;bottom:0;height:3px;border-radius:9px 9px 0 0;background:var(--package-color)}
        .overview-card:hover{transform:translateY(-3px);box-shadow:0 13px 26px #0D3B8218}
        .overview-card svg{color:var(--package-color)}
        .overview-card h3{margin:8px 0 4px;font-size:13px;font-weight:950;color:var(--ink);letter-spacing:.5px}
        .overview-card strong{display:block;color:var(--navy);font-size:clamp(19px,2.2vw,25px);font-weight:1000}
        .overview-card small{display:block;margin-top:6px;color:#607493;font-size:10px;font-weight:850;letter-spacing:.45px}
        .plan-package{
          margin-bottom:16px;overflow:hidden;border:1px solid var(--package-color);
          border-radius:18px;background:#fff;box-shadow:0 9px 25px #0D3B8210;
        }
        .package-header{
          display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;
          padding:17px 19px;color:var(--ink);text-align:left;
          background:linear-gradient(105deg,#fff 0%,#F1F6FF 100%);
          border:0;border-bottom:1px solid #D8E3F3;cursor:pointer;transition:background .2s ease;
        }
        .package-header:hover{background:linear-gradient(105deg,#FFFDF5,#EAF2FF)}
        .package-header-left{display:flex;align-items:center;gap:13px;min-width:0}
        .package-gem{
          display:grid;place-items:center;width:47px;height:47px;flex-shrink:0;
          color:var(--package-color);border:1px solid var(--package-color);border-radius:14px;
          background:linear-gradient(145deg,#fff,#EAF1FC);box-shadow:inset 0 1px #fff;
        }
        .package-header h3{margin:0;color:var(--ink);font-size:17px;font-weight:1000;letter-spacing:.4px}
        .package-header small{display:block;margin-top:5px;color:#607493;font-size:10px;font-weight:750}
        .package-price{color:var(--navy);font-size:clamp(18px,2vw,23px);font-weight:1000;white-space:nowrap}
        .package-header > div:last-child > svg{color:var(--blue)}
        .package-table-wrap{width:100%;overflow-x:auto;background:#fff;scrollbar-width:thin;scrollbar-color:#D6A51D #EAF1FC}
        .package-table{width:100%;min-width:700px;border-collapse:collapse;text-align:center}
        .package-table th{
          padding:13px 9px;color:#fff;background:linear-gradient(105deg,#0B3478,#1454A6);
          border-bottom:2px solid var(--package-color);font-size:10px;font-weight:950;white-space:nowrap;
        }
        .package-table th svg{display:inline-block;vertical-align:middle;color:#F4D46A}
        .package-table td{padding:13px 9px;color:#334D73;border-bottom:1px solid #E1EAF6;font-size:12px;font-weight:750}
        .package-table tbody tr:nth-child(even){background:#F5F8FE}
        .package-table tbody tr:hover{background:#FFF9E8}
        .level-number{color:var(--package-color)!important;font-size:16px!important;font-weight:1000!important}
        .direct-requirement{color:#173D78!important}
        .team-income{color:#0D4A9B!important;font-size:15px!important;font-weight:1000!important}
        .daily-payout{color:#8A6500!important;white-space:nowrap}
        .package-total{
          display:flex;justify-content:space-between;align-items:center;gap:10px;padding:15px 18px;
          color:#173D78;background:linear-gradient(100deg,#F4F8FF,#FFF9E8);font-weight:900;
          border-top:1px solid #D8E3F3;font-size:12px;
        }
        .package-total strong{color:#0D4A9B;font-size:19px;font-weight:1000}
        .plan-footer{margin-top:18px;padding:13px;color:#607493;text-align:center;font-size:10px;font-weight:850;letter-spacing:.8px}
        @media(max-width:760px){.package-overview{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}
        @media(max-width:520px){
          .new-team-plan{padding:9px;border-radius:16px}
          .plan-hero{padding:24px 12px;border-radius:17px}
          .plan-hero p{font-size:10px;line-height:1.6}
          .overview-card{padding:14px 7px;border-radius:14px}
          .overview-card strong{font-size:20px}
          .package-header{padding:13px 11px}
          .package-gem{width:39px;height:39px;border-radius:11px}
          .package-header h3{font-size:13px}
          .package-header small{font-size:9px}
          .package-price{font-size:17px}
          .package-total{padding:13px 11px;font-size:10px}
          .package-total strong{font-size:17px}
        }
        @media(prefers-reduced-motion:reduce){.overview-card,.package-header{transition:none}}

      `}</style>

      <div className="plan-hero">
        <h2>
          ONPASSIVE <span>GLOBAL</span>
        </h2>
        <h2>PARTICIPATION PACKAGE STRUCTURE</h2>
        <p>FOUR PACKAGES • 25 GLOBAL LEVELS</p>
      </div>

      <div className="package-overview">
        {packages.map((pkg) => (
          <div
            className="overview-card"
            key={pkg.name}
            style={{ "--package-color": getColor(pkg.color) }}
          >
            <Gem size={27} />
            <h3>{pkg.name.toUpperCase()}</h3>
            <strong>{money(pkg.amount)}</strong>
            <small>
              LEVEL {pkg.start}–{pkg.end}
            </small>
          </div>
        ))}
      </div>

      {packages.map((pkg) => (
        <section
          className="plan-package"
          key={pkg.name}
          style={{ "--package-color": getColor(pkg.color) }}
        >
          <button
            type="button"
            className="package-header"
            onClick={() => togglePackage(pkg.name)}
            aria-expanded={!!expanded[pkg.name]}
          >
            <div className="package-header-left">
              <div className="package-gem">
                <Gem size={25} />
              </div>

              <div>
                <h3>{pkg.name.toUpperCase()} PACKAGE</h3>
                <small>
                  LEVEL {pkg.start} – {pkg.end}
                  {" • "}
                  {pkg.levels.length} Levels
                </small>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span className="package-price">
                {money(pkg.amount)}
              </span>
              {expanded[pkg.name]
                ? <ChevronUp size={20} />
                : <ChevronDown size={20} />}
            </div>
          </button>

          {expanded[pkg.name] && (
            <>
              <div className="package-table-wrap">
                <table className="package-table">
                  <thead>
                    <tr>
                      <th>
                        <Crown size={15} />
                        <br />LEVEL
                      </th>
                      <th>
                        <Users size={15} />
                        <br />REQUIRED DIRECTS
                      </th>
                      <th>
                        <Network size={15} />
                        <br />TEAM
                      </th>
                      <th>
                        <Wallet size={15} />
                        <br />TEAM INCOME
                      </th>
                      <th>
                        <CalendarDays size={15} />
                        <br />DAILY PAYOUT
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {pkg.levels.map((row) => (
                      <tr key={row.level}>
                        <td className="level-number">
                          {row.level}
                        </td>
                        <td className="direct-requirement">
                          {row.directs}
                        </td>
                        <td>{row.team}</td>
                        <td className="team-income">
                          {money(row.income)}
                        </td>
                        <td className="daily-payout">
                          {row.daily} × {row.days} Days
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="package-total">
                <span>
                  {pkg.name} Package Total Team Income
                </span>
                <strong>{money(pkg.total)}</strong>
              </div>
            </>
          )}
        </section>
      ))}

      
      <div className="plan-footer">
        ONPASSIVE GLOBAL • 25 LEVEL PACKAGE STRUCTURE
      </div>
    </div>
  );
}

function getColor(color) {
  const colors = {
    silver: "#dce9f2",
    gold: "#ffd04d",
    ruby: "#ff536d",
    diamond: "#36d9ff"
  };

  return colors[color] || "#00d9ed";
}
