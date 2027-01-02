
import React, { useEffect, useState } from "react";
import api from "../../api/axios";

const formatCount = (value) =>
  Math.max(0, Number(value) || 0).toLocaleString("en-IN");

const formatAmount = (value) =>
  Number(value || 0).toLocaleString("en-IN");

const JoinBaseline = () => {
  const [baseline, setBaseline] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notEligible, setNotEligible] = useState(false);

  useEffect(() => {
    const fetchBaseline = async () => {
      try {
        setLoading(true);
        setError("");
        setNotEligible(false);

        const response = await api.get("/community/join-baseline");

        if (response.data?.success) {
          setBaseline(response.data.data);
        } else {
          setError("Baseline data not available.");
          setBaseline(null);
        }
      } catch (err) {
        console.error(
          "Join Baseline Fetch Error:",
          err.response?.data || err.message
        );

        if (err.response?.status === 403) {
          setNotEligible(true);
          setBaseline(null);
          return;
        }

        setError(
          err.response?.data?.message ||
          "Unable to load baseline data."
        );

        setBaseline(null);
      } finally {
        setLoading(false);
      }
    };

    fetchBaseline();
  }, []);

  if (notEligible) {
    return null;
  }

  const infoCard =
    "w-full rounded-2xl border border-[#D6A51D]/30 bg-gradient-to-br from-[#082E70] via-[#0D4A9B] to-[#1454A6] p-5 sm:p-7 shadow-lg";

  return (
    <div className="w-full bg-transparent px-1 py-2">
      <div className="mx-auto w-full max-w-3xl">

        {/* HEADING */}
        <div className="mb-7 text-center">
        </div>

        {/* LOADING */}
        {loading && (
          <div className="py-8 text-center">
            <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700" />

            <p className="mt-4 text-sm font-medium text-slate-500">
              Loading your baseline...
            </p>
          </div>
        )}

        {/* ERROR */}
        {!loading && !notEligible && error && (
          <div className="rounded-2xl border border-red-200 bg-white p-6 text-center">
            <p className="font-bold text-red-600">
              Baseline Not Found
            </p>

            <p className="mt-2 text-sm text-slate-600">
              {error}
            </p>
          </div>
        )}

        {/* BASELINE CARD */}
        {!loading && !error && baseline && (
          <div className={infoCard}>

            <p className="text-sm font-semibold text-blue-100 sm:text-base">
              When You Joined, Total Global Members Were
            </p>

            <h2 className="mt-3 text-5xl font-black text-white sm:text-6xl">
              {formatCount(baseline.baselineCount)}
            </h2>

            {/* ACTIVE PACKAGE */}
            {baseline.activePackage && (
              <div className="mt-5 border-t border-white/20 pt-4">

                <p className="text-xs font-semibold uppercase tracking-wider text-blue-100">
                  Your Active Package
                </p>

                <p className="mt-2 text-xl font-black text-white">
                  {baseline.activePackage.packageName}
                </p>

                <p className="mt-1 text-sm font-semibold text-blue-100">
                  Package Amount: $
                  {formatAmount(
                    baseline.activePackage.packageAmount
                  )}
                </p>

              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
};

export default JoinBaseline;
