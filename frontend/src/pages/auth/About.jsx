import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Globe2, ArrowRight } from "lucide-react";

export default function About() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <style>{`
        .ua-about, .ua-about * { box-sizing: border-box; }
        .ua-about {
          min-height: 100vh; display: flex; flex-direction: column;
          color: #F3FAFC; background: #071C2A;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }
        .ua-nav {
          min-height: 74px; padding: 0 5%;
          display: flex; align-items: center; justify-content: space-between; gap: 20px;
          position: sticky; top: 0; z-index: 50;
          background: rgba(7,28,42,.96);
          border-bottom: 1px solid rgba(37,216,208,.3);
          backdrop-filter: blur(14px);
        }
        .ua-brand {
          display: inline-flex; align-items: center; gap: 10px;
          color: #F4FAFC; text-decoration: none; font-size: 18px;
          font-weight: 900; letter-spacing: .4px; white-space: nowrap;
        }
        .ua-brand-mark {
          width: 40px; height: 40px; display: grid; place-items: center;
          color: #25D8D0; border: 1px solid rgba(37,216,208,.55);
          border-radius: 12px; background: linear-gradient(145deg,#124B5B,#0A2D40);
        }
        .ua-brand span { color: #25D8D0; }
        .ua-nav-links { display: flex; align-items: center; gap: 27px; }
        .ua-nav-links a {
          color: #B6CDD4; font-size: 12px; font-weight: 750;
          text-decoration: none; transition: color .2s;
        }
        .ua-nav-links a:hover, .ua-nav-links a.ua-active { color: #25D8D0; }
        .ua-nav-actions { display: flex; align-items: center; gap: 10px; }
        .ua-login, .ua-register {
          min-height: 39px; padding: 0 16px; display: inline-flex;
          align-items: center; justify-content: center; gap: 7px;
          border-radius: 9px; font-size: 11px; font-weight: 850;
          text-decoration: none; transition: .2s;
        }
        .ua-login { color: #35DED6; border: 1px solid rgba(37,216,208,.4); background: transparent; }
        .ua-register { color: #061C2A; border: 1px solid #D8B84F; background: linear-gradient(110deg,#E5CA68,#C6A43B); }
        .ua-register:hover, .ua-login:hover { transform: translateY(-2px); }
        .ua-menu {
          display: none; width: 40px; height: 40px; place-items: center;
          color: #25D8D0; background: #0D3448;
          border: 1px solid rgba(37,216,208,.4); border-radius: 9px; cursor: pointer;
        }
        .ua-main {
          flex: 1; min-height: 560px; padding: 90px 5%;
          display: grid; place-items: center; text-align: center;
          background:
            radial-gradient(ellipse at 50% 10%, rgba(37,216,208,.12), transparent 42%),
            radial-gradient(ellipse at 85% 80%, rgba(216,184,79,.07), transparent 35%),
            #071C2A;
        }
        .ua-content { width: min(760px,100%); }
        .ua-mark {
          width: 76px; height: 76px; margin: 0 auto 25px;
          display: grid; place-items: center; color: #25D8D0;
          border: 1px solid rgba(37,216,208,.55); border-radius: 24px;
          background: linear-gradient(145deg,#124B5B,#0A2D40);
          box-shadow: 0 15px 35px rgba(0,0,0,.22);
        }
        .ua-eyebrow {
          color: #D8B84F; font-size: 10px; font-weight: 900;
          letter-spacing: 2.5px; text-transform: uppercase;
        }
        .ua-main h1 {
          margin: 16px 0 17px; color: #F5FAFC;
          font-size: clamp(38px,6vw,62px); line-height: 1.08;
          font-weight: 950; letter-spacing: -2px;
        }
        .ua-main h1 span { color: #25D8D0; }
        .ua-main p {
          max-width: 610px; margin: 0 auto; color: #A9C2CB;
          font-size: 14px; line-height: 1.9;
        }
        .ua-cta {
          display: inline-flex; align-items: center; justify-content: center;
          gap: 9px; margin-top: 28px; padding: 14px 22px;
          color: #061C2A; background: linear-gradient(110deg,#E5CA68,#C6A43B);
          border: 1px solid #D8B84F; border-radius: 999px;
          font-size: 11px; font-weight: 900; text-decoration: none;
          transition: transform .2s;
        }
        .ua-cta:hover { transform: translateY(-3px); }
        .ua-footer {
          padding: 20px 5%; color: #7899A5; background: #061824;
          border-top: 1px solid rgba(37,216,208,.2);
          text-align: center; font-size: 10px;
        }
        @media(max-width:720px) {
          .ua-nav { min-height: 68px; padding: 0 18px; }
          .ua-menu { display: grid; }
          .ua-nav-actions { display: none; }
          .ua-nav-links {
            display: none; position: absolute; top: 68px; left: 0; right: 0;
            padding: 10px 20px 17px; flex-direction: column; align-items: stretch;
            gap: 0; background: #071C2A; border-bottom: 1px solid rgba(37,216,208,.3);
          }
          .ua-nav-links.ua-open { display: flex; }
          .ua-nav-links a { padding: 14px 0; border-bottom: 1px solid rgba(37,216,208,.1); }
          .ua-main { min-height: 520px; padding: 70px 6%; }
        }
      `}</style>

      <div className="ua-about">
        <header className="ua-nav">
          <Link to="/" className="ua-brand" onClick={() => setMenuOpen(false)}>
            <span className="ua-brand-mark"><Globe2 size={22} /></span>
            ONPASSIVE <span>GLOBAL</span>
          </Link>

          <nav className={`ua-nav-links ${menuOpen ? "ua-open" : ""}`}>
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/about" className="ua-active" onClick={() => setMenuOpen(false)}>About</Link>
            <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
            <Link to="/register" onClick={() => setMenuOpen(false)}>Register</Link>
          </nav>

          <div className="ua-nav-actions">
            <Link to="/login" className="ua-login">Login</Link>
            <Link to="/register" className="ua-register">Get Started <ArrowRight size={15} /></Link>
          </div>

          <button
            type="button"
            className="ua-menu"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </header>

        <main className="ua-main">
          <div className="ua-content">
            <div className="ua-mark"><Globe2 size={43} strokeWidth={1.5} /></div>
            <div className="ua-eyebrow">About Us</div>
            <h1>Welcome to <span>ONPASSIVE GLOBAL</span></h1>
            <p>
              ONPASSIVE GLOBAL is a community platform built to connect people
              through collaboration and shared purpose.
            </p>
            <Link to="/register" className="ua-cta">Get Started <ArrowRight size={16} /></Link>
          </div>
        </main>

        <footer className="ua-footer">
          © {new Date().getFullYear()} ONPASSIVE GLOBAL. All Rights Reserved.
        </footer>
      </div>
    </>
  );
}
