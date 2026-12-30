import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Globe2, ArrowRight, ArrowUpRight, Menu, X, Users, ShieldCheck } from "lucide-react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <style>{`
        .hp-home, .hp-home * { box-sizing: border-box; }
        .hp-home {
          min-height: 100vh; overflow: hidden; color: #F3FAFC;
          background: #071C2A; font-family: Inter, Arial, sans-serif;
        }
        .hp-container { width: min(1160px, 92%); margin: 0 auto; }
        .hp-header {
          position: sticky; top: 0; z-index: 1000; width: 100%;
          background: rgba(7,28,42,.96);
          border-bottom: 1px solid rgba(32,213,207,.32);
          backdrop-filter: blur(16px);
        }
        .hp-navbar {
          width: min(1240px,92%); min-height: 78px; margin: auto;
          display: flex; align-items: center; justify-content: space-between; gap: 20px;
        }
        .hp-brand { display:flex; align-items:center; gap:12px; color:inherit; text-decoration:none; }
        .hp-logo {
          width:46px; height:46px; display:grid; place-items:center; color:#25D8D0;
          border:1px solid rgba(37,216,208,.65); border-radius:15px;
          background:linear-gradient(145deg,#124B5B,#0A2D40);
        }
        .hp-brand-name { color:#F4FAFC; font-size:19px; font-weight:950; letter-spacing:-.5px; }
        .hp-brand-name span { color:#25D8D0; }
        .hp-tagline { margin-top:3px; color:#D8B84F; font-size:9px; font-weight:800; letter-spacing:2.5px; }
        .hp-nav { display:flex; align-items:center; gap:30px; }
        .hp-nav a { color:#B6CDD4; text-decoration:none; font-size:13px; font-weight:750; transition:color .2s; }
        .hp-nav a:hover { color:#25D8D0; }
        .hp-nav .hp-join {
          padding:12px 21px; color:#061C2A;
          border:1px solid #D8B84F; border-radius:999px;
          background:linear-gradient(120deg,#E5CA68,#C6A43B);
        }
        .hp-nav .hp-join:hover { color:#061C2A; transform:translateY(-2px); }
        .hp-menu-btn {
          display:none; padding:9px; color:#25D8D0;
          border:1px solid rgba(37,216,208,.4); border-radius:11px;
          background:#0D3448; cursor:pointer;
        }
        .hp-hero {
          position:relative; min-height:calc(100vh - 79px); display:flex;
          align-items:center; padding:90px 0 105px; isolation:isolate;
        }
        .hp-hero::before {
          content:""; position:absolute; z-index:-1; width:520px; height:520px;
          top:4%; right:-180px; border-radius:50%;
          background:rgba(25,190,190,.12); filter:blur(90px); pointer-events:none;
        }
        .hp-hero-grid {
          display:grid; grid-template-columns:1.08fr .92fr; align-items:center; gap:65px;
        }
        .hp-pill {
          display:inline-flex; align-items:center; gap:9px; padding:10px 15px;
          color:#37DED6; border:1px solid rgba(37,216,208,.35); border-radius:999px;
          background:rgba(14,61,77,.65); font-size:10px; font-weight:900; letter-spacing:1.4px;
        }
        .hp-hero h1 {
          margin:25px 0 0; color:#F5FAFC; font-size:clamp(42px,6vw,72px);
          font-weight:950; line-height:1.08; letter-spacing:-2.8px;
        }
        .hp-gradient-text { display:block; color:#25D8D0; }
        .hp-hero-desc { max-width:560px; margin-top:22px; color:#A9C2CB; font-size:16px; line-height:1.9; }
        .hp-actions { display:flex; flex-wrap:wrap; gap:13px; margin-top:31px; }
        .hp-btn {
          display:inline-flex; align-items:center; justify-content:center; gap:10px;
          padding:15px 23px; border-radius:999px; text-decoration:none;
          font-size:12px; font-weight:900; transition:transform .2s, box-shadow .2s;
        }
        .hp-btn:hover { transform:translateY(-3px); }
        .hp-btn-primary {
          color:#061C2A; border:1px solid #E5CA68;
          background:linear-gradient(120deg,#E5CA68,#C6A43B);
          box-shadow:0 10px 25px rgba(216,184,79,.15);
        }
        .hp-btn-outline { color:#35DED6; border:1px solid rgba(37,216,208,.5); background:rgba(13,52,72,.65); }
        .hp-trust { display:flex; flex-wrap:wrap; gap:22px; margin-top:27px; color:#A9C2CB; font-size:11px; font-weight:750; }
        .hp-trust span { display:flex; align-items:center; gap:7px; }
        .hp-trust svg { color:#D8B84F; }
        .hp-visual { position:relative; width:100%; max-width:470px; margin:auto; }
        .hp-visual-card {
          position:relative; overflow:hidden; padding:48px 30px; text-align:center;
          border:1px solid rgba(37,216,208,.55); border-radius:30px;
          background:linear-gradient(145deg,#12485A 0%,#0D3448 55%,#09283A 100%);
          box-shadow:0 25px 65px rgba(0,0,0,.28);
        }
        .hp-visual-card::before {
          content:""; position:absolute; width:260px; height:260px; top:-145px; right:-90px;
          border:1px solid rgba(37,216,208,.2); border-radius:50%;
          box-shadow:0 0 0 18px rgba(37,216,208,.025);
        }
        .hp-globe {
          position:relative; z-index:1; width:112px; height:112px; display:grid;
          place-items:center; margin:auto; color:#2BE0D7;
          border:2px solid #D8B84F; border-radius:50%; background:rgba(5,31,46,.5);
        }
        .hp-visual-label { margin-top:30px; color:#D8B84F; font-size:10px; font-weight:900; letter-spacing:4px; }
        .hp-visual-card h2 { margin:12px 0 0; color:#F5FAFC; font-size:clamp(30px,4vw,42px); font-weight:950; line-height:1.15; }
        .hp-visual-card h2 span { display:block; color:#25D8D0; }
        .hp-visual-card p { max-width:330px; margin:17px auto 0; color:#B7CED5; font-size:13px; line-height:1.8; }
        .hp-visual-bottom {
          display:flex; justify-content:center; align-items:center; gap:10px;
          margin-top:28px; padding-top:20px; color:#D8B84F;
          border-top:1px solid rgba(216,184,79,.25); font-size:10px; font-weight:900; letter-spacing:1.5px;
        }
        .hp-footer { padding:22px 0; color:#7899A5; border-top:1px solid rgba(37,216,208,.2); background:#061824; text-align:center; font-size:11px; }
        @media(max-width:850px) {
          .hp-hero-grid { grid-template-columns:1fr 1fr; gap:35px; }
          .hp-hero h1 { font-size:clamp(38px,5vw,56px); }
        }
        @media(max-width:650px) {
          .hp-navbar { min-height:70px; }
          .hp-logo { width:41px; height:41px; }
          .hp-brand-name { font-size:16px; }
          .hp-menu-btn { display:block; }
          .hp-nav {
            display:none; position:absolute; top:70px; left:0; width:100%; padding:22px 5%;
            flex-direction:column; align-items:stretch; gap:19px;
            border-bottom:1px solid rgba(37,216,208,.3); background:#071C2A;
          }
          .hp-nav.hp-nav-open { display:flex; }
          .hp-nav .hp-join { text-align:center; }
          .hp-hero { min-height:auto; padding:75px 0 85px; }
          .hp-hero-grid { grid-template-columns:1fr; gap:55px; }
          .hp-hero h1 { font-size:44px; letter-spacing:-1.8px; }
          .hp-hero-desc { font-size:14px; }
          .hp-actions { flex-direction:column; }
          .hp-btn { width:100%; }
          .hp-trust { justify-content:center; gap:13px; }
          .hp-visual-card { padding:38px 20px; }
        }
        @media(prefers-reduced-motion:reduce) {
          .hp-home *, .hp-home *::before, .hp-home *::after { animation:none !important; transition:none !important; }
        }
      `}</style>

      <div className="hp-home">
        <header className="hp-header">
          <div className="hp-navbar">
            <Link to="/" className="hp-brand" onClick={() => setMenuOpen(false)}>
              <div className="hp-logo"><Globe2 size={27} /></div>
              <div>
                <div className="hp-brand-name">ONPASSIVE <span>GLOBAL</span></div>
                <div className="hp-tagline">GLOBAL COMMUNITY</div>
              </div>
            </Link>

            <nav className={`hp-nav ${menuOpen ? "hp-nav-open" : ""}`}>
              <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
              <Link to="/about" onClick={() => setMenuOpen(false)}>About Us</Link>
              <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" className="hp-join" onClick={() => setMenuOpen(false)}>
                Join Now <ArrowUpRight size={16} />
              </Link>
            </nav>

            <button
              type="button"
              className="hp-menu-btn"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </header>

        <main>
          <section className="hp-hero">
            <div className="hp-container hp-hero-grid">
              <div>
                <div className="hp-pill"><Globe2 size={15} /> WELCOME TO ONPASSIVE GLOBAL</div>
                <h1>Welcome to<span className="hp-gradient-text">ONPASSIVE GLOBAL.</span></h1>
                <p className="hp-hero-desc">
                  A global community built around connection, collaboration and a shared purpose.
                  Get to know our platform and connect with the community.
                </p>
                <div className="hp-actions">
                  <Link to="/register" className="hp-btn hp-btn-primary">GET STARTED <ArrowRight size={18} /></Link>
                  <Link to="/about" className="hp-btn hp-btn-outline">ABOUT US <ArrowUpRight size={17} /></Link>
                </div>
                <div className="hp-trust">
                  <span><ShieldCheck size={16} /> Clear Information</span>
                  <span><Users size={16} /> Global Community</span>
                </div>
              </div>

              <div className="hp-visual">
                <div className="hp-visual-card">
                  <div className="hp-globe"><Globe2 size={64} strokeWidth={1.4} /></div>
                  <div className="hp-visual-label">WELCOME TO</div>
                  <h2>ONPASSIVE<span>GLOBAL</span></h2>
                  <p>Connecting people through community, collaboration and a shared vision.</p>
                  <div className="hp-visual-bottom"><Users size={17} /> ONE GLOBAL COMMUNITY</div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="hp-footer">
          <div className="hp-container">© {new Date().getFullYear()} ONPASSIVE GLOBAL. All Rights Reserved.</div>
        </footer>
      </div>
    </>
  );
}
