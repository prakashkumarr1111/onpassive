
import React from "react";
import { Sparkles } from "lucide-react";

const NewYearPopup = () => {
  return (
    <section className="w-full mb-5">
      <div className="relative isolate overflow-hidden rounded-2xl sm:rounded-[24px] border border-[#D6A51D]/50 bg-gradient-to-br from-[#082E70] via-[#0D4A9B] to-[#171B46] px-4 py-5 sm:px-7 sm:py-6 shadow-[0_12px_30px_rgba(8,46,112,0.16)]">

        {/* Decorative circles */}
        <div className="pointer-events-none absolute -right-10 -top-16 h-36 w-36 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-4 -top-9 h-24 w-24 rounded-full border border-[#F4D46A]/25" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 h-32 w-32 rounded-full bg-[#D6A51D]/10 blur-2xl" />

        <div className="relative flex items-center gap-4 sm:gap-7">

          {/* Year */}
          <div className="shrink-0 border-r border-[#F4D46A]/40 pr-4 sm:pr-7">
            <p className="mb-2 text-[9px] font-black tracking-[2px] text-[#F4D46A] sm:text-xs">
              ✦ HAPPY NEW YEAR
            </p>

            <h2 className="text-4xl font-black leading-none tracking-tight text-[#FFE58A] sm:text-6xl">
              2027
            </h2>
          </div>

          {/* Message */}
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex items-center gap-2">
              <Sparkles size={17} className="shrink-0 text-[#F4D46A]" />
              <h3 className="text-sm font-extrabold text-white sm:text-xl">
                New Beginnings!
              </h3>
            </div>

            <p className="text-[11px] leading-relaxed text-blue-100 sm:text-sm">
              Wishing you happiness, prosperity and success.
              May 2027 bring new opportunities and beautiful achievements!
            </p>

            <p className="mt-2 text-[10px] font-extrabold tracking-wide text-cyan-300 sm:text-xs">
              ✨ LET'S MAKE 2027 AMAZING!
            </p>
          </div>

        </div>

        <div className="relative mt-4 h-px w-full bg-gradient-to-r from-[#F4D46A]/70 via-white/20 to-transparent" />
      </div>
    </section>
  );
};

export default NewYearPopup;
