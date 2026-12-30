 

import React, { useState, useEffect, useRef } from "react";
import api from "../../api/axios";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  User,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import FingerprintJS from "@fingerprintjs/fingerprintjs";

const UserLogin = () => {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [savedUsers, setSavedUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const inputRef = useRef(null);

  // Original one-time refresh logic
  useEffect(() => {
    const hasRefreshed = sessionStorage.getItem("site_updated_refresh");

    if (!hasRefreshed) {
      sessionStorage.setItem("site_updated_refresh", "true");
      window.location.reload();
    }
  }, []);

  // Original Admin auto-login
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const urlToken = queryParams.get("token");
    const urlUser = queryParams.get("user");

    if (urlToken && urlUser) {
      try {
        const userData = JSON.parse(decodeURIComponent(urlUser));

        localStorage.setItem("token", urlToken);
        localStorage.setItem("user", JSON.stringify(userData));

        login(userData, urlToken);

        window.history.replaceState({}, document.title, "/login");
        window.location.href = "/dashboard";
      } catch (err) {
        console.error("Auto-login data parsing failed", err);
        setError("Invalid login link from Admin.");
      }
    }
  }, [location.search, login]);

  // Load saved users
  useEffect(() => {
    try {
      const users = JSON.parse(localStorage.getItem("savedUsers") || "[]");
      setSavedUsers(users);
    } catch (err) {
      setSavedUsers([]);
    }
  }, []);

  // Close dropdown outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Filter saved users
  useEffect(() => {
    if (userId === "") {
      setFilteredUsers(savedUsers);
    } else {
      setFilteredUsers(
        savedUsers.filter((u) =>
          String(u.id).toLowerCase().includes(userId.toLowerCase())
        )
      );
    }
  }, [userId, savedUsers]);

  // Select saved user
  const handleUserSelect = (id) => {
    const user = savedUsers.find((u) => u.id === id);

    if (user) {
      setUserId(user.id);
      setPassword(user.password);
      setRememberMe(true);
      setDropdownOpen(false);
    }
  };

  // Original backend login API
  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const fpPromise = FingerprintJS.load();
      const fp = await fpPromise;
      const result = await fp.get();
      const visitorId = result.visitorId;

      const res = await api.post("/auth/login", {
        userId,
        password,
        deviceId: visitorId,
      });

      const { token, user } = res.data;

      login(user, token);

      if (rememberMe) {
        const updatedUsers = savedUsers.filter(
          (u) => u.id !== userId
        );

        updatedUsers.unshift({
          id: userId,
          password,
        });

        localStorage.setItem(
          "savedUsers",
          JSON.stringify(updatedUsers)
        );

        setSavedUsers(updatedUsers);
      }

      setTimeout(() => {
        setLoading(false);
        navigate("/dashboard", { replace: true });
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Login failed. Please try again."
      );

      setLoading(false);
    }
  };

  return (
    <div className="usdt-login-page">
      <style>{`
        * { box-sizing:border-box; }
        .usdt-login-page {
          --navy:#062b78; --blue:#0755c8; --gold:#e8a900;
          --gold2:#ffd45b; --ink:#09265d; --muted:#62738f;
          min-height:100vh; padding:30px 16px; display:flex;
          align-items:center; justify-content:center; position:relative;
          overflow:hidden; color:#fff;
          background:
            radial-gradient(circle at 12% 15%,#1761bd24,transparent 28%),
            radial-gradient(circle at 88% 82%,#e8a90018,transparent 28%),
            linear-gradient(145deg,#061b3c,#082b61 55%,#04152f);
          font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;
        }
        .usdt-login-page a { text-decoration:none; }
        .usdt-login-page button,.usdt-login-page input { font:inherit; }
        .usdt-login-page:before,.usdt-login-page:after {
          content:""; position:absolute; width:420px; height:420px;
          border:1px solid #e8b52b35; border-radius:50%; pointer-events:none;
          box-shadow:0 0 0 25px #ffffff08,0 0 0 55px #e8a90008;
        }
        .usdt-login-page:before { top:-300px;left:-180px; }
        .usdt-login-page:after { bottom:-310px;right:-180px; }
        .usdt-shell {
          width:min(570px,100%); position:relative; z-index:2;
          padding:clamp(27px,5vw,48px); border:1px solid #d4a92b88;
          border-radius:25px; background:linear-gradient(155deg,#10396b,#092b58 65%,#08234a);
          box-shadow:0 25px 75px #0007,inset 0 1px 0 #ffffff20;
        }
        .usdt-shell:before {
          content:""; position:absolute; top:0; left:10%; width:80%; height:2px;
          background:linear-gradient(90deg,transparent,#ffd45b,transparent);
        }
        .usdt-brand {
          display:flex; justify-content:center; align-items:center; gap:12px;
          margin-bottom:28px; color:#fff!important;
          font-size:clamp(19px,4vw,27px); font-weight:950; letter-spacing:-.8px;
        }
        .usdt-brand-mark {
          width:49px;height:49px;display:grid;place-items:center;
          border:2px solid var(--gold2);border-radius:15px;
          background:linear-gradient(145deg,#fff,#dceaff);color:var(--navy);
          font-size:26px;box-shadow:0 5px 20px #0004;
        }
        .usdt-brand span span { color:var(--gold2); }
        .usdt-kicker {
          width:max-content;max-width:100%;margin:0 auto 23px;padding:9px 17px;
          display:flex;align-items:center;justify-content:center;gap:8px;
          border:1px solid #e8b52b70;border-radius:30px;background:#e8a90012;
          color:#ffda75;font-size:10px;font-weight:900;letter-spacing:1.3px;
        }
        .usdt-form-title {
          margin:0;text-align:center;color:#fff;
          font-size:clamp(30px,6vw,38px);line-height:1.2;
          font-weight:950;letter-spacing:-1.2px;
        }
        .usdt-form-title span { color:var(--gold2); }
        .usdt-form-subtitle {
          margin:10px 0 31px;text-align:center;color:#b9c9df;
          font-size:12px;line-height:1.7;font-weight:650;
        }
        .usdt-error {
          margin-bottom:18px;padding:12px 14px;border:1px solid #ff777766;
          border-radius:10px;background:#9b242433;color:#ffd1d1;font-size:12px;
        }
        .usdt-field { margin-bottom:22px;position:relative; }
        .usdt-field label {
          display:block;margin:0 0 9px 2px;color:#e4edf9;
          font-size:11px;font-weight:900;letter-spacing:.7px;text-transform:uppercase;
        }
        .usdt-required { color:#ffd45b; }
        .usdt-input-wrap {
          height:56px;display:flex;align-items:center;gap:12px;padding:0 15px;
          border:1px solid #32608b;border-radius:12px;background:#061d39;transition:.2s;
        }
        .usdt-input-wrap:focus-within {
          border-color:#e8b52b;box-shadow:0 0 0 3px #e8a90020;background:#082344;
        }
        .usdt-input-wrap>svg { flex-shrink:0;color:#a8bdd7; }
        .usdt-input-wrap input {
          width:100%;min-width:0;border:0;outline:0;background:transparent;
          color:#fff;font-size:14px;
        }
        .usdt-input-wrap input::placeholder { color:#8094ad; }
        .usdt-eye {
          display:grid;place-items:center;padding:5px;border:0;
          background:transparent;color:#c6d7ed;cursor:pointer;
        }
        .usdt-user-wrap { z-index:5; }
        .usdt-saved-list {
          position:absolute;top:calc(100% + 7px);left:0;right:0;max-height:190px;
          overflow:auto;border:1px solid #42658c;border-radius:11px;
          background:#0b2a50;box-shadow:0 16px 36px #0006;
        }
        .usdt-saved-item {
          width:100%;display:flex;align-items:center;justify-content:space-between;
          padding:12px 13px;border:0;border-bottom:1px solid #ffffff12;
          background:transparent;color:#fff;text-align:left;cursor:pointer;
        }
        .usdt-saved-item:hover { background:#174477; }
        .usdt-saved-id {
          display:flex;align-items:center;gap:9px;
          font-family:ui-monospace,monospace;font-size:12px;font-weight:850;
        }
        .usdt-saved-tag { color:var(--gold2);font-size:9px;font-weight:900; }
        .usdt-options {
          display:flex;align-items:center;justify-content:space-between;
          gap:12px;margin:3px 0 25px;
        }
        .usdt-remember {
          display:flex;align-items:center;gap:8px;color:#c1d0e4;
          font-size:11px;cursor:pointer;
        }
        .usdt-remember input { width:15px;height:15px;accent-color:var(--gold); }
        .usdt-forgot { color:var(--gold2);font-size:11px;font-weight:850; }
        .usdt-submit {
          width:100%;min-height:56px;display:flex;align-items:center;
          justify-content:center;gap:10px;border:1px solid #ffd45b;
          border-radius:12px;background:linear-gradient(105deg,#0755c8,#0872db);
          color:#fff;font-size:12px;font-weight:950;letter-spacing:.8px;
          cursor:pointer;box-shadow:0 9px 25px #001b4d66;transition:.2s;
        }
        .usdt-submit:hover:not(:disabled) {
          transform:translateY(-2px);filter:brightness(1.12);
          box-shadow:0 12px 28px #001b4d88;
        }
        .usdt-submit:disabled { opacity:.65;cursor:wait; }
        .usdt-spinner {
          width:17px;height:17px;border:2px solid #ffffff66;
          border-top-color:#fff;border-radius:50%;animation:usdtSpin .7s linear infinite;
        }
        @keyframes usdtSpin { to { transform:rotate(360deg); } }
        .usdt-create { margin:25px 0 0;text-align:center;color:#b8c9df;font-size:12px; }
        .usdt-create-link { color:var(--gold2);font-weight:950; }
        .usdt-footer {
          display:flex;flex-wrap:wrap;justify-content:center;gap:12px;
          margin-top:25px;padding-top:19px;border-top:1px solid #ffffff20;
          color:#a9bdd5;font-size:10px;
        }
        .usdt-footer span { color:#e8b52b; }
        .usdt-security { margin-top:13px;text-align:center;color:#8199b7;font-size:9px; }
        .usdt-security svg { color:var(--gold2);vertical-align:middle;margin-right:5px; }
        @media(max-width:480px) {
          .usdt-login-page { padding:18px 12px; }
          .usdt-shell { padding:29px 21px;border-radius:19px; }
          .usdt-brand { margin-bottom:23px; }
          .usdt-brand-mark { width:42px;height:42px;font-size:22px; }
          .usdt-form-subtitle { margin-bottom:25px;font-size:11px; }
          .usdt-options { align-items:flex-start; }
        }
        @media(prefers-reduced-motion:reduce) {
          .usdt-login-page * { animation-duration:.01ms!important;transition-duration:.01ms!important; }
        }
      `}</style>

      <main className="usdt-shell">
        <Link to="/" className="usdt-brand" aria-label="ONPASSIVE GLOBAL home">
          <span className="usdt-brand-mark">O</span>
          <span>ONPASSIVE <span>GLOBAL</span></span>
        </Link>

        <div className="usdt-kicker">
          <ShieldCheck size={15} />
          SECURED MEMBER PORTAL
        </div>

        <h1 className="usdt-form-title">MEMBER <span>LOGIN</span></h1>
        <p className="usdt-form-subtitle">
          ENTER YOUR CREDENTIALS TO ACCESS YOUR MEMBER ACCOUNT
        </p>

        {error && <div className="usdt-error" role="alert">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="usdt-field usdt-user-wrap" ref={inputRef}>
            <label htmlFor="usdt-userid">MEMBER ID <span className="usdt-required">*</span></label>
            <div className="usdt-input-wrap">
              <User size={19} />
              <input
                id="usdt-userid"
                type="text"
                inputMode="numeric"
                placeholder="Enter your Member ID"
                value={userId}
                onChange={(e) => setUserId(e.target.value.replace(/\D/g, ""))}
                onFocus={() => setDropdownOpen(true)}
                autoComplete="username"
                required
              />
            </div>

            {dropdownOpen && filteredUsers.length > 0 && (
              <div className="usdt-saved-list">
                {filteredUsers.map((u, idx) => (
                  <button
                    type="button"
                    key={`${u.id}-${idx}`}
                    className="usdt-saved-item"
                    onClick={() => handleUserSelect(u.id)}
                  >
                    <span className="usdt-saved-id"><User size={14} />{u.id}</span>
                    <span className="usdt-saved-tag">SAVED ACCOUNT</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="usdt-field">
            <label htmlFor="usdt-password">PASSWORD <span className="usdt-required">*</span></label>
            <div className="usdt-input-wrap">
              <Lock size={19} />
              <input
                id="usdt-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="usdt-eye"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          <div className="usdt-options">
            <label className="usdt-remember">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember this account
            </label>
            <Link to="/forgot-password" className="usdt-forgot">Forgot password?</Link>
          </div>

          <button type="submit" className="usdt-submit" disabled={loading}>
            {loading ? (
              <><span className="usdt-spinner" /> VERIFYING ACCESS...</>
            ) : (
              <>LAUNCH MEMBER PORTAL <ArrowRight size={17} /></>
            )}
          </button>
        </form>

        <p className="usdt-create">
          Don’t have an ONPASSIVE GLOBAL account?{" "}
          <Link to="/register" className="usdt-create-link">Register New Account</Link>
        </p>

        <div className="usdt-footer">
          <span>Terms of Service</span> • <span>Privacy Policy</span> • <span>Disclaimer</span>
        </div>

        <div className="usdt-security">
          <ShieldCheck size={14} />
          Secure Member Portal · ONPASSIVE GLOBAL
        </div>
      </main>
    </div>
  );

};

export default UserLogin;
