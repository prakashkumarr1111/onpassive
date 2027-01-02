 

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
            Total Global Members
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
