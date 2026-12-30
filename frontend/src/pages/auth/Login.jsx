 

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
        .usdt-login-page { --navy:#062b78; --blue:#0755c8; --gold:#e8a900; --gold2:#ffd45b; --ink:#09265d; --muted:#62738f; min-height:100vh; color:var(--ink); background:#f7faff; font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif; }
        .usdt-login-page a { color:inherit; text-decoration:none; }
        .usdt-login-page button,.usdt-login-page input { font:inherit; }
        .usdt-header { min-height:78px; padding:10px clamp(18px,6vw,88px); display:flex; align-items:center; justify-content:space-between; gap:14px; background:#fff; border-bottom:3px solid var(--gold); box-shadow:0 5px 22px #09265d12; position:relative; z-index:30; }
        .usdt-brand { display:flex; align-items:center; gap:11px; color:var(--navy)!important; font-size:clamp(16px,2vw,22px); font-weight:950; letter-spacing:-.7px; }
        .usdt-brand-mark { width:43px; height:43px; display:grid; place-items:center; border-radius:50%; color:#fff; background:linear-gradient(145deg,#0c69db,#05266d); border:3px solid var(--gold); font-size:22px; font-weight:950; box-shadow:0 4px 12px #073b8c33; }
        .usdt-brand span span { color:#e5a300; }
        .usdt-header-right { display:flex; align-items:center; gap:18px; color:#64748b; font-size:12px; font-weight:650; }
        .usdt-header-link { padding:11px 17px; border:1px solid var(--gold); border-radius:999px; color:#fff!important; background:linear-gradient(110deg,#0646a8,#0872dc); font-weight:850; box-shadow:0 5px 14px #0755c82b; transition:.2s; }
        .usdt-header-link:hover { transform:translateY(-2px); box-shadow:0 8px 18px #0755c83d; }
        .usdt-main { min-height:calc(100vh - 78px); padding:clamp(28px,5vw,65px) 18px; display:grid; place-items:center; position:relative; overflow:hidden; background:radial-gradient(ellipse at 8% 8%,#dceaff 0,transparent 34%),radial-gradient(ellipse at 95% 95%,#fff0c6 0,transparent 30%),linear-gradient(135deg,#f9fbff,#eef5ff); }
        .usdt-main:before,.usdt-main:after { content:""; position:absolute; width:520px; height:520px; border:2px solid #e8ae1930; border-radius:50%; pointer-events:none; }
        .usdt-main:before { top:-390px; left:-170px; box-shadow:0 0 0 22px #0755c80a,0 0 0 45px #e8ae190a; }
        .usdt-main:after { bottom:-420px; right:-170px; box-shadow:0 0 0 22px #0755c80a,0 0 0 45px #e8ae190a; }
        .usdt-shell { width:min(1080px,100%); display:grid; grid-template-columns:1fr .88fr; position:relative; z-index:1; overflow:hidden; border:1px solid #d7e3f4; border-radius:25px; background:#fff; box-shadow:0 24px 70px #09265d1c; }
        .usdt-story { min-height:610px; padding:clamp(28px,4vw,54px); display:flex; flex-direction:column; justify-content:space-between; position:relative; overflow:hidden; border-radius:24px 0 0 24px; background:linear-gradient(145deg,#073b99 0%,#0758c7 58%,#06296e 100%); color:#fff; }
        .usdt-story:before { content:""; position:absolute; width:460px; height:460px; right:-245px; top:-240px; border:2px solid #f6c94a88; border-radius:50%; box-shadow:0 0 0 32px #ffffff0d,0 0 0 66px #f6c94a17; }
        .usdt-story:after { content:""; position:absolute; width:300px; height:300px; left:-190px; bottom:-180px; border:2px solid #ffffff30; border-radius:50%; }
        .usdt-story-top,.usdt-story-center,.usdt-story-bottom { position:relative; z-index:1; }
        .usdt-eyebrow { display:inline-flex; align-items:center; gap:8px; color:#ffe08a; font-size:10px; font-weight:900; letter-spacing:1.6px; text-transform:uppercase; }
        .usdt-story-center { margin:auto 0; padding:48px 0; }
        .usdt-emblem { width:76px; height:76px; display:grid; place-items:center; margin-bottom:28px; border:2px solid #ffda66; border-radius:22px; background:linear-gradient(145deg,#fff,#e9f2ff); color:#0751b5; box-shadow:0 12px 28px #001a4b55; }
        .usdt-story h1 { max-width:440px; margin:0 0 17px; font-size:clamp(35px,4vw,52px); line-height:1.08; letter-spacing:-1.8px; color:#fff; }
        .usdt-story h1 span { color:#ffd45b; }
        .usdt-story-copy { max-width:390px; margin:0; color:#e1edff; font-size:14px; line-height:1.85; }
        .usdt-note { max-width:390px; margin-top:30px; padding:15px 17px; border:1px solid #ffdc7770; border-radius:13px; background:#ffffff12; color:#fff2c9; font-size:12px; line-height:1.7; backdrop-filter:blur(5px); }
        .usdt-story-bottom { display:flex; align-items:center; gap:10px; color:#e6efff; font-size:10px; font-weight:800; letter-spacing:1px; }
        .usdt-story-bottom svg { color:#ffd45b; }
        .usdt-form-panel { padding:clamp(30px,4.2vw,56px); min-width:0; display:flex; flex-direction:column; justify-content:center; background:linear-gradient(180deg,#fff,#fbfdff); }
        .usdt-form-kicker { display:inline-flex; align-items:center; gap:7px; width:max-content; padding:8px 12px; border:1px solid #e8c76c; border-radius:30px; background:#fff9e9; color:#956300; font-size:9px; font-weight:950; letter-spacing:1.2px; }
        .usdt-form-title { margin:19px 0 8px; color:#082d75; font-size:34px; line-height:1.15; letter-spacing:-1.2px; }
        .usdt-form-subtitle { margin:0 0 28px; color:#71809a; font-size:12px; line-height:1.7; }
        .usdt-error { margin:0 0 18px; padding:12px 14px; border:1px solid #efb7b7; border-radius:10px; background:#fff1f1; color:#a52b2b; font-size:11px; line-height:1.6; }
        .usdt-field { margin-bottom:18px; position:relative; }
        .usdt-field label { display:block; margin:0 0 8px 2px; color:#183b76; font-size:10px; font-weight:900; letter-spacing:.8px; text-transform:uppercase; }
        .usdt-input-wrap { height:54px; display:flex; align-items:center; gap:11px; padding:0 14px; border:1px solid #d4dfef; border-radius:11px; background:#f8fbff; transition:border-color .2s,box-shadow .2s,background .2s; }
        .usdt-input-wrap:focus-within { border-color:#1c69cf; background:#fff; box-shadow:0 0 0 3px #1764c817; }
        .usdt-input-wrap>svg { flex-shrink:0; color:#1761bd; }
        .usdt-input-wrap input { width:100%; min-width:0; border:0; outline:0; background:transparent; color:#102e63; font-size:13px; }
        .usdt-input-wrap input::placeholder { color:#9aa9bd; }
        .usdt-eye { display:grid; place-items:center; padding:4px; border:0; background:transparent; color:#38649d; cursor:pointer; }
        .usdt-user-wrap { position:relative; z-index:5; }
        .usdt-saved-list { position:absolute; top:calc(100% + 7px); left:0; right:0; max-height:190px; overflow:auto; border:1px solid #cbd9ec; border-radius:11px; background:#fff; box-shadow:0 16px 36px #09265d20; }
        .usdt-saved-item { width:100%; display:flex; align-items:center; justify-content:space-between; padding:11px 13px; border:0; border-bottom:1px solid #edf1f7; background:#fff; color:#17366c; text-align:left; cursor:pointer; }
        .usdt-saved-item:last-child { border-bottom:0; }
        .usdt-saved-item:hover { background:#eff6ff; }
        .usdt-saved-id { display:flex; align-items:center; gap:9px; font-family:ui-monospace,monospace; font-size:12px; font-weight:850; }
        .usdt-saved-tag { color:#a87500; font-size:9px; font-weight:950; letter-spacing:.8px; }
        .usdt-options { display:flex; align-items:center; justify-content:space-between; gap:12px; margin:2px 0 23px; }
        .usdt-remember { display:flex; align-items:center; gap:8px; color:#61718a; font-size:11px; cursor:pointer; }
        .usdt-remember input { width:15px; height:15px; accent-color:#0755c8; }
        .usdt-forgot { color:#0755bd; font-size:11px; font-weight:850; }
        .usdt-forgot:hover,.usdt-create-link:hover { text-decoration:underline; }
        .usdt-submit { width:100%; min-height:55px; display:flex; align-items:center; justify-content:center; gap:10px; border:1px solid #e5ad19; border-radius:11px; background:linear-gradient(110deg,#0642a0,#0872db); color:#fff; font-size:11px; font-weight:950; letter-spacing:1px; cursor:pointer; box-shadow:0 8px 20px #0755c82b; transition:transform .2s,filter .2s,box-shadow .2s; }
        .usdt-submit:hover:not(:disabled) { transform:translateY(-2px); filter:brightness(1.08); box-shadow:0 11px 24px #0755c83d; }
        .usdt-submit:disabled { opacity:.65; cursor:wait; }
        .usdt-spinner { width:17px; height:17px; border:2px solid #ffffff66; border-top-color:#fff; border-radius:50%; animation:usdtSpin .7s linear infinite; }
        @keyframes usdtSpin { to { transform:rotate(360deg); } }
        .usdt-create { margin:23px 0 0; text-align:center; color:#71809a; font-size:11px; }
        .usdt-create-link { color:#0755bd; font-weight:950; }
        .usdt-security { display:flex; align-items:center; justify-content:center; gap:7px; margin-top:25px; padding-top:17px; border-top:1px solid #e5ebf4; color:#8794a8; font-size:9px; letter-spacing:.2px; }
        .usdt-security svg { color:#c28b00; }
        @media(max-width:760px) { .usdt-header { min-height:68px; padding:9px 16px; } .usdt-header-right>span { display:none; } .usdt-main { min-height:calc(100vh - 68px); padding:22px 13px; } .usdt-shell { max-width:470px; grid-template-columns:1fr; border-radius:18px; } .usdt-story { min-height:0; padding:23px; border-radius:17px 17px 0 0; } .usdt-story-top,.usdt-note,.usdt-story-bottom { display:none; } .usdt-story-center { display:flex; align-items:center; gap:15px; padding:0; margin:0; } .usdt-emblem { width:54px; height:54px; min-width:54px; margin:0; border-radius:15px; } .usdt-emblem svg { width:28px; } .usdt-story h1 { margin:0 0 5px; font-size:23px; letter-spacing:-.6px; } .usdt-story-copy { font-size:10px; line-height:1.55; } .usdt-form-panel { padding:27px 23px 25px; } .usdt-form-title { margin-top:15px; font-size:29px; } }
        @media(max-width:390px) { .usdt-brand { font-size:15px; gap:7px; } .usdt-brand-mark { width:35px; height:35px; } .usdt-header-link { padding:9px 12px; font-size:10px; } .usdt-form-panel { padding:24px 17px; } .usdt-options { align-items:flex-start; } }
        @media(prefers-reduced-motion:reduce) { .usdt-login-page * { animation-duration:.01ms!important; transition-duration:.01ms!important; } }
      `}</style>

      <header className="usdt-header">
        <Link to="/" className="usdt-brand" aria-label="ONPASSIVE GLOBAL home">
          <span className="usdt-brand-mark">O</span>
          <span>ONPASSIVE <span>GLOBAL</span></span>
        </Link>
        <div className="usdt-header-right">
          <span>New to the platform?</span>
          <Link to="/register" className="usdt-header-link">Create account <ArrowRight size={14} style={{display:"inline",verticalAlign:"middle",marginLeft:5}} /></Link>
        </div>
      </header>

      <main className="usdt-main">
        <div className="usdt-shell">
          <section className="usdt-story">
            <div className="usdt-story-top">
              <div className="usdt-eyebrow"><Sparkles size={14}/> GLOBAL MEMBER ACCESS</div>
            </div>
            <div className="usdt-story-center">
              <div className="usdt-emblem"><ShieldCheck size={39}/></div>
              <div>
                <h1>Welcome to<br/><span>ONPASSIVE GLOBAL.</span></h1>
                <p className="usdt-story-copy">Sign in to access your member account and explore your ONPASSIVE GLOBAL dashboard.</p>
                <div className="usdt-note">Your global member journey starts here. Please use your registered credentials to securely access your account.</div>
              </div>
            </div>
            <div className="usdt-story-bottom"><ShieldCheck size={17}/> ONPASSIVE GLOBAL MEMBER PORTAL</div>
          </section>

          <section className="usdt-form-panel">
            <div className="usdt-form-kicker"><User size={13}/> MEMBER SIGN IN</div>
            <h2 className="usdt-form-title">Welcome back</h2>
            <p className="usdt-form-subtitle">Enter your account details to continue to your dashboard.</p>

            {error && <div className="usdt-error" role="alert">{error}</div>}

            <form onSubmit={handleLogin}>
              <div className="usdt-field usdt-user-wrap" ref={inputRef}>
                <label htmlFor="usdt-userid">User ID</label>
                <div className="usdt-input-wrap">
                  <User size={18}/>
                  <input id="usdt-userid" type="text" inputMode="numeric" placeholder="Enter your user ID" value={userId} onChange={(e)=>setUserId(e.target.value.replace(/\D/g,""))} onFocus={()=>setDropdownOpen(true)} autoComplete="username" required />
                </div>
                {dropdownOpen && filteredUsers.length > 0 && (
                  <div className="usdt-saved-list">
                    {filteredUsers.map((u,idx)=>(
                      <button type="button" key={`${u.id}-${idx}`} className="usdt-saved-item" onClick={()=>handleUserSelect(u.id)}>
                        <span className="usdt-saved-id"><User size={14}/>{u.id}</span>
                        <span className="usdt-saved-tag">SAVED ACCOUNT</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="usdt-field">
                <label htmlFor="usdt-password">Password</label>
                <div className="usdt-input-wrap">
                  <Lock size={18}/>
                  <input id="usdt-password" type={showPassword?"text":"password"} placeholder="Enter your password" value={password} onChange={(e)=>setPassword(e.target.value)} autoComplete="current-password" required />
                  <button type="button" className="usdt-eye" onClick={()=>setShowPassword(!showPassword)} aria-label={showPassword?"Hide password":"Show password"}>
                    {showPassword?<EyeOff size={18}/>:<Eye size={18}/>}
                  </button>
                </div>
              </div>

              <div className="usdt-options">
                <label className="usdt-remember"><input type="checkbox" checked={rememberMe} onChange={(e)=>setRememberMe(e.target.checked)}/> Remember this account</label>
                <Link to="/forgot-password" className="usdt-forgot">Forgot password?</Link>
              </div>

              <button type="submit" className="usdt-submit" disabled={loading}>
                {loading?<><span className="usdt-spinner"/> VERIFYING ACCESS...</>:<>CONTINUE TO ACCOUNT <ArrowRight size={17}/></>}
              </button>
            </form>

            <p className="usdt-create">Don’t have an account? <Link to="/register" className="usdt-create-link">Create one here</Link></p>
            <div className="usdt-security"><ShieldCheck size={15}/> Secure member sign-in · ONPASSIVE GLOBAL</div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default UserLogin;
