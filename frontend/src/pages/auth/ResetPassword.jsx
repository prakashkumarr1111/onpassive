import React, { useState } from 'react';
import api from '../../api/axios';
import { useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import {
  LockKeyhole,
  ArrowRight,
  ShieldCheck,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Fingerprint,
  KeyRound,
  ArrowLeft,
} from 'lucide-react';

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const isTransactionReset = location.pathname.includes('reset-transaction-password');

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (newPassword !== confirmPassword) {
      setError('The passwords you entered do not match.');
      return;
    }

    if (newPassword.length < 6) {
      setError('Your password must contain at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      const endpoint = isTransactionReset
        ? `/auth/reset-transaction-password/${token}`
        : `/auth/reset-password/${token}`;

      const res = await api.post(endpoint, { newPassword });
      setMessage(res.data.message || 'Your password has been updated successfully.');

      window.setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'This reset link is invalid or has expired. Please request a new one.');
    } finally {
      setLoading(false);
    }
  };

  const passwordLabel = isTransactionReset ? 'Transaction password' : 'Login password';

  return (
    <main className="usdt-reset-page">
      <style>{`
        .usdt-reset-page {
          min-height: 100vh;
          width: 100%;
          display: flex;
          flex-direction: column;
          color: #fff;
          background:
            radial-gradient(ellipse at 12% 12%, rgba(194,169,143,.12), transparent 34%),
            radial-gradient(ellipse at 88% 88%, rgba(128,99,77,.13), transparent 35%),
            #191614;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          overflow: hidden;
          position: relative;
          box-sizing: border-box;
        }
        .usdt-reset-page *, .usdt-reset-page *::before, .usdt-reset-page *::after { box-sizing: border-box; }
        .usdt-reset-nav {
          width: 100%;
          min-height: 76px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 0 clamp(18px, 6vw, 88px);
          border-bottom: 1px solid rgba(194,169,143,.14);
          background: rgba(25,22,20,.78);
          position: relative;
          z-index: 2;
        }
        .usdt-reset-brand {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          color: #fff;
          text-decoration: none;
          font-size: 19px;
          font-weight: 850;
          letter-spacing: 1.6px;
        }
        .usdt-reset-brand-mark {
          width: 36px;
          height: 36px;
          display: grid;
          place-items: center;
          color: #191614;
          background: linear-gradient(145deg, #d8c4ae, #987b61);
          border-radius: 11px;
        }
        .usdt-reset-brand span { color: #c2a98f; }
        .usdt-reset-nav-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #d7c8b8;
          border: 1px solid rgba(194,169,143,.24);
          background: rgba(68,53,44,.42);
          border-radius: 10px;
          padding: 10px 15px;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: .2s ease;
        }
        .usdt-reset-nav-link:hover { border-color: #c2a98f; background: #44352c; color: #fff; }
        .usdt-reset-main {
          width: 100%;
          flex: 1;
          display: grid;
          place-items: center;
          padding: 54px 18px 64px;
          position: relative;
          z-index: 1;
        }
        .usdt-reset-layout {
          width: min(100%, 960px);
          display: grid;
          grid-template-columns: 1fr 1fr;
          border: 1px solid rgba(194,169,143,.18);
          border-radius: 25px;
          overflow: hidden;
          background: rgba(36,30,25,.92);
          box-shadow: 0 28px 90px rgba(0,0,0,.34);
        }
        .usdt-reset-aside {
          padding: 48px 40px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 560px;
          background:
            linear-gradient(155deg, rgba(89,70,56,.94), rgba(48,37,31,.98) 65%),
            #44352c;
          border-right: 1px solid rgba(194,169,143,.16);
          position: relative;
          overflow: hidden;
        }
        .usdt-reset-aside::after {
          content: "";
          width: 260px;
          height: 260px;
          position: absolute;
          right: -105px;
          bottom: -110px;
          border: 1px solid rgba(226,208,188,.13);
          border-radius: 50%;
          box-shadow: 0 0 0 28px rgba(226,208,188,.025), 0 0 0 58px rgba(226,208,188,.02);
          pointer-events: none;
        }
        .usdt-reset-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #e2cfba;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 1.7px;
          text-transform: uppercase;
        }
        .usdt-reset-aside h1 {
          margin: 24px 0 14px;
          max-width: 390px;
          color: #fff;
          font-size: clamp(30px, 4vw, 43px);
          line-height: 1.12;
          letter-spacing: -1.5px;
          font-weight: 850;
        }
        .usdt-reset-aside h1 span { color: #d7bfa5; }
        .usdt-reset-aside-copy {
          max-width: 360px;
          color: #e0d5ca;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }
        .usdt-reset-security-list {
          display: grid;
          gap: 16px;
          margin-top: 36px;
        }
        .usdt-reset-security-item {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #f1e9e1;
          font-size: 12px;
          font-weight: 650;
        }
        .usdt-reset-security-icon {
          width: 34px;
          height: 34px;
          flex: 0 0 34px;
          display: grid;
          place-items: center;
          color: #e1c9ae;
          background: rgba(25,22,20,.28);
          border: 1px solid rgba(226,208,188,.15);
          border-radius: 10px;
        }
        .usdt-reset-aside-foot {
          color: rgba(241,233,225,.65);
          font-size: 10px;
          letter-spacing: .7px;
          margin-top: 40px;
        }
        .usdt-reset-form-panel {
          padding: 48px 42px 38px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-width: 0;
        }
        .usdt-reset-symbol {
          width: 58px;
          height: 58px;
          display: grid;
          place-items: center;
          color: #e2cdb7;
          background: linear-gradient(145deg, #594638, #30251f);
          border: 1px solid rgba(194,169,143,.25);
          border-radius: 17px;
          margin-bottom: 25px;
          box-shadow: 0 10px 28px rgba(0,0,0,.2);
        }
        .usdt-reset-kicker {
          color: #c2a98f;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          margin-bottom: 10px;
        }
        .usdt-reset-heading {
          color: #fff;
          font-size: 27px;
          line-height: 1.2;
          letter-spacing: -.7px;
          font-weight: 820;
          margin: 0 0 10px;
        }
        .usdt-reset-description {
          color: #aa9b8e;
          font-size: 12px;
          line-height: 1.7;
          margin: 0 0 27px;
        }
        .usdt-reset-field { margin-bottom: 17px; }
        .usdt-reset-label {
          display: block;
          color: #d8c9ba;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin: 0 0 9px 2px;
        }
        .usdt-reset-input-wrap { position: relative; display: flex; align-items: center; }
        .usdt-reset-input-icon {
          position: absolute;
          left: 14px;
          display: flex;
          color: #9f8975;
          pointer-events: none;
        }
        .usdt-reset-input {
          width: 100%;
          height: 52px;
          min-width: 0;
          padding: 0 48px 0 43px;
          border-radius: 11px;
          border: 1px solid rgba(194,169,143,.2);
          outline: none;
          color: #fff;
          background: #191614;
          font-size: 13px;
          font-weight: 550;
          transition: border-color .2s, box-shadow .2s, background .2s;
        }
        .usdt-reset-input::placeholder { color: #776b60; font-weight: 400; }
        .usdt-reset-input:focus {
          border-color: #b69a7e;
          background: #211b17;
          box-shadow: 0 0 0 3px rgba(194,169,143,.1);
        }
        .usdt-reset-eye {
          position: absolute;
          right: 12px;
          display: grid;
          place-items: center;
          padding: 6px;
          color: #a99580;
          border: 0;
          background: transparent;
          cursor: pointer;
        }
        .usdt-reset-eye:hover { color: #fff; }
        .usdt-reset-alert {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          padding: 12px 13px;
          margin: 0 0 18px;
          border-radius: 10px;
          font-size: 11px;
          line-height: 1.55;
          overflow-wrap: anywhere;
        }
        .usdt-reset-alert svg { flex: 0 0 auto; margin-top: 1px; }
        .usdt-reset-success {
          color: #c7e7d1;
          background: rgba(38,105,65,.18);
          border: 1px solid rgba(105,190,135,.28);
        }
        .usdt-reset-error {
          color: #f0b9b2;
          background: rgba(140,48,40,.16);
          border: 1px solid rgba(220,105,95,.25);
        }
        .usdt-reset-submit {
          width: 100%;
          min-height: 53px;
          margin-top: 5px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: #1c1713;
          background: linear-gradient(110deg, #c2a98f, #987b61);
          border: 1px solid rgba(231,214,195,.25);
          border-radius: 11px;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 1.2px;
          cursor: pointer;
          transition: transform .2s, filter .2s, opacity .2s;
        }
        .usdt-reset-submit:hover:not(:disabled) { transform: translateY(-1px); filter: brightness(1.08); }
        .usdt-reset-submit:disabled { opacity: .6; cursor: wait; }
        .usdt-reset-form-footer {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 7px;
          margin-top: 23px;
          color: #8f8175;
          font-size: 11px;
        }
        .usdt-reset-form-footer a {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          color: #d2b99f;
          text-decoration: none;
          font-weight: 800;
        }
        .usdt-reset-form-footer a:hover { color: #fff; }
        .usdt-reset-bottom {
          color: #71665d;
          text-align: center;
          font-size: 10px;
          letter-spacing: .4px;
          margin-top: 22px;
        }
        @media (max-width: 760px) {
          .usdt-reset-layout { width: min(100%, 510px); grid-template-columns: 1fr; }
          .usdt-reset-aside { min-height: auto; padding: 29px 28px; border-right: 0; border-bottom: 1px solid rgba(194,169,143,.16); }
          .usdt-reset-aside h1 { font-size: 30px; margin-top: 17px; }
          .usdt-reset-security-list { grid-template-columns: 1fr 1fr; gap: 11px; margin-top: 23px; }
          .usdt-reset-security-item { font-size: 10px; gap: 8px; }
          .usdt-reset-security-icon { width: 30px; height: 30px; flex-basis: 30px; }
          .usdt-reset-aside-foot { margin-top: 22px; }
          .usdt-reset-form-panel { padding: 32px 28px 29px; }
        }
        @media (max-width: 420px) {
          .usdt-reset-nav { min-height: 66px; padding: 0 15px; }
          .usdt-reset-brand { font-size: 16px; letter-spacing: 1px; }
          .usdt-reset-brand-mark { width: 32px; height: 32px; }
          .usdt-reset-nav-link { padding: 9px 10px; font-size: 10px; }
          .usdt-reset-main { padding: 28px 12px 38px; }
          .usdt-reset-aside { padding: 25px 21px; }
          .usdt-reset-aside h1 { font-size: 27px; }
          .usdt-reset-security-list { grid-template-columns: 1fr; }
          .usdt-reset-form-panel { padding: 29px 21px 25px; }
          .usdt-reset-heading { font-size: 24px; }
        }
      `}</style>

      <nav className="usdt-reset-nav">
        <Link to="/" className="usdt-reset-brand" aria-label="USDT Portal home">
          <span className="usdt-reset-brand-mark"><KeyRound size={19} strokeWidth={2.5} /></span>
          USDT <span>PORTAL</span>
        </Link>
        <Link to="/login" className="usdt-reset-nav-link">
          <LockKeyhole size={14} /> Sign in
        </Link>
      </nav>

      <section className="usdt-reset-main">
        <div className="usdt-reset-layout">
          <aside className="usdt-reset-aside">
            <div>
              <div className="usdt-reset-eyebrow"><Fingerprint size={14} /> Account protection</div>
              <h1>Take control of your <span>security.</span></h1>
              <p className="usdt-reset-aside-copy">
                Set a new {isTransactionReset ? 'transaction password' : 'login password'} to restore secure access to your USDT Portal account.
              </p>
              <div className="usdt-reset-security-list">
                <div className="usdt-reset-security-item">
                  <span className="usdt-reset-security-icon"><ShieldCheck size={16} /></span>
                  Protected account access
                </div>
                <div className="usdt-reset-security-item">
                  <span className="usdt-reset-security-icon"><LockKeyhole size={16} /></span>
                  Private password update
                </div>
              </div>
            </div>
            <div className="usdt-reset-aside-foot">USDT PORTAL · ACCOUNT SECURITY</div>
          </aside>

          <section className="usdt-reset-form-panel">
            <div className="usdt-reset-symbol"><LockKeyhole size={27} /></div>
            <div className="usdt-reset-kicker">Password recovery</div>
            <h2 className="usdt-reset-heading">Create a new password</h2>
            <p className="usdt-reset-description">
              Choose a new {passwordLabel.toLowerCase()} for your account. Enter it twice to confirm your update.
            </p>

            {message && (
              <div className="usdt-reset-alert usdt-reset-success" role="status">
                <CheckCircle2 size={17} />
                <span>{message} Redirecting you to sign in…</span>
              </div>
            )}
            {error && (
              <div className="usdt-reset-alert usdt-reset-error" role="alert">
                <AlertCircle size={17} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleResetPassword}>
              <div className="usdt-reset-field">
                <label className="usdt-reset-label" htmlFor="new-password">New {passwordLabel}</label>
                <div className="usdt-reset-input-wrap">
                  <span className="usdt-reset-input-icon"><LockKeyhole size={17} /></span>
                  <input
                    id="new-password"
                    type={showNewPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="usdt-reset-input"
                    placeholder="Enter your new password"
                    autoComplete="new-password"
                    minLength={6}
                    required
                  />
                  <button
                    type="button"
                    className="usdt-reset-eye"
                    onClick={() => setShowNewPassword((value) => !value)}
                    aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
                  >
                    {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="usdt-reset-field">
                <label className="usdt-reset-label" htmlFor="confirm-password">Confirm {passwordLabel}</label>
                <div className="usdt-reset-input-wrap">
                  <span className="usdt-reset-input-icon"><LockKeyhole size={17} /></span>
                  <input
                    id="confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="usdt-reset-input"
                    placeholder="Re-enter your new password"
                    autoComplete="new-password"
                    minLength={6}
                    required
                  />
                  <button
                    type="button"
                    className="usdt-reset-eye"
                    onClick={() => setShowConfirmPassword((value) => !value)}
                    aria-label={showConfirmPassword ? 'Hide confirmation password' : 'Show confirmation password'}
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button type="submit" disabled={loading} className="usdt-reset-submit">
                {loading ? 'UPDATING PASSWORD…' : 'SAVE NEW PASSWORD'}
                {!loading && <ArrowRight size={17} />}
              </button>
            </form>

            <div className="usdt-reset-form-footer">
              <span>Already have access?</span>
              <Link to="/login"><ArrowLeft size={13} /> Return to sign in</Link>
            </div>
            <div className="usdt-reset-bottom">Your account credentials are private. Never share your password.</div>
          </section>
        </div>
      </section>
    </main>
  );
};

export default ResetPassword;
