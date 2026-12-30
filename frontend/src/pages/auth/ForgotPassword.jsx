import React, { useState } from "react";
import api from "../../api/axios";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleHelp,
  Fingerprint,
  KeyRound,
  ShieldCheck,
  UserRound,
} from "lucide-react";

const ForgotPassword = () => {
  const [userId, setUserId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    const cleanUserId = userId.trim();
    if (!cleanUserId) {
      setError("Enter your User ID to continue.");
      setMessage("");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const res = await api.post("/auth/forgot-password", {
        userId: cleanUserId,
      });
      setMessage(
        res.data.message ||
          "If the account details match, password reset instructions will be sent to your registered email."
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "We couldn't process that request. Please check your User ID and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="usdt-recovery">
      <style>{`
        .usdt-recovery {
          --ur-bg: #191614;
          --ur-panel: #241e19;
          --ur-panel-soft: #30251f;
          --ur-line: #49392e;
          --ur-accent: #c2a98f;
          --ur-accent-light: #dfcbb7;
          --ur-text: #f4ede6;
          --ur-muted: #b5a69a;
          min-height: 100vh;
          color: var(--ur-text);
          background:
            radial-gradient(ellipse at 12% 12%, rgba(128, 99, 77, .2), transparent 34%),
            radial-gradient(ellipse at 90% 88%, rgba(194, 169, 143, .1), transparent 30%),
            var(--ur-bg);
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .usdt-recovery * { box-sizing: border-box; }
        .usdt-recovery a { color: inherit; text-decoration: none; }
        .ur-nav {
          min-height: 76px;
          padding: 0 clamp(18px, 6vw, 86px);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          border-bottom: 1px solid #382d25;
          background: rgba(30, 25, 21, .92);
          position: relative;
          z-index: 2;
        }
        .ur-brand { display: inline-flex; align-items: center; gap: 11px; font-size: 17px; font-weight: 900; letter-spacing: .3px; }
        .ur-brand-mark {
          width: 39px; height: 39px; display: grid; place-items: center;
          border-radius: 12px; color: #211912; background: var(--ur-accent);
          font-size: 19px; font-weight: 950; box-shadow: 0 7px 20px #0004;
        }
        .ur-brand-name span { color: var(--ur-accent); }
        .ur-nav-link {
          display: inline-flex; align-items: center; gap: 8px; padding: 10px 15px;
          border: 1px solid #6a5341; border-radius: 9px; color: var(--ur-accent);
          font-size: 11px; font-weight: 850; transition: .2s;
        }
        .ur-nav-link:hover { color: #211912; background: var(--ur-accent); }
        .ur-main {
          width: 100%; flex: 1; display: grid; place-items: center;
          padding: clamp(28px, 5vw, 65px) 20px;
        }
        .ur-layout {
          width: min(1020px, 100%); min-height: 560px; display: grid;
          grid-template-columns: .92fr 1.08fr; overflow: hidden;
          border: 1px solid var(--ur-line); border-radius: 24px;
          background: var(--ur-panel); box-shadow: 0 28px 90px #0007;
          animation: urEnter .5s ease both;
        }
        .ur-aside {
          position: relative; overflow: hidden; padding: clamp(30px, 4vw, 52px);
          display: flex; flex-direction: column; justify-content: space-between;
          background: linear-gradient(145deg, #49372b 0%, #30241d 54%, #211a16 100%);
        }
        .ur-aside:before, .ur-aside:after {
          content: ""; position: absolute; border: 1px solid #d7bda326; border-radius: 50%; pointer-events: none;
        }
        .ur-aside:before { width: 390px; height: 390px; right: -230px; top: -180px; box-shadow: 0 0 0 35px #d7bda30a, 0 0 0 72px #d7bda308; }
        .ur-aside:after { width: 230px; height: 230px; left: -145px; bottom: -130px; }
        .ur-aside-top, .ur-aside-content, .ur-aside-bottom { position: relative; z-index: 1; }
        .ur-overline { display: inline-flex; align-items: center; gap: 8px; color: #e0cdba; font-size: 9px; font-weight: 900; letter-spacing: 1.6px; }
        .ur-aside-content { margin: auto 0; padding: 45px 0; }
        .ur-symbol {
          width: 68px; height: 68px; margin-bottom: 27px; display: grid; place-items: center;
          border-radius: 19px; color: #2b211a; background: var(--ur-accent-light);
          box-shadow: 0 12px 30px #0003;
        }
        .ur-aside h1 { max-width: 390px; margin: 0 0 15px; color: #fbf7f2; font-size: clamp(34px, 4vw, 49px); line-height: 1.08; letter-spacing: -1.7px; }
        .ur-aside h1 span { color: #d6bda4; }
        .ur-aside-copy { max-width: 350px; margin: 0; color: #d0c1b5; font-size: 13px; line-height: 1.85; }
        .ur-aside-foot { display: flex; align-items: center; gap: 9px; color: #c9b9aa; font-size: 9px; font-weight: 850; letter-spacing: 1.1px; }
        .ur-aside-foot svg { color: var(--ur-accent); }
        .ur-form-panel { min-width: 0; padding: clamp(30px, 4.5vw, 60px); display: flex; flex-direction: column; justify-content: center; }
        .ur-kicker {
          width: max-content; display: inline-flex; align-items: center; gap: 7px;
          padding: 7px 11px; border: 1px solid #6a534144; border-radius: 30px;
          background: #3a2d24; color: var(--ur-accent); font-size: 9px;
          font-weight: 900; letter-spacing: 1.15px;
        }
        .ur-heading { margin: 20px 0 9px; color: #f5eee7; font-size: clamp(28px, 3vw, 36px); line-height: 1.13; letter-spacing: -1.2px; }
        .ur-subtitle { margin: 0 0 28px; color: var(--ur-muted); font-size: 12px; line-height: 1.8; }
        .ur-step {
          display: flex; align-items: center; gap: 11px; margin-bottom: 24px;
          padding: 13px 14px; border: 1px solid #49392e; border-radius: 11px;
          background: #1e1915; color: #cbb9a8; font-size: 10px; line-height: 1.6;
        }
        .ur-step-icon { flex: 0 0 31px; width: 31px; height: 31px; display: grid; place-items: center; border-radius: 9px; background: #3a2d24; color: var(--ur-accent); }
        .ur-field { margin-bottom: 18px; }
        .ur-label { display: block; margin: 0 0 8px 2px; color: #d8c9bd; font-size: 10px; font-weight: 850; letter-spacing: .8px; text-transform: uppercase; }
        .ur-input-wrap {
          height: 54px; display: flex; align-items: center; gap: 11px; padding: 0 14px;
          border: 1px solid #514237; border-radius: 10px; background: #1d1814;
          transition: border-color .2s, box-shadow .2s;
        }
        .ur-input-wrap:focus-within { border-color: #a98b70; box-shadow: 0 0 0 3px #c2a98f18; }
        .ur-input-wrap svg { flex-shrink: 0; color: #b5a18f; }
        .ur-input-wrap input {
          width: 100%; min-width: 0; border: 0; outline: 0; background: transparent;
          color: var(--ur-text); font-size: 13px; font-weight: 700;
        }
        .ur-input-wrap input::placeholder { color: #8f8074; font-weight: 500; }
        .ur-alert { margin: 0 0 17px; padding: 12px 14px; border-radius: 10px; font-size: 11px; line-height: 1.65; overflow-wrap: anywhere; }
        .ur-alert-success { border: 1px solid #526b53; background: #273329; color: #c5dfc4; }
        .ur-alert-error { border: 1px solid #79483f; background: #382521; color: #f0b4a8; }
        .ur-submit {
          width: 100%; min-height: 54px; display: flex; align-items: center; justify-content: center; gap: 10px;
          border: 0; border-radius: 10px; background: linear-gradient(110deg, #b69a7e, #80634d);
          color: #211912; font-size: 10px; font-weight: 950; letter-spacing: 1px;
          cursor: pointer; box-shadow: 0 9px 22px #0003; transition: transform .2s, filter .2s;
        }
        .ur-submit:hover:not(:disabled) { transform: translateY(-2px); filter: brightness(1.08); }
        .ur-submit:disabled { opacity: .58; cursor: not-allowed; }
        .ur-spinner { width: 17px; height: 17px; border: 2px solid #21191255; border-top-color: #211912; border-radius: 50%; animation: urSpin .7s linear infinite; }
        .ur-back { display: flex; align-items: center; justify-content: center; gap: 7px; margin-top: 22px; color: var(--ur-muted); font-size: 11px; }
        .ur-back a { color: var(--ur-accent); font-weight: 900; }
        .ur-back a:hover { text-decoration: underline; }
        .ur-footer { padding: 18px 15px 23px; display: flex; align-items: center; justify-content: center; gap: 8px; color: #938579; font-size: 9px; text-align: center; }
        .ur-footer svg { color: var(--ur-accent); }
        @keyframes urSpin { to { transform: rotate(360deg); } }
        @keyframes urEnter { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 760px) {
          .ur-nav { min-height: 67px; padding: 0 17px; }
          .ur-layout { max-width: 470px; grid-template-columns: 1fr; border-radius: 18px; }
          .ur-aside { padding: 23px; border-radius: 17px 17px 0 0; }
          .ur-aside-top, .ur-aside-foot { display: none; }
          .ur-aside-content { display: flex; align-items: center; gap: 14px; padding: 0; margin: 0; }
          .ur-symbol { flex: 0 0 52px; width: 52px; height: 52px; margin: 0; border-radius: 14px; }
          .ur-symbol svg { width: 27px; }
          .ur-aside h1 { margin: 0 0 5px; font-size: 23px; letter-spacing: -.6px; }
          .ur-aside-copy { font-size: 10px; line-height: 1.55; }
          .ur-form-panel { padding: 28px 23px 25px; }
          .ur-main { padding: 23px 13px; }
        }
        @media (max-width: 390px) {
          .ur-brand { font-size: 14px; gap: 8px; }
          .ur-brand-mark { width: 34px; height: 34px; }
          .ur-nav-link { padding: 9px 11px; font-size: 10px; }
          .ur-form-panel { padding: 24px 17px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .usdt-recovery *, .usdt-recovery *::before, .usdt-recovery *::after {
            animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important;
          }
        }
      `}</style>

      <header className="ur-nav">
        <Link to="/" className="ur-brand" aria-label="USDT portal home">
          <span className="ur-brand-mark">₮</span>
          <span className="ur-brand-name">USDT <span>PORTAL</span></span>
        </Link>
        <Link to="/login" className="ur-nav-link">
          <ArrowLeft size={14} /> Back to sign in
        </Link>
      </header>

      <main className="ur-main">
        <div className="ur-layout">
          <aside className="ur-aside">
            <div className="ur-aside-top">
              <div className="ur-overline"><Fingerprint size={14} /> ACCOUNT RECOVERY CENTRE</div>
            </div>
            <div className="ur-aside-content">
              <div className="ur-symbol"><KeyRound size={34} strokeWidth={1.8} /></div>
              <div>
                <h1>Get back to <span>your account.</span></h1>
                <p className="ur-aside-copy">
                  Start a password recovery request using the User ID linked to your account.
                </p>
              </div>
            </div>
            <div className="ur-aside-foot"><ShieldCheck size={16} /> ACCOUNT SUPPORT &amp; SECURITY</div>
          </aside>

          <section className="ur-form-panel">
            <div className="ur-kicker"><CircleHelp size={13} /> LOGIN ASSISTANCE</div>
            <h2 className="ur-heading">Reset your access</h2>
            <p className="ur-subtitle">
              Enter your registered User ID. We’ll process your recovery request through the account service.
            </p>

            <div className="ur-step">
              <span className="ur-step-icon"><ShieldCheck size={17} /></span>
              <span>Use the User ID you received when your account was created. Make sure it is entered correctly.</span>
            </div>

            {message && (
              <div className="ur-alert ur-alert-success" role="status">
                <CheckCircle2 size={16} style={{ display: "inline", verticalAlign: "middle", marginRight: 7 }} />
                {message}
              </div>
            )}
            {error && <div className="ur-alert ur-alert-error" role="alert">{error}</div>}

            <form onSubmit={handleForgotPassword}>
              <div className="ur-field">
                <label className="ur-label" htmlFor="ur-user-id">Account User ID</label>
                <div className="ur-input-wrap">
                  <UserRound size={18} />
                  <input
                    id="ur-user-id"
                    type="text"
                    inputMode="numeric"
                    autoComplete="username"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value.replace(/\D/g, ""))}
                    placeholder="Enter your User ID"
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <button type="submit" className="ur-submit" disabled={loading || !userId.trim()}>
                {loading ? (
                  <><span className="ur-spinner" /> SUBMITTING REQUEST...</>
                ) : (
                  <>REQUEST PASSWORD RESET <ArrowRight size={17} /></>
                )}
              </button>
            </form>

            <div className="ur-back">
              <ArrowLeft size={14} />
              <Link to="/login">Return to sign in</Link>
            </div>
          </section>
        </div>
      </main>

      <footer className="ur-footer">
        <ShieldCheck size={13} /> USDT PORTAL · SECURE ACCOUNT RECOVERY · © {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default ForgotPassword;
