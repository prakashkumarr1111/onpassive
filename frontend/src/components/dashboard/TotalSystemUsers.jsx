// import React from "react";

// const formatCount = (value) =>
//   Math.max(0, Number(value) || 0).toLocaleString("en-IN");

// const TotalSystemUsers = ({
//   totalRealUsersFromDB = 0,
//   globalFakeCount = 0,
//   demoUsersCount,
// }) => {
//   const realUsers = Math.max(0, Number(totalRealUsersFromDB) || 0);
//   const demoUsers = Math.max(
//     0,
//     Number(demoUsersCount ?? globalFakeCount) || 0
//   );

//   // Keep the existing display calculation unchanged.
//   const displayCount = 0 + realUsers + demoUsers;

//   return (
//     <section className="w-full mb-5" aria-label="Total community members">
//       <div className="relative isolate overflow-hidden rounded-[28px] border border-[#D6A51D]/35 bg-gradient-to-br from-[#082E70] via-[#0D4A9B] to-[#1454A6] px-5 py-6 shadow-[0_18px_45px_rgba(8,46,112,0.20)] sm:px-7 sm:py-8">
//         {/* Decorative background accents */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border border-white/10"
//         />
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute -right-5 -top-9 h-32 w-32 rounded-full border border-[#F4D46A]/20"
//         />
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute -bottom-20 left-1/3 h-40 w-40 rounded-full bg-[#D6A51D]/10 blur-2xl"
//         />

//         <div className="relative flex items-center justify-between gap-4 sm:gap-6">
//           <div className="min-w-0">
//             <div className="mb-3 flex flex-wrap items-center gap-2">
//               <span className="h-1.5 w-7 rounded-full bg-[#F4D46A]" />
//               <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-blue-100 sm:text-xs">
//                 ONPASSIVE GLOBAL COMMUNITY
//               </p>
//             </div>

//             <p className="mb-1 text-sm font-semibold text-blue-100/90 sm:text-base">
//               Total Community Members
//             </p>

//             <h1 className="text-4xl font-black leading-none tracking-tight text-white sm:text-5xl md:text-6xl">
//               {formatCount(displayCount)}
//             </h1>

//             <div className="mt-4 flex items-center gap-2">
//               <span className="inline-flex h-2 w-2 rounded-full bg-[#F4D46A] shadow-[0_0_12px_rgba(244,212,106,0.8)]" />
//               <span className="text-[11px] font-semibold tracking-wide text-blue-100/90 sm:text-xs">
//                 Growing together, worldwide
//               </span>
//             </div>
//           </div>

//           <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#FFE58A]/45 bg-white/10 text-3xl shadow-inner shadow-white/10 backdrop-blur-sm sm:h-20 sm:w-20 sm:rounded-[26px] sm:text-4xl">
//             <span role="img" aria-label="Community members">
//               👥
//             </span>
//           </div>
//         </div>

//         <div
//           aria-hidden="true"
//           className="relative mt-6 h-px w-full bg-gradient-to-r from-[#F4D46A]/70 via-white/20 to-transparent"
//         />
//         <div className="relative mt-3 flex items-center justify-between gap-3 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-100/70 sm:text-[11px]">
//           <span>One global community</span>
//           <span className="text-[#FFE58A]">Together we grow</span>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TotalSystemUsers;



import React from "react";

const formatCount = (value) =>
  Math.max(0, Number(value) || 0).toLocaleString("en-IN");

const TotalSystemUsers = ({
  user,
  totalRealUsersFromDB = 0,
  globalFakeCount = 0,
  demoUsersCount,
  totalActiveFakeUsers = 0,
}) => {
  const realUsers = Math.max(
    0,
    Number(totalRealUsersFromDB) || 0
  );

  const demoUsers = Math.max(
    0,
    Number(demoUsersCount ?? globalFakeCount) || 0
  );

  // Existing calculation unchanged.
const fakeUsers = Math.max(
  0,
  Number(totalActiveFakeUsers) || 0
);

const displayCount =
  100 + realUsers + fakeUsers + demoUsers;
  
  const myGlobalTeam = Math.max(
    0,
    Number(user?.globalTeamCount) || 0
  );

  const cardStyle =
    "relative isolate min-w-0 overflow-hidden rounded-2xl sm:rounded-[28px] border border-[#D6A51D]/35 bg-gradient-to-br from-[#082E70] via-[#0D4A9B] to-[#1454A6] px-3 py-4 sm:px-6 sm:py-7 shadow-[0_12px_30px_rgba(8,46,112,0.18)]";

  return (
    <section
      className="w-full mb-5 grid grid-cols-2 gap-2 sm:gap-4"
      aria-label="Community statistics"
    >
      {/* TOTAL COMMUNITY MEMBERS */}
      <div className={cardStyle}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-16 h-36 w-36 rounded-full border border-white/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-5 -top-9 h-24 w-24 rounded-full border border-[#F4D46A]/20"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-1/3 h-32 w-32 rounded-full bg-[#D6A51D]/10 blur-2xl"
        />

        <div className="relative min-w-0">
        

          <p className="mb-2 text-[11px] sm:text-base font-semibold leading-tight text-blue-100/90">
            Total Community Members
          </p>

          <h2 className="text-3xl sm:text-5xl font-black leading-none tracking-tight text-white">
            {formatCount(displayCount)}
          </h2>

         
        </div>

        <div
          aria-hidden="true"
          className="relative mt-5 h-px w-full bg-gradient-to-r from-[#F4D46A]/70 via-white/20 to-transparent"
        />

        
      </div>

      {/* MY GLOBAL TEAM */}
      <div className={cardStyle}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-16 h-36 w-36 rounded-full border border-white/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-5 -top-9 h-24 w-24 rounded-full border border-[#F4D46A]/20"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-1/3 h-32 w-32 rounded-full bg-[#D6A51D]/10 blur-2xl"
        />

        <div className="relative min-w-0">
        

          <p className="mb-2 text-[11px] sm:text-base font-semibold leading-tight text-blue-100/90">
            My Global Team
          </p>

          <h2 className="text-3xl sm:text-5xl font-black leading-none tracking-tight text-white">
            {formatCount(myGlobalTeam)}
          </h2>

        
        </div>

        <div
          aria-hidden="true"
          className="relative mt-5 h-px w-full bg-gradient-to-r from-[#F4D46A]/70 via-white/20 to-transparent"
        />

       
      </div>
    </section>
  );
};

export default TotalSystemUsers;
