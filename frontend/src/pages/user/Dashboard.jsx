import React, { useEffect, useState, useRef } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import {
  Orbit,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  Activity,
  Crown,
  UsersRound,
  Wallet,
  CircleUserRound,
  ChevronRight,
  ChartNoAxesCombined,
  Gift,
  Fingerprint,
} from "lucide-react";

import IncomeSummary from "../../components/dashboard/IncomeSummary";
import TotalSystemUsers from "../../components/dashboard/TotalSystemUsers";
import RoyaltyProgress from "../../components/dashboard/RoyaltyProgress";
import ReferralLink from "../../components/dashboard/ReferralLink";
import DailyROIPlan from "../../components/dashboard/DailyROI";
import SpinnerOverlay from "../../components/common/SpinnerOverlay";
import SuccessModal from "../../components/modals/SuccessModal";
import TelegramPopup from "../../components/TelegramPopup";
import NewYearPopup from "../../components/NewYearPopup";
 import AllWithdrawals from "./AllWithdrawals";

//  import QuickActions from "../../components/dashboard/QuickActions";

const Dashboard = ({ setModalState }) => {
  const { user, token, setUser, logout } = useAuth();

  const [walletRefreshKey, setWalletRefreshKey] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showYearEndingOffer, setShowYearEndingOffer] = useState(false);

  const [totalRealUsers, setTotalRealUsers] = useState(0);
  const [globalFakeCount, setGlobalFakeCount] = useState(0);
  const [activeDownlineCount, setActiveDownlineCount] = useState(0);
  const [totalActiveFakeUsers, setTotalActiveFakeUsers] = useState(0);
  const [latestGlobalUsers, setLatestGlobalUsers] = useState([]);

  const [income, setIncome] = useState({
    directIncome: 0,
    levelIncome: 0,
    dailyIncome: 0,
    spinIncome: 0,
    availableSpins: 0,
  });

  const [successModal, setSuccessModal] = useState({
    isOpen: false,
    userId: "",
    amount: 0,
  });

  const hasFetched = useRef(false);

  // Existing dashboard data flow and API endpoints are retained.
  const fetchUserData = async () => {
    if (!token || !user?.userId) return;

    const cacheKey = `dash_cache_${user.userId}`;
    const cachedData = localStorage.getItem(cacheKey);

    if (cachedData) {
      try {
        const parsedData = JSON.parse(cachedData);
        setActiveDownlineCount(parsedData.activeDownlineCount || 0);
        setIncome(parsedData.income || income);
        setLatestGlobalUsers(parsedData.latestGlobalUsers || []);
      } catch (error) {
        // Ignore invalid cached data.
      }
    } else {
      setLoading(true);
    }

    try {
      const [userRes, incomeRes] = await Promise.all([
        api.get(`/user/${user.userId}?t=${Date.now()}`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        api.get(`/wallet/${user.userId}?t=${Date.now()}`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      setUser(userRes.data.user);
      setActiveDownlineCount(incomeRes.data.activeDownlineCount || 0);

      const newIncome = {
        directIncome: incomeRes.data.directIncome || 0,
        levelIncome: incomeRes.data.levelIncome || 0,
        dailyIncome: incomeRes.data.planIncome || 0,
        spinIncome: incomeRes.data.spinIncome || 0,
        rewardIncome: incomeRes.data.rewardIncome || 0,
        totalDirectIncome: incomeRes.data.income?.totalDirectIncome || 0,
        totalLevelIncome: incomeRes.data.income?.totalLevelIncome || 0,
        totalRewardIncome: incomeRes.data.income?.totalRewardIncome || 0,
        totalSpinIncome: incomeRes.data.income?.totalSpinIncome || 0,
        fastTrackIncome:
          incomeRes.data.fastTrackIncome ||
          incomeRes.data.income?.fastTrackIncome ||
          0,
        totalFastTrackIncome:
          incomeRes.data.totalFastTrackIncome ||
          incomeRes.data.income?.totalFastTrackIncome ||
          0,
      };

      setIncome(newIncome);

      let newGlobalUsers = latestGlobalUsers;
      try {
        const globalRes = await api.get("/community/global-list");
        if (globalRes.data.success) {
          newGlobalUsers = globalRes.data.data.slice(0, 5);
          setLatestGlobalUsers(newGlobalUsers);
        }
      } catch (globalErr) {
        // Global community list is optional.
      }

      localStorage.setItem(
        cacheKey,
        JSON.stringify({
          totalRealUsers: userRes.data.totalRealUsers || 0,
          globalFakeCount: userRes.data.globalFakeCount || 0,
          activeDownlineCount: incomeRes.data.activeDownlineCount || 0,
          income: newIncome,
          latestGlobalUsers: newGlobalUsers,
        })
      );
    } catch (err) {
      if (err?.response?.status === 401) logout();
    } finally {
      setLoading(false);
    }
  };

  const fetchCommunityStats = async () => {
    if (!token) return;

    try {
      const response = await api.get("/community/stats", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data?.success) {
        const stats = response.data.data;
       setTotalRealUsers(Number(stats.totalRealUsers) || 0);
setTotalActiveFakeUsers(Number(stats.totalActiveFakeUsers) || 0);
setGlobalFakeCount(Number(stats.demoUsers) || 0);
setActiveDownlineCount(Number(stats.activeDownline) || 0);
      }
    } catch (error) {
      console.error(
        "Community statistics error:",
        error.response?.data || error.message
      );
    }
  };

  
useEffect(() => {
  if (!token || !user?.userId) return;

  // Dashboard open hote hi fresh count
  fetchCommunityStats();

  // Har 5 seconds mein automatic refresh
  const interval = setInterval(() => {
    fetchCommunityStats();
  }, 5000);

  return () => clearInterval(interval);
}, [token, user?.userId]);


  useEffect(() => {
    if (user?.userId) hasFetched.current = false;
  }, [user?.userId]);

  useEffect(() => {
    if (!hasFetched.current && token && user?.userId) {
      hasFetched.current = true;
      fetchUserData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.userId, token]);

  // Preserve the existing offer state behavior.
  useEffect(() => {
    if (user?.userId) setShowYearEndingOffer(true);
  }, [user?.userId]);

  const closeYearEndingOffer = () => setShowYearEndingOffer(false);

  const handleTopUpSuccess = async (amount = 0, userId = "") => {
    await fetchUserData();
    setWalletRefreshKey((prev) => prev + 1);
    if (amount > 0) setSuccessModal({ isOpen: true, userId, amount });
  };

  const claimDailyROI = async (dayIndex) => {
    try {
      setLoading(true);
      await api.put(
        `/user/claim-daily/${user.userId}`,
        { dayIndex },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      await handleTopUpSuccess();
    } catch (err) {
      // API error is handled without console output.
    } finally {
      setLoading(false);
    }
  };

  if (!user || !token) return <SpinnerOverlay />;

  const displayName = user.name || user.username || "Member";
  const referralLink = `${window.location.origin}/register?ref=${user.userId}`;
  const firstName = displayName.trim().split(/\s+/)[0];

  return (
    <main className="portal-dashboard">
      <style>{`
        .portal-dashboard {
          --pd-bg:#F4F8FF;
          --pd-panel:#FFFFFF;
          --pd-raised:#EAF1FC;
          --pd-border:rgba(13,74,155,.14);
          --pd-gold:#D6A51D;
          --pd-gold-bright:#F4D46A;
          --pd-text:#102A56;
          --pd-muted:#607493;
          min-height: 100vh;
          width: 100%;
          overflow-x: clip;
          padding: 22px clamp(12px,2.1vw,28px) 58px;
          color: var(--pd-text);
          background:
            radial-gradient(ellipse at 85% 0%,rgba(194,169,143,.075),transparent 30%),
            radial-gradient(ellipse at 0% 32%,rgba(113,81,57,.08),transparent 27%),
            var(--pd-bg);
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }
        .portal-dashboard * { box-sizing: border-box; }
        .pd-container { width: 100%; max-width: 1420px; margin: 0 auto; min-width: 0; }
        .pd-topline {
          display:flex; align-items:center; justify-content:space-between; gap:14px;
          margin-bottom:20px; min-width:0;
        }
        .pd-brand { display:flex; align-items:center; gap:11px; min-width:0; }
        .pd-brand-icon {
          display:grid; place-items:center; width:42px; height:42px; flex:0 0 42px;
          color:#082E70; border-radius:14px;
          background:linear-gradient(145deg,#F4D46A,#D6A51D 60%,#0D3B82);
          box-shadow:0 8px 24px rgba(0,0,0,.28),inset 0 1px rgba(255,255,255,.35);
        }
        .pd-brand-name { color:#102A56; font-size:15px; font-weight:950; letter-spacing:1.15px; line-height:1.1; }
        .pd-brand-name span { color:var(--pd-gold); }
        .pd-brand-caption { margin-top:4px; color:#607493; font-size:8px; font-weight:850; letter-spacing:1.7px; text-transform:uppercase; }
        .pd-secure-pill {
          display:flex; align-items:center; gap:7px; padding:8px 12px;
          border:1px solid var(--pd-border); border-radius:999px;
          background:rgba(194,169,143,.055); color:#EAF1FF;
          font-size:9px; font-weight:850; letter-spacing:.65px; white-space:nowrap;
        }
        .pd-secure-pill svg { color:#F4D46A; }
        .pd-hero {
          position:relative; isolation:isolate; overflow:hidden;
          display:grid; grid-template-columns:minmax(0,1.25fr) minmax(250px,.75fr);
          gap:18px; align-items:stretch; margin-bottom:20px;
        }
        .pd-welcome {
          position:relative; overflow:hidden; min-width:0; padding:clamp(20px,3vw,34px);
          border:1px solid rgba(194,169,143,.2); border-radius:22px;
          background:
            radial-gradient(circle at 88% 8%,rgba(224,205,185,.15),transparent 29%),
            linear-gradient(125deg,#EAF1FC 0%,#FFFFFF 58%,#1f1a16 100%);
          box-shadow:0 18px 48px rgba(0,0,0,.19);
        }
        .pd-welcome::before,.pd-welcome::after {
          content:"";position:absolute;z-index:-1;border:1px solid rgba(194,169,143,.14);border-radius:50%;
          width:210px;height:210px;right:-65px;top:-130px;box-shadow:0 0 0 18px rgba(194,169,143,.025),0 0 0 38px rgba(194,169,143,.018);
        }
        .pd-welcome::after { width:130px;height:130px;right:20px;top:-95px;box-shadow:none;border-color:rgba(194,169,143,.1); }
        .pd-eyebrow { display:flex;align-items:center;gap:7px;color:#c6ab91;font-size:9px;font-weight:900;letter-spacing:1.7px;text-transform:uppercase; }
        .pd-welcome h1 { margin:15px 0 8px;color:#FFFFFF;font-size:clamp(24px,3vw,37px);font-weight:850;letter-spacing:-1.2px;line-height:1.12; }
        .pd-welcome h1 span { color:#F4D46A; }
        .pd-welcome p { max-width:560px;margin:0;color:#E2ECFF;font-size:12px;line-height:1.75; }
        .pd-hero-meta { display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-top:22px; }
        .pd-meta-chip { display:inline-flex;align-items:center;gap:7px;padding:8px 10px;border:1px solid rgba(194,169,143,.13);border-radius:10px;background:rgba(0,0,0,.15);color:#173D78;font-size:9px;font-weight:800; }
        .pd-meta-chip svg { color:#D6A51D; }
        .pd-account {
          display:flex;flex-direction:column;justify-content:space-between;gap:22px;min-width:0;
          padding:22px;border:1px solid rgba(194,169,143,.18);border-radius:22px;
          background:linear-gradient(145deg,rgba(65,49,38,.92),rgba(36,30,25,.98) 65%);
          box-shadow:0 18px 48px rgba(0,0,0,.17);
        }
        .pd-account-top { display:flex;align-items:center;justify-content:space-between;gap:10px; }
        .pd-account-label { color:#9d8c7c;font-size:9px;font-weight:900;letter-spacing:1.5px;text-transform:uppercase; }
        .pd-account-avatar {
          display:grid;place-items:center;width:51px;height:51px;flex:0 0 51px;border-radius:16px;
          color:#082E70;background:linear-gradient(145deg,#FFE58A,#D6A51D);
          font-size:20px;font-weight:950;box-shadow:0 8px 20px rgba(0,0,0,.2);
        }
        .pd-account-name { margin-top:13px;color:#102A56;font-size:18px;font-weight:900;overflow-wrap:anywhere; }
        .pd-account-id {
          display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:13px;padding:10px 11px;
          border:1px solid #D8E3F3;border-radius:11px;background:#FFFFFF;
        }
        .pd-account-id span:first-child { color:#607493;font-size:8px;font-weight:900;letter-spacing:1.2px; }
        .pd-account-id span:last-child { color:#F4D46A;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;font-weight:850;overflow-wrap:anywhere; }
        .pd-live { display:inline-flex;align-items:center;gap:6px;color:#16845B;font-size:9px;font-weight:800; }
        .pd-live-dot { width:7px;height:7px;border-radius:50%;background:#16845B;box-shadow:0 0 0 4px rgba(169,187,155,.1); }
        .pd-section { margin-top:22px;min-width:0; }
        .pd-section-head { display:flex;align-items:end;justify-content:space-between;gap:12px;margin:0 2px 11px; }
        .pd-section-title-wrap { display:flex;align-items:center;gap:10px;min-width:0; }
        .pd-section-icon {
          display:grid;place-items:center;width:33px;height:33px;flex:0 0 33px;
          color:#0D4A9B;border:1px solid rgba(194,169,143,.15);border-radius:11px;background:rgba(194,169,143,.07);
        }
        .pd-section-title { margin:0;color:#102A56;font-size:13px;font-weight:900;letter-spacing:.1px; }
        .pd-section-sub { margin-top:3px;color:#607493;font-size:9px;font-weight:650; }
        .pd-section-note { color:#607493;font-size:9px;font-weight:700;text-align:right; }
        .pd-surface {
          min-width:0;width:100%;overflow:hidden;padding:12px;
          border:1px solid var(--pd-border);border-radius:17px;
          background:linear-gradient(145deg,#FFFFFF,#F5F9FF);
          box-shadow:0 9px 28px rgba(0,0,0,.13);
        }
        .pd-telegram { margin-top:0; }
        .pd-grid-two { display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:18px;align-items:start; }
        .pd-inner-component { min-width:0;width:100%; }
        .pd-inner-component > * { max-width:100%;min-width:0; }
        /* Keep embedded dashboard widgets visually consistent with the new shell. */
        .portal-dashboard .pd-surface [class*="bg-white"],
        .portal-dashboard .pd-surface [class*="bg-gray-"],
        .portal-dashboard .pd-surface [class*="bg-slate-"] {
          background-color:#EAF1FC !important;
          color:#102A56 !important;
          border-color:rgba(194,169,143,.15) !important;
        }
        .portal-dashboard .pd-surface [class*="text-gray-"],
        .portal-dashboard .pd-surface [class*="text-slate-"] { color:#526987 !important; }
        .portal-dashboard .pd-surface [class*="border-gray-"],
        .portal-dashboard .pd-surface [class*="border-slate-"] { border-color:#D8E3F3 !important; }
        .portal-dashboard .pd-surface input,
        .portal-dashboard .pd-surface textarea,
        .portal-dashboard .pd-surface select {
          color:#102A56 !important;background:#F4F8FF !important;border-color:rgba(194,169,143,.2) !important;
        }
        .portal-dashboard .pd-surface button { transition:filter .18s ease,transform .18s ease; }
        .portal-dashboard .pd-surface button:hover { filter:brightness(1.08); }
        .pd-footer {
          display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;
          margin-top:28px;padding:16px 8px 0;border-top:1px solid rgba(194,169,143,.09);
          color:#607493;font-size:9px;font-weight:750;text-align:center;letter-spacing:.35px;
        }
        .pd-footer svg { color:#D6A51D; }
        @media(max-width:900px) {
          .pd-hero { grid-template-columns:minmax(0,1fr) minmax(220px,.78fr); }
          .pd-grid-two { grid-template-columns:1fr; }
        }
        @media(max-width:650px) {
          .portal-dashboard { padding:14px 11px 42px; }
          .pd-topline { margin-bottom:14px; }
          .pd-brand-icon { width:37px;height:37px;flex-basis:37px;border-radius:12px; }
          .pd-brand-name { font-size:13px; }
          .pd-secure-pill { padding:7px 9px;font-size:8px; }
          .pd-hero { grid-template-columns:1fr;gap:11px;margin-bottom:15px; }
          .pd-welcome { padding:21px 18px;border-radius:17px; }
          .pd-welcome h1 { margin-top:12px;font-size:27px; }
          .pd-welcome p { font-size:11px; }
          .pd-hero-meta { margin-top:16px; }
          .pd-account { padding:16px;border-radius:17px;gap:15px; }
          .pd-account-name { margin-top:8px;font-size:16px; }
          .pd-account-top { align-items:center; }
          .pd-section { margin-top:17px; }
          .pd-section-head { margin-bottom:8px; }
          .pd-section-title { font-size:12px; }
          .pd-surface { padding:8px;border-radius:14px; }
        }
        @media(max-width:380px) {
          .portal-dashboard { padding-left:8px;padding-right:8px; }
          .pd-secure-pill span { display:none; }
          .pd-welcome { padding:18px 15px; }
          .pd-welcome h1 { font-size:24px; }
          .pd-section-note { font-size:8px; }
        }

        /* ONPASSIVE GLOBAL dashboard refresh */
        .portal-dashboard{background:linear-gradient(135deg,#F8FBFF 0%,#EAF2FF 54%,#FFFDF7 100%);color:#102A56}
        .pd-topline{padding:12px 15px;border:1px solid #D6A51D;border-radius:18px;background:linear-gradient(105deg,#082E70,#1454A6 58%,#0B3478);box-shadow:0 10px 26px #0D3B8218}
        .pd-brand-name{color:#FFFFFF;font-size:16px;letter-spacing:1px}
        .pd-brand-name span{color:#F4D46A}
        .pd-brand-caption{color:#DCE9FF}
        .pd-secure-pill{border-color:#F4D46A66;background:#FFFFFF12;color:#FFFFFF}
        .pd-secure-pill svg{color:#F4D46A}
        .pd-hero{grid-template-columns:minmax(0,1.35fr) minmax(250px,.65fr);gap:16px;margin-bottom:25px}
        .pd-welcome{min-height:220px;display:flex;flex-direction:column;justify-content:center;box-shadow:0 18px 42px #0D3B8220}
        .pd-welcome h1{color:#FFFFFF;font-size:clamp(27px,3.4vw,42px);letter-spacing:-1.3px}
        .pd-welcome h1 span{color:#F4D46A}
        .pd-welcome p{color:#EAF1FF;font-size:13px;max-width:620px}
        .pd-eyebrow{color:#F4D46A}
        .pd-meta-chip{background:#FFFFFF12;border-color:#FFFFFF35;color:#FFFFFF}
        .pd-meta-chip svg{color:#F4D46A}
        .pd-account{min-height:220px;box-shadow:0 15px 36px #0D3B8210}
        .pd-account-label{color:#607493}
        .pd-account-name{color:#102A56;font-size:20px}
        .pd-account-id{margin-top:17px}
        .pd-account-id span:first-child{color:#607493}
        .pd-account-id span:last-child{color:#0D4A9B}
        .pd-section{margin-top:25px}
        .pd-section-head{margin-bottom:12px}
        .pd-section-title{color:#102A56;font-size:14px}
        .pd-section-sub,.pd-section-note{color:#607493}
        .pd-surface{border:1px solid #D6A51D;border-radius:19px;background:linear-gradient(145deg,#FFFFFF,#F5F9FF);box-shadow:0 10px 28px #0D3B8210;padding:15px}
        .pd-grid-two{grid-template-columns:minmax(0,1fr);gap:18px}
        .pd-footer{border-top-color:#D8E3F3;color:#607493}
        .pd-footer svg{color:#D6A51D}
        .portal-dashboard .pd-surface [class*="bg-white"],
        .portal-dashboard .pd-surface [class*="bg-gray-"],
        .portal-dashboard .pd-surface [class*="bg-slate-"]{background-color:#FFFFFF!important;color:#102A56!important;border-color:#D8E3F3!important}
        .portal-dashboard .pd-surface [class*="text-gray-"],
        .portal-dashboard .pd-surface [class*="text-slate-"]{color:#526987!important}
        .portal-dashboard .pd-surface [class*="border-gray-"],
        .portal-dashboard .pd-surface [class*="border-slate-"]{border-color:#D8E3F3!important}
        .portal-dashboard .pd-surface input,
        .portal-dashboard .pd-surface textarea,
        .portal-dashboard .pd-surface select{color:#102A56!important;background:#FFFFFF!important;border-color:#C7D7EB!important}
        @media(max-width:900px){.pd-hero{grid-template-columns:1fr}.pd-account{min-height:unset}}
        @media(max-width:650px){
          .portal-dashboard{padding:12px 10px 38px}
          .pd-topline{padding:10px 11px;border-radius:14px}
          .pd-brand-name{font-size:13px}
          .pd-welcome{min-height:unset;padding:23px 19px;border-radius:18px}
          .pd-welcome h1{font-size:28px}
          .pd-welcome p{font-size:12px}
          .pd-account{min-height:unset;padding:17px;border-radius:18px}
          .pd-section{margin-top:19px}
          .pd-section-head{align-items:center}
          .pd-surface{padding:9px;border-radius:15px}
        }

      `}</style>

      <div className="pd-container">
        {loading && <SpinnerOverlay />}

        <header className="pd-topline">
          <div className="pd-brand">
            <div className="pd-brand-icon"><Orbit size={20} strokeWidth={2.1} /></div>
            <div>
              <div className="pd-brand-name">ONPASSIVE <span>GLOBAL</span></div>
              <div className="pd-brand-caption">GLOBAL MEMBER DASHBOARD</div>
            </div>
          </div>
          <div className="pd-secure-pill">
            <ShieldCheck size={13} />
            <span>SECURE MEMBER AREA</span>
          </div>
        </header>

    
  <NewYearPopup />

  

        <section className="pd-section">
          <div className="pd-section-head">
            <div className="pd-section-title-wrap">
              <span className="pd-section-icon"><UsersRound size={16} /></span>
              <div>
                <h2 className="pd-section-title">Community overview</h2>
                <div className="pd-section-sub">Member network and platform activity</div>
              </div>
            </div>
            <span className="pd-section-note">COMMUNITY INSIGHTS</span>
          </div>
          <div className="pd-surface pd-inner-component">
         <TotalSystemUsers
  user={user}
  totalRealUsersFromDB={totalRealUsers}
  totalActiveFakeUsers={totalActiveFakeUsers}
  globalFakeCount={globalFakeCount}
  demoUsersCount={globalFakeCount}
  activeDownlineCount={activeDownlineCount}
/>
          </div>
        </section>

        <section className="pd-section">
          <div className="pd-section-head">
            <div className="pd-section-title-wrap">
              <span className="pd-section-icon"><ChartNoAxesCombined size={16} /></span>
              <div>
                <h2 className="pd-section-title">Earnings overview</h2>
                <div className="pd-section-sub">Your income categories and reward activity</div>
              </div>
            </div>
            <span className="pd-section-note">ACCOUNT SUMMARY</span>
          </div>
          <div className="pd-surface pd-inner-component" key={walletRefreshKey}>
            <IncomeSummary income={income} user={user} />
          </div>
        </section>




{/* <section className="pd-section">
  <div className="pd-surface pd-inner-component">
    <QuickActions
      onDepositClick={() =>
        setModalState((prev) => ({ ...prev, showDeposit: true }))
      }
      onTopUpClick={() =>
        setModalState((prev) => ({ ...prev, showTopUpForm: true }))
      }
      onWalletTransferClick={() =>
        setModalState((prev) => ({ ...prev, showWalletTransfer: true }))
      }
      onWithdrawClick={() =>
        setModalState((prev) => ({ ...prev, showWithdrawalModal: true }))
      }
      onCreditToWalletClick={() =>
        setModalState((prev) => ({ ...prev, showCreditToWallet: true }))
      }
    />
  </div>
</section> */}

        <div className="pd-grid-two">
      

          <section className="pd-section">
            <div className="pd-section-head">
              <div className="pd-section-title-wrap">
                <span className="pd-section-icon"><ArrowUpRight size={16} /></span>
                <div>
                  <h2 className="pd-section-title">Invite your community</h2>
                  <div className="pd-section-sub">Your personal referral address</div>
                </div>
              </div>
              <span className="pd-section-note">REFERRALS</span>
            </div>
            <div className="pd-surface pd-inner-component">
              <ReferralLink link={referralLink} />
            </div>
          </section>
        </div>

        <section className="pd-section">
          <div className="pd-section-head">
            <div className="pd-section-title-wrap">
              <span className="pd-section-icon"><Gift size={16} /></span>
              <div>
                 <div className="pd-section-sub">Daily plan and available claim activity</div>
              </div>
            </div>
            <span className="pd-section-note">DAILY ACTIVITY</span>
          </div>
          <div className="pd-surface pd-inner-component">
            <DailyROIPlan
              dailyROI={user.dailyROI || []}
              onClaim={claimDailyROI}
            />
          </div>
        </section>

   

        <footer className="pd-footer">
          <ShieldCheck size={13} />
          <span>ONPASSIVE GLOBAL · MEMBER WORKSPACE</span>
          <span>•</span>
          <span>© {new Date().getFullYear()}</span>
        </footer>
      </div>

      <SuccessModal
        isOpen={successModal.isOpen}
        userId={successModal.userId}
        amount={successModal.amount}
        onClose={() =>
          setSuccessModal((prev) => ({
            ...prev,
            isOpen: false,
          }))
        }
      />

      {!loading && user && <TelegramPopup currentUser={user} />}
    </main>
  );
};

export default Dashboard;
