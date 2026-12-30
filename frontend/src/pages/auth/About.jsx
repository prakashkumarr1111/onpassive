import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Menu, X, ArrowRight, ShieldCheck, Users, LayoutDashboard,
  Wallet, Network, Compass, Fingerprint, CircleDollarSign,
  ChartNoAxesCombined, KeyRound, Globe2, CheckCircle2, Sparkles,
  Layers3, LockKeyhole, UserRound, MoveUpRight
} from 'lucide-react';

export default function About() {
  const [menuOpen, setMenuOpen] = useState(false);

  const platformFeatures = [
    {
      icon: <LayoutDashboard size={23} />,
      title: 'One clear workspace',
      description: 'Find your account overview and the platform tools available to you in a single dashboard.'
    },
    {
      icon: <ShieldCheck size={23} />,
      title: 'Account controls',
      description: 'Use your personal sign-in and account settings to manage access to your profile.'
    },
    {
      icon: <Network size={23} />,
      title: 'Connected members',
      description: 'Explore member connections and the community information available within the platform.'
    },
    {
      icon: <ChartNoAxesCombined size={23} />,
      title: 'Activity overview',
      description: 'Review the account activity and records presented in your member area.'
    }
  ];

  const journey = [
    {
      number: '01',
      icon: <UserRound size={22} />,
      title: 'Set up your profile',
      description: 'Create your account and complete the registration details requested by the platform.'
    },
    {
      number: '02',
      icon: <Fingerprint size={22} />,
      title: 'Enter your workspace',
      description: 'Sign in securely to reach your personal dashboard and account information.'
    },
    {
      number: '03',
      icon: <Compass size={22} />,
      title: 'Explore the tools',
      description: 'Navigate the available features, member area and account resources.'
    }
  ];

  return (
    <div className="usdt-about">
      <style>{`
        .usdt-about {
          --ua-bg: #191614;
          --ua-panel: #241e19;
          --ua-card: #30251f;
          --ua-card2: #44352c;
          --ua-accent: #c2a98f;
          --ua-accent2: #b69a7e;
          --ua-muted: #aa9b8e;
          --ua-line: rgba(194,169,143,.17);
          background: var(--ua-bg);
          color: #fff;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          overflow: hidden;
          width: 100%;
        }
        .usdt-about *, .usdt-about *::before, .usdt-about *::after { box-sizing: border-box; }
        .usdt-about a { text-decoration: none; }
        .usdt-about button { font: inherit; }
        .ua-nav {
          min-height: 78px;
          padding: 0 clamp(18px, 6.5vw, 100px);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          background: rgba(25,22,20,.94);
          border-bottom: 1px solid var(--ua-line);
          position: sticky;
          top: 0;
          z-index: 50;
          backdrop-filter: blur(14px);
        }
        .ua-brand {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          color: #fff;
          font-size: 20px;
          font-weight: 900;
          letter-spacing: 1.2px;
          white-space: nowrap;
        }
        .ua-brand-mark {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          color: #191614;
          background: linear-gradient(145deg, #d7c3ad, #987b61);
          border-radius: 12px;
        }
        .ua-brand span { color: var(--ua-accent); }
        .ua-nav-links { display: flex; align-items: center; gap: 30px; }
        .ua-nav-links a {
          color: #b6a99d;
          font-size: 12px;
          font-weight: 700;
          transition: color .2s;
        }
        .ua-nav-links a:hover, .ua-nav-links a.ua-active { color: #e2cdb7; }
        .ua-nav-actions { display: flex; align-items: center; gap: 10px; }
        .ua-login, .ua-register {
          min-height: 40px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 0 16px;
          border-radius: 9px;
          font-size: 11px;
          font-weight: 850;
          transition: .2s;
        }
        .ua-login { color: #e1d2c3; border: 1px solid var(--ua-line); background: transparent; }
        .ua-login:hover { background: var(--ua-card); border-color: var(--ua-accent); }
        .ua-register { color: #1c1713; background: linear-gradient(110deg,#c2a98f,#987b61); }
        .ua-register:hover { transform: translateY(-2px); filter: brightness(1.08); }
        .ua-menu {
          display: none;
          width: 40px;
          height: 40px;
          place-items: center;
          color: var(--ua-accent);
          background: var(--ua-card);
          border: 1px solid var(--ua-line);
          border-radius: 9px;
          cursor: pointer;
        }
        .ua-hero {
          min-height: 570px;
          padding: 88px clamp(20px, 7vw, 110px);
          display: flex;
          align-items: center;
          position: relative;
          isolation: isolate;
          background:
            radial-gradient(ellipse at 78% 25%, rgba(194,169,143,.14), transparent 34%),
            linear-gradient(115deg, #191614 0%, #30251f 58%, #44352c 100%);
        }
        .ua-hero::before {
          content: "";
          position: absolute;
          z-index: -1;
          width: 620px;
          height: 620px;
          right: -190px;
          top: -250px;
          border: 1px solid rgba(226,208,188,.12);
          border-radius: 50%;
          box-shadow: 0 0 0 42px rgba(226,208,188,.025), 0 0 0 88px rgba(226,208,188,.018);
        }
        .ua-hero-inner {
          width: 100%;
          max-width: 1180px;
          margin: auto;
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          align-items: center;
          gap: 60px;
          position: relative;
          z-index: 1;
        }
        .ua-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 13px;
          color: #d9c5af;
          border: 1px solid rgba(194,169,143,.25);
          background: rgba(25,22,20,.35);
          border-radius: 30px;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 1.7px;
          text-transform: uppercase;
        }
        .ua-hero h1 {
          max-width: 680px;
          color: #fff;
          font-size: clamp(42px, 5.5vw, 68px);
          line-height: 1.06;
          letter-spacing: -2.8px;
          font-weight: 880;
          margin: 24px 0 20px;
        }
        .ua-hero h1 span { color: var(--ua-accent); }
        .ua-hero-copy {
          max-width: 560px;
          color: #c2b5a9;
          font-size: 14px;
          line-height: 1.9;
          margin: 0 0 29px;
        }
        .ua-hero-actions { display: flex; flex-wrap: wrap; gap: 12px; }
        .ua-primary, .ua-secondary {
          min-height: 48px;
          padding: 0 19px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border-radius: 10px;
          font-size: 11px;
          font-weight: 900;
          transition: .2s;
        }
        .ua-primary { color: #1b1612; background: linear-gradient(110deg,#c2a98f,#987b61); }
        .ua-primary:hover { transform: translateY(-2px); filter: brightness(1.08); }
        .ua-secondary { color: #e4d6c8; border: 1px solid rgba(194,169,143,.32); background: rgba(25,22,20,.25); }
        .ua-secondary:hover { background: rgba(194,169,143,.1); }
        .ua-hero-visual { min-height: 360px; display: grid; place-items: center; position: relative; }
        .ua-orbit {
          width: min(310px, 75vw);
          aspect-ratio: 1;
          border-radius: 50%;
          border: 1px solid rgba(226,208,188,.25);
          display: grid;
          place-items: center;
          position: relative;
          background: radial-gradient(circle, rgba(194,169,143,.12), rgba(25,22,20,.12) 68%);
          box-shadow: 0 0 0 24px rgba(194,169,143,.025), 0 0 70px rgba(0,0,0,.2);
        }
        .ua-orbit::before, .ua-orbit::after {
          content: "";
          position: absolute;
          inset: 22px;
          border: 1px dashed rgba(226,208,188,.22);
          border-radius: 50%;
        }
        .ua-orbit::after { inset: 50px; border-style: solid; opacity: .55; }
        .ua-orbit-core {
          width: 142px;
          height: 142px;
          display: grid;
          place-items: center;
          color: #1d1814;
          background: linear-gradient(145deg,#dfcbb5,#9d8065);
          border-radius: 38px;
          transform: rotate(-8deg);
          box-shadow: 0 22px 50px rgba(0,0,0,.35);
          position: relative;
          z-index: 1;
        }
        .ua-float {
          position: absolute;
          width: 52px;
          height: 52px;
          display: grid;
          place-items: center;
          color: #dfcbb5;
          background: #30251f;
          border: 1px solid rgba(194,169,143,.28);
          border-radius: 15px;
          box-shadow: 0 12px 30px rgba(0,0,0,.25);
        }
        .ua-float.one { top: 22px; left: 5px; }
        .ua-float.two { top: 65px; right: -8px; }
        .ua-float.three { bottom: 17px; left: 28px; }
        .ua-section { padding: 88px clamp(20px, 7vw, 110px); }
        .ua-section-inner { max-width: 1180px; margin: auto; }
        .ua-section-heading { max-width: 680px; text-align: center; margin: 0 auto 45px; }
        .ua-section-tag {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #d3b99f;
          background: rgba(194,169,143,.09);
          border: 1px solid rgba(194,169,143,.17);
          border-radius: 30px;
          padding: 8px 12px;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 1.3px;
          text-transform: uppercase;
          margin-bottom: 15px;
        }
        .ua-section-heading h2 {
          color: #fff;
          font-size: clamp(29px, 4vw, 42px);
          line-height: 1.16;
          letter-spacing: -1.5px;
          margin: 0 0 13px;
        }
        .ua-section-heading p { color: var(--ua-muted); font-size: 13px; line-height: 1.85; margin: 0; }
        .ua-overview { background: #1e1915; }
        .ua-overview-grid {
          display: grid;
          grid-template-columns: .9fr 1.1fr;
          align-items: center;
          gap: 65px;
        }
        .ua-overview-art {
          min-height: 360px;
          display: grid;
          place-items: center;
          position: relative;
          overflow: hidden;
          border-radius: 22px;
          border: 1px solid var(--ua-line);
          background:
            radial-gradient(circle at 50% 50%, rgba(194,169,143,.17), transparent 40%),
            linear-gradient(145deg,#30251f,#241e19);
        }
        .ua-overview-art::before {
          content: "";
          width: 255px;
          height: 255px;
          border: 1px solid rgba(194,169,143,.2);
          border-radius: 50%;
          position: absolute;
          box-shadow: 0 0 0 35px rgba(194,169,143,.025), 0 0 0 70px rgba(194,169,143,.018);
        }
        .ua-overview-art-icon {
          width: 140px;
          height: 140px;
          display: grid;
          place-items: center;
          position: relative;
          color: #1b1612;
          background: linear-gradient(145deg,#d9c4ad,#987b61);
          border-radius: 35px;
          transform: rotate(-7deg);
          box-shadow: 0 20px 50px rgba(0,0,0,.3);
        }
        .ua-overview-stamp {
          position: absolute;
          right: 20px;
          bottom: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
          color: #e0cfbd;
          background: #44352c;
          border: 1px solid var(--ua-line);
          border-radius: 10px;
          padding: 12px 14px;
          font-size: 10px;
          font-weight: 800;
        }
        .ua-overview-copy .ua-section-tag { margin-bottom: 17px; }
        .ua-overview-copy h2 {
          color: #fff;
          font-size: clamp(29px, 3.7vw, 39px);
          line-height: 1.18;
          letter-spacing: -1.4px;
          margin: 0 0 17px;
        }
        .ua-overview-copy h2 span { color: var(--ua-accent); }
        .ua-overview-copy p { color: var(--ua-muted); font-size: 13px; line-height: 1.95; margin: 0 0 13px; }
        .ua-checks { display: grid; gap: 12px; margin-top: 22px; }
        .ua-check { display: flex; align-items: center; gap: 10px; color: #d9cabc; font-size: 12px; font-weight: 700; }
        .ua-check svg { color: var(--ua-accent); flex-shrink: 0; }
        .ua-features { background: var(--ua-bg); }
        .ua-feature-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; }
        .ua-feature-card {
          min-height: 220px;
          padding: 25px 21px;
          border: 1px solid var(--ua-line);
          border-radius: 16px;
          background: linear-gradient(150deg,#30251f,#241e19);
          transition: transform .22s, border-color .22s, background .22s;
        }
        .ua-feature-card:hover { transform: translateY(-5px); border-color: rgba(194,169,143,.45); background: #352920; }
        .ua-feature-icon {
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
          color: #d9c4ad;
          background: rgba(194,169,143,.11);
          border: 1px solid rgba(194,169,143,.16);
          border-radius: 13px;
          margin-bottom: 19px;
        }
        .ua-feature-card h3 { color: #f5eee8; font-size: 15px; margin: 0 0 9px; }
        .ua-feature-card p { color: #a99a8d; font-size: 11px; line-height: 1.8; margin: 0; }
        .ua-principles { background: #211b17; }
        .ua-principle-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 18px; }
        .ua-principle {
          padding: 30px;
          display: flex;
          gap: 18px;
          border: 1px solid var(--ua-line);
          border-radius: 16px;
          background: #2b221c;
        }
        .ua-principle-icon {
          width: 50px;
          height: 50px;
          flex: 0 0 50px;
          display: grid;
          place-items: center;
          color: #d9c4ad;
          background: #44352c;
          border-radius: 14px;
        }
        .ua-principle h3 { color: #f5eee8; font-size: 17px; margin: 2px 0 8px; }
        .ua-principle p { color: #aa9b8e; font-size: 12px; line-height: 1.8; margin: 0; }
        .ua-journey { background: #191614; }
        .ua-journey-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 18px; }
        .ua-journey-card {
          position: relative;
          padding: 28px;
          border: 1px solid var(--ua-line);
          border-radius: 16px;
          background: linear-gradient(145deg,#30251f,#241e19);
        }
        .ua-journey-number { position: absolute; top: 19px; right: 21px; color: rgba(194,169,143,.23); font-size: 31px; font-weight: 950; }
        .ua-journey-icon {
          width: 49px;
          height: 49px;
          display: grid;
          place-items: center;
          color: #1b1612;
          background: linear-gradient(145deg,#d9c4ad,#987b61);
          border-radius: 13px;
          margin-bottom: 22px;
        }
        .ua-journey-card h3 { color: #f5eee8; font-size: 16px; margin: 0 0 9px; }
        .ua-journey-card p { color: #a99a8d; font-size: 11px; line-height: 1.8; margin: 0; }
        .ua-cta { padding: 20px clamp(20px,7vw,110px) 85px; background: #191614; }
        .ua-cta-inner {
          max-width: 1180px;
          margin: auto;
          padding: 48px clamp(25px,5vw,60px);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 28px;
          border: 1px solid rgba(194,169,143,.22);
          border-radius: 20px;
          background:
            radial-gradient(ellipse at 95% 0%,rgba(194,169,143,.16),transparent 34%),
            linear-gradient(110deg,#30251f,#44352c);
        }
        .ua-cta-copy h2 { color: #fff; font-size: clamp(25px,3.5vw,37px); letter-spacing: -1.2px; margin: 0 0 10px; }
        .ua-cta-copy p { max-width: 580px; color: #c0b2a5; font-size: 12px; line-height: 1.8; margin: 0; }
        .ua-cta-link {
          flex-shrink: 0;
          min-height: 48px;
          padding: 0 19px;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #1b1612;
          background: linear-gradient(110deg,#c2a98f,#987b61);
          border-radius: 10px;
          font-size: 11px;
          font-weight: 900;
          transition: .2s;
        }
        .ua-cta-link:hover { transform: translateY(-2px); filter: brightness(1.08); }
        .ua-footer { padding: 54px clamp(20px,7vw,110px) 22px; background: #14110f; border-top: 1px solid var(--ua-line); }
        .ua-footer-inner {
          max-width: 1180px;
          margin: auto;
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr;
          gap: 45px;
          padding-bottom: 35px;
        }
        .ua-footer-brand { display: flex; align-items: center; gap: 10px; color: #fff; font-size: 19px; font-weight: 900; letter-spacing: 1px; margin-bottom: 15px; }
        .ua-footer-brand span { color: var(--ua-accent); }
        .ua-footer-mark { width: 35px; height: 35px; display: grid; place-items: center; color: #d9c4ad; background: #30251f; border: 1px solid var(--ua-line); border-radius: 10px; }
        .ua-footer-about p { max-width: 350px; color: #94877c; font-size: 11px; line-height: 1.9; margin: 0; }
        .ua-footer-col h4 { color: #d0b79e; font-size: 11px; letter-spacing: .8px; margin: 5px 0 18px; text-transform: uppercase; }
        .ua-footer-col a { display: flex; align-items: center; gap: 5px; color: #a99b8e; font-size: 11px; margin-bottom: 13px; transition: color .2s; }
        .ua-footer-col a:hover { color: #fff; }
        .ua-footer-bottom {
          max-width: 1180px;
          margin: auto;
          padding-top: 19px;
          border-top: 1px solid rgba(194,169,143,.12);
          display: flex;
          justify-content: space-between;
          gap: 15px;
          color: #766b61;
          font-size: 10px;
        }
        @media (max-width: 980px) {
          .ua-hero { padding-left: 5%; padding-right: 5%; }
          .ua-hero-inner { gap: 25px; }
          .ua-feature-grid { grid-template-columns: repeat(2,1fr); }
          .ua-section { padding-left: 5%; padding-right: 5%; }
        }
        @media (max-width: 720px) {
          .ua-nav { min-height: 68px; padding: 0 18px; }
          .ua-menu { display: grid; }
          .ua-nav-actions { display: none; }
          .ua-nav-links {
            display: none;
            position: absolute;
            top: 68px;
            left: 0;
            right: 0;
            padding: 10px 20px 17px;
            flex-direction: column;
            align-items: stretch;
            gap: 0;
            background: #211b17;
            border-bottom: 1px solid var(--ua-line);
            box-shadow: 0 15px 30px rgba(0,0,0,.3);
          }
          .ua-nav-links.ua-open { display: flex; }
          .ua-nav-links a { padding: 14px 0; border-bottom: 1px solid rgba(194,169,143,.1); }
          .ua-hero { min-height: auto; padding-top: 65px; padding-bottom: 45px; }
          .ua-hero-inner { grid-template-columns: 1fr; gap: 12px; }
          .ua-hero h1 { font-size: clamp(39px,10vw,54px); }
          .ua-hero-visual { min-height: 290px; }
          .ua-orbit { width: 245px; }
          .ua-orbit-core { width: 115px; height: 115px; border-radius: 30px; }
          .ua-overview-grid { grid-template-columns: 1fr; gap: 35px; }
          .ua-overview-art { min-height: 300px; }
          .ua-principle-grid { grid-template-columns: 1fr; }
          .ua-journey-grid { grid-template-columns: 1fr; }
          .ua-cta-inner { align-items: flex-start; flex-direction: column; }
          .ua-footer-inner { grid-template-columns: 1fr 1fr; gap: 28px; }
          .ua-footer-about { grid-column: 1 / -1; }
          .ua-footer-bottom { flex-direction: column; }
        }
        @media (max-width: 430px) {
          .ua-brand { font-size: 17px; }
          .ua-brand-mark { width: 34px; height: 34px; }
          .ua-hero h1 { font-size: 38px; letter-spacing: -1.8px; }
          .ua-feature-grid { grid-template-columns: 1fr; }
          .ua-feature-card { min-height: auto; }
          .ua-section { padding-top: 65px; padding-bottom: 65px; }
          .ua-principle { padding: 22px; }
          .ua-footer-inner { grid-template-columns: 1fr; }
          .ua-footer-about { grid-column: auto; }
        }
      `}</style>

      <header className="ua-nav">
        <Link to="/" className="ua-brand" onClick={() => setMenuOpen(false)}>
          <span className="ua-brand-mark"><Layers3 size={20} /></span>
          USDT <span>PORTAL</span>
        </Link>

        <nav className={`ua-nav-links ${menuOpen ? 'ua-open' : ''}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/about" className="ua-active" onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/login" onClick={() => setMenuOpen(false)}>Sign in</Link>
          <Link to="/register" onClick={() => setMenuOpen(false)}>Create account</Link>
        </nav>

        <div className="ua-nav-actions">
          <Link to="/login" className="ua-login"><LockKeyhole size={14} /> Sign in</Link>
          <Link to="/register" className="ua-register">Get started <ArrowRight size={15} /></Link>
        </div>

        <button
          type="button"
          className="ua-menu"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <section className="ua-hero">
        <div className="ua-hero-inner">
          <div>
            <div className="ua-eyebrow"><Sparkles size={14} /> Inside the USDT Portal</div>
            <h1>A clearer way to manage your <span>digital account.</span></h1>
            <p className="ua-hero-copy">
              USDT Portal brings your member access, account information and available platform tools together in one organized digital space.
            </p>
            <div className="ua-hero-actions">
              <Link to="/register" className="ua-primary">Create your account <ArrowRight size={17} /></Link>
              <Link to="/login" className="ua-secondary">Access your account <MoveUpRight size={16} /></Link>
            </div>
          </div>

          <div className="ua-hero-visual" aria-hidden="true">
            <div className="ua-orbit">
              <div className="ua-orbit-core"><Wallet size={65} strokeWidth={1.6} /></div>
              <div className="ua-float one"><Users size={22} /></div>
              <div className="ua-float two"><ShieldCheck size={22} /></div>
              <div className="ua-float three"><CircleDollarSign size={22} /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="ua-section ua-overview">
        <div className="ua-section-inner ua-overview-grid">
          <div className="ua-overview-art" aria-hidden="true">
            <div className="ua-overview-art-icon"><LayoutDashboard size={72} strokeWidth={1.5} /></div>
            <div className="ua-overview-stamp"><CheckCircle2 size={17} /> Your account, organized</div>
          </div>
          <div className="ua-overview-copy">
            <div className="ua-section-tag"><Globe2 size={13} /> About the platform</div>
            <h2>Everything starts with a <span>clear view.</span></h2>
            <p>
              USDT Portal is designed as a central place for members to access their account and explore the features made available through the platform.
            </p>
            <p>
              The experience focuses on straightforward navigation, readable account information and convenient access across desktop and mobile screens.
            </p>
            <div className="ua-checks">
              <div className="ua-check"><CheckCircle2 size={17} /> Simple account navigation</div>
              <div className="ua-check"><CheckCircle2 size={17} /> Responsive member experience</div>
              <div className="ua-check"><CheckCircle2 size={17} /> Account tools in one workspace</div>
            </div>
          </div>
        </div>
      </section>

      <section className="ua-section ua-features">
        <div className="ua-section-inner">
          <div className="ua-section-heading">
            <div className="ua-section-tag"><Layers3 size={13} /> Platform overview</div>
            <h2>Designed around your account</h2>
            <p>Explore the main areas that help members navigate and use the platform.</p>
          </div>
          <div className="ua-feature-grid">
            {platformFeatures.map((feature) => (
              <article className="ua-feature-card" key={feature.title}>
                <div className="ua-feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ua-section ua-principles">
        <div className="ua-section-inner">
          <div className="ua-section-heading">
            <div className="ua-section-tag"><ShieldCheck size={13} /> Our approach</div>
            <h2>Built for clarity and control</h2>
            <p>A useful platform experience begins with clear information and accessible account tools.</p>
          </div>
          <div className="ua-principle-grid">
            <article className="ua-principle">
              <div className="ua-principle-icon"><KeyRound size={23} /></div>
              <div>
                <h3>Personal account access</h3>
                <p>Sign in to your own member area and use the account features available to your profile.</p>
              </div>
            </article>
            <article className="ua-principle">
              <div className="ua-principle-icon"><Network size={23} /></div>
              <div>
                <h3>Connected platform tools</h3>
                <p>Move between the relevant sections of your account without losing sight of your workspace.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="ua-section ua-journey">
        <div className="ua-section-inner">
          <div className="ua-section-heading">
            <div className="ua-section-tag"><Compass size={13} /> Getting started</div>
            <h2>Three steps to get moving</h2>
            <p>Start with registration, then explore your account at your own pace.</p>
          </div>
          <div className="ua-journey-grid">
            {journey.map((step) => (
              <article className="ua-journey-card" key={step.number}>
                <span className="ua-journey-number">{step.number}</span>
                <div className="ua-journey-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ua-cta">
        <div className="ua-cta-inner">
          <div className="ua-cta-copy">
            <h2>Ready to access your workspace?</h2>
            <p>Create an account to get started, or sign in if you are already a member of USDT Portal.</p>
          </div>
          <Link to="/register" className="ua-cta-link">Create account <ArrowRight size={16} /></Link>
        </div>
      </section>

      <footer className="ua-footer">
        <div className="ua-footer-inner">
          <div className="ua-footer-about">
            <div className="ua-footer-brand">
              <span className="ua-footer-mark"><Layers3 size={18} /></span>
              USDT <span>PORTAL</span>
            </div>
            <p>A digital member platform with a straightforward place to access your account and available tools.</p>
          </div>
          <div className="ua-footer-col">
            <h4>Explore</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About the platform</Link>
            <Link to="/register">Create account</Link>
            <Link to="/login">Sign in</Link>
          </div>
          <div className="ua-footer-col">
            <h4>Account</h4>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/support">Support</Link>
          </div>
        </div>
        <div className="ua-footer-bottom">
          <span>© {new Date().getFullYear()} USDT Portal. All rights reserved.</span>
          <span>Account access · Platform information</span>
        </div>
      </footer>
    </div>
  );
}
