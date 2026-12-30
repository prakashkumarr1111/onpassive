 

import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { useLocation, Link } from 'react-router-dom';
import {
  Gauge, ContactRound, UsersRound, GitFork, Activity, Wallet,
  CirclePlus, ArrowDownCircle, BadgeIndianRupee, Layers3,
  ArrowUpFromLine, ScrollText, SlidersHorizontal, Send,
  Receipt, CircleHelp, X, ChevronRight, ShieldCheck,
  BellDot, Orbit, Command, Sparkle
} from 'lucide-react';

const SidebarLink = ({ item, active, badge, onNavigate }) => {
  const Icon = item.icon;
  const content = (
    <>
      <span className={`portal-nav-symbol ${active ? 'portal-nav-symbol-active' : ''}`}>
        <Icon size={17} strokeWidth={1.85} />
      </span>
      <span className="portal-nav-copy">{item.label}</span>
      {item.tag && <span className="portal-nav-tag">{item.tag}</span>}
      {badge > 0 && <span className="portal-nav-count">{badge > 99 ? '99+' : badge}</span>}
      <ChevronRight size={14} className="portal-nav-arrow" />
    </>
  );

  const className = `portal-nav-link${active ? ' portal-nav-link-active' : ''}`;
  return item.path && item.path !== '#' ? (
    <Link to={item.path} onClick={onNavigate} className={className}>{content}</Link>
  ) : (
    <button type="button" onClick={onNavigate} className={className}>{content}</button>
  );
};

const Sidebar = ({ user, isOpen, setIsOpen }) => {
  const location = useLocation();
  const [notifCount, setNotifCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const fetchNotifCount = async () => {
      if (!user?.userId) {
        setNotifCount(0);
        return;
      }
      try {
        const res = await api.get(
          `/admin/notifications/count/${user.userId}?t=${Date.now()}`
        );
        if (!cancelled) setNotifCount(res.data.count || 0);
      } catch (err) {
        if (!cancelled) console.log('Notification error', err);
      }
    };

    fetchNotifCount();
    const interval = window.setInterval(fetchNotifCount, 15000);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [user?.userId]);

  useEffect(() => {
    if (window.innerWidth < 1024) {
      document.body.style.overflow = isOpen ? 'hidden' : 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const menuGroups = [
    {
      section: 'MAIN',
      items: [
        { label: 'Overview', icon: Gauge, path: '/dashboard' },
        { label: 'Wallet', icon: Wallet, path: '/wallet-history' },
        { label: 'Deposit', icon: ArrowDownCircle, path: '/deposit-history' },
        { label: 'Withdraw', icon: ArrowUpFromLine, path: '/withdrawals' },
        { label: 'P2P Transfer', icon: Send, path: '/my-transfers' },
        { label: 'Activity', icon: Activity, path: '/transaction-details' },
      ],
    },
    {
      section: 'PACKAGE',
      items: [
        { label: 'Packages', icon: Layers3, path: '/topup-details', tag: 'PLAN' },
        { label: 'Activate a Member', icon: CirclePlus, path: '/topup-details', tag: '10%' },
      ],
    },
    {
      section: 'NETWORK',
      items: [
        { label: 'International Team', icon: Orbit, path: '/all-team', tag: '25 LVL' },
        { label: 'Direct Team', icon: UsersRound, path: '/direct-team' },
         { label: 'Team Leadership Bonus', icon: BadgeIndianRupee, path: '/level-income' },
        { label: 'Reports', icon: ScrollText, path: '/direct-income' },
      ],
    },
    {
      section: 'ACCOUNT',
      items: [
        { label: 'Investor Profile', icon: ContactRound, path: '/profile' },
        { label: 'Change Password', icon: ShieldCheck, path: '/profile' },
      ],
    },
    {
      section: 'MORE',
      items: [
        { label: 'Top-up History', icon: CirclePlus, path: '/topup-details' },
        { label: 'Deposit History', icon: ArrowDownCircle, path: '/deposit-history' },
        { label: 'Direct Income', icon: BadgeIndianRupee, path: '/direct-income' },
        { label: 'Level Income', icon: Layers3, path: '/level-income' },
        { label: 'Withdrawal History', icon: ScrollText, path: '/all-withdrawals' },
        { label: 'Wallet Controls', icon: SlidersHorizontal, path: '/credit-to-wallet' },
        // { label: 'Support Desk', icon: CircleHelp, path: '/support' },
      ],
    },
  ];

  const isActive = (path) => {
    const current = location.pathname.replace(/\/+$/, '') || '/';
    const target = path.replace(/\/+$/, '') || '/';
    return current === target || (target !== '/dashboard' && current.startsWith(`${target}/`));
  };

  const closeOnMobile = () => {
    if (window.innerWidth < 1024) setIsOpen(false);
  };

  return (
    <>
      <style>{`
        .portal-sidebar,
        .portal-sidebar * { box-sizing: border-box; }
        .portal-sidebar {
          --ps-blue: #0b3478;
          --ps-blue-deep: #08275d;
          --ps-blue-soft: #eaf1fc;
          --ps-gold: #c99a18;
          --ps-gold-light: #f0cf68;
          --ps-line: #dce6f5;
          --ps-ink: #17345f;
          --ps-muted: #6d809e;
          color: var(--ps-ink);
          background: linear-gradient(180deg, #ffffff 0%, #f7faff 58%, #eef4fd 100%);
          border-right: 1px solid var(--ps-line);
          box-shadow: 18px 0 48px rgba(8, 39, 93, .12);
          font-family: inherit;
        }
        .portal-sidebar-scroll { scrollbar-width: thin; scrollbar-color: #c4d2e8 transparent; }
        .portal-sidebar-scroll::-webkit-scrollbar { width: 4px; }
        .portal-sidebar-scroll::-webkit-scrollbar-thumb { background: #c4d2e8; border-radius: 20px; }
        .portal-brand-mark {
          position: relative; display: grid; place-items: center; width: 44px; height: 44px; flex: 0 0 44px;
          color: #fff; border: 1px solid rgba(255,255,255,.35); border-radius: 14px;
          background: linear-gradient(145deg, #1760b7, #082e70 72%);
          box-shadow: 0 8px 20px rgba(8,46,112,.2), inset 0 1px rgba(255,255,255,.25);
        }
        .portal-brand-mark:after { content: ""; position: absolute; inset: 4px; border: 1px solid rgba(240,207,104,.5); border-radius: 10px; }
        .portal-member-card {
          position: relative; overflow: hidden; border: 1px solid #d8e3f4; border-radius: 15px;
          background: linear-gradient(135deg, #fff 0%, #f0f5fd 100%); box-shadow: 0 5px 16px rgba(13,74,155,.055);
        }
        .portal-member-card:before {
          content: ""; position: absolute; width: 90px; height: 90px; right: -34px; top: -48px;
          border: 1px solid rgba(201,154,24,.25); border-radius: 50%;
          box-shadow: 0 0 0 12px rgba(201,154,24,.045), 0 0 0 25px rgba(201,154,24,.025); pointer-events: none;
        }
        .portal-avatar {
          display: grid; place-items: center; width: 39px; height: 39px; flex: 0 0 39px; color: #fff;
          border: 2px solid #fff; border-radius: 12px; background: linear-gradient(145deg,#1760b7,#082e70);
          box-shadow: 0 3px 9px rgba(8,46,112,.16); font-size: 13px; font-weight: 900; text-transform: uppercase;
        }
        .portal-member-status { width: 7px; height: 7px; border-radius: 50%; background: #20a46b; box-shadow: 0 0 0 3px rgba(32,164,107,.12); }
        .portal-network-strip {
          display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 13px; padding: 9px 10px;
          border: 1px solid #dce6f5; border-radius: 10px; background: #f3f7fd;
        }
        .portal-network-copy { display: flex; align-items: center; gap: 7px; color: #315783; font-size: 8px; font-weight: 900; letter-spacing: .8px; text-transform: uppercase; }
        .portal-network-dot { width: 6px; height: 6px; border-radius: 50%; background: #1ca56b; box-shadow: 0 0 8px rgba(28,165,107,.45); }
        .portal-network-tag { padding: 4px 7px; border: 1px solid #e5ce88; border-radius: 6px; color: #87630b; background: #fff9e8; font-size: 7px; font-weight: 900; letter-spacing: .7px; }
        .portal-deposit-cta {
          display: flex; align-items: center; justify-content: center; gap: 9px; width: 100%; min-height: 43px; margin-top: 11px;
          border: 1px solid #e5c45d; border-radius: 11px; background: linear-gradient(105deg,#f5dc8b,#d6a51d 62%,#bd8910);
          color: #17345f; text-decoration: none; font-size: 10px; font-weight: 950; letter-spacing: .8px; text-transform: uppercase;
          box-shadow: 0 6px 16px rgba(201,154,24,.17), inset 0 1px rgba(255,255,255,.5); transition: filter .18s, transform .18s;
        }
        .portal-deposit-cta:hover { filter: brightness(1.04); transform: translateY(-1px); }
        .portal-nav-section { display: grid; gap: 5px; }
        .portal-nav-heading { display: flex; align-items: center; gap: 8px; padding: 0 10px; margin: 0 0 5px; }
        .portal-nav-heading:after { content: ""; height: 1px; flex: 1; background: linear-gradient(90deg,#dce6f5,transparent); }
        .portal-nav-heading-main { color: #8a6a16; font-size: 9px; font-weight: 950; letter-spacing: 1.7px; }
        .portal-nav-link {
          position: relative; display: flex; align-items: center; width: 100%; min-height: 42px; gap: 9px; padding: 5px 9px;
          color: #58708f; text-align: left; text-decoration: none; border: 1px solid transparent; border-radius: 11px;
          background: transparent; cursor: pointer; transition: color .18s, background .18s, border-color .18s, transform .18s;
          -webkit-tap-highlight-color: transparent;
        }
        .portal-nav-link:hover { color: #0b3478; background: #edf3fc; border-color: #dce7f7; transform: translateX(2px); }
        .portal-nav-link-active {
          color: #fff; background: linear-gradient(105deg,#1454a6,#0b3478 72%,#08275d); border-color: rgba(240,207,104,.8);
          box-shadow: 0 6px 16px rgba(8,46,112,.16), inset 0 1px rgba(255,255,255,.17);
        }
        .portal-nav-link-active:hover { color: #fff; background: linear-gradient(105deg,#1760b7,#0b3478 72%,#08275d); }
        .portal-nav-symbol {
          display: grid; place-items: center; width: 30px; height: 30px; flex: 0 0 30px; color: #42648f;
          border: 1px solid #e2eaf6; border-radius: 9px; background: #f3f7fd; transition: .18s;
        }
        .portal-nav-link:hover .portal-nav-symbol { color: #0b3478; border-color: #cbdaf0; background: #fff; }
        .portal-nav-link-active .portal-nav-symbol { color: #f4d46a; border-color: rgba(240,207,104,.38); background: rgba(255,255,255,.12); }
        .portal-nav-copy { min-width: 0; flex: 1; font-size: 10px; font-weight: 800; letter-spacing: .2px; white-space: normal; line-height: 1.3; text-transform: uppercase; }
        .portal-nav-tag { flex: 0 0 auto; padding: 4px 6px; border: 1px solid #e5d49e; border-radius: 6px; color: #896710; background: #fffaf0; font-size: 7px; font-weight: 900; letter-spacing: .5px; }
        .portal-nav-link-active .portal-nav-tag { border-color: rgba(255,232,160,.55); color: #fff0b8; background: rgba(255,255,255,.1); }
        .portal-nav-count { display: grid; place-items: center; min-width: 20px; height: 20px; padding: 0 5px; color: #fff; background: #d64b43; border: 1px solid rgba(255,255,255,.5); border-radius: 7px; font-size: 9px; font-weight: 900; }
        .portal-nav-arrow { flex: 0 0 auto; color: #9aabc2; opacity: 0; transform: translateX(-3px); transition: .18s; }
        .portal-nav-link:hover .portal-nav-arrow,.portal-nav-link-active .portal-nav-arrow { opacity: .9; transform: translateX(0); }
        .portal-nav-link-active .portal-nav-arrow { color: #f5d978; }
        .portal-side-close { display: grid; place-items: center; width: 33px; height: 33px; color: #315783; border: 1px solid #d7e2f2; border-radius: 10px; background: #f3f7fd; }
        .portal-side-foot { border: 1px solid #d9e4f4; border-radius: 12px; background: linear-gradient(135deg,#f5f8fe,#fff); }
        @media(max-width:1023px) { .portal-sidebar { box-shadow: 22px 0 60px rgba(8,39,93,.22); } }
        @media(prefers-reduced-motion:reduce) { .portal-nav-link,.portal-deposit-cta { transition: none; } }
      `}</style>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-[#08275d]/55 backdrop-blur-[4px] z-[55] lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={`portal-sidebar fixed top-16 md:top-20 left-0 h-[calc(100vh-4rem)] md:h-[calc(100vh-5rem)] z-[60] w-[286px] flex flex-col transition-all duration-300 ease-out ${
          isOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 pointer-events-none'
        }`}
        aria-label="Member navigation"
      >
        <div className="px-3 pt-4 pb-3 border-b border-[#dce6f5]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="portal-brand-mark"><Orbit size={21} strokeWidth={2.15}/></div>
              <div className="min-w-0">
                <div className="text-[14px] leading-tight font-black tracking-[1.1px] text-[#17345f]">ONPASSIVE <span className="text-[#d6a51d]">GLOBAL</span></div>
                <div className="mt-1 text-[7px] font-extrabold tracking-[1.45px] text-[#7185a2] uppercase">Global Member Network</div>
              </div>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} className="portal-side-close lg:hidden" aria-label="Close sidebar"><X size={16}/></button>
          </div>

          <div className="portal-network-strip">
            <div className="portal-network-copy"><span className="portal-network-dot"/><span>Network: BSC (BEP-20)</span></div>
            <span className="portal-network-tag">Mainnet</span>
          </div>

          <Link to="/deposit-history" onClick={closeOnMobile} className="portal-deposit-cta">
            <ArrowDownCircle size={15}/> Deposit Funds
          </Link>

          <div className="portal-member-card mt-3 p-2.5">
            <div className="relative z-[1] flex items-center gap-2.5">
              <div className="portal-avatar">{(user?.name || user?.username || 'M').trim().charAt(0)}</div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2"><span className="text-[7px] uppercase tracking-[1.2px] font-extrabold text-[#7185a2]">Account online</span><span className="portal-member-status"/></div>
                <div className="mt-1 text-[11px] font-extrabold text-[#17345f] truncate">{user?.name || user?.username || 'Member'}</div>
                <div className="mt-0.5 text-[8px] font-semibold tracking-[.3px] text-[#7185a2] truncate">{user?.userId ? `ID · ${user.userId}` : 'Personal workspace'}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="portal-sidebar-scroll flex-1 overflow-y-auto px-3 py-4 pb-7">
          <nav className="grid gap-5">
            {menuGroups.map((group) => (
              <section key={group.section} className="portal-nav-section">
                <div className="portal-nav-heading">
                  <span className="portal-nav-heading-main">{group.section}</span>
                  <span className="portal-nav-heading-caption">{group.caption}</span>
                </div>
                <div className="grid gap-1">
                  {group.items.map((item) => (
                    <SidebarLink
                      key={`${item.label}-${item.path}`}
                      item={item}
                      active={isActive(item.path)}
                      badge={item.path === '/support' ? notifCount : 0}
                      onNavigate={closeOnMobile}
                    />
                  ))}
                </div>
              </section>
            ))}
          </nav>
        </div>

        <div className="px-4 pt-3 pb-4 border-t border-[#dce6f5] bg-white/95">
          <div className="portal-side-foot flex items-center gap-3 p-3">
            <div className="grid place-items-center w-9 h-9 rounded-xl shrink-0 text-[#d6a51d] bg-[#eaf1fc]">
              <ShieldCheck size={17} strokeWidth={1.9} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-extrabold text-[#17345f]">Secure member area</p>
              <p className="text-[9px] text-[#7185a2] mt-0.5">Your account tools, organised.</p>
            </div>
            <BellDot size={15} className="text-[#c99a18] shrink-0" />
          </div>
          <div className="flex items-center justify-center gap-2 mt-3">
            <Command size={10} className="text-[#9aabc2]" />
            <p className="text-[8px] text-[#8294ae] font-extrabold tracking-[1.55px]">ONPASSIVE GLOBAL · MEMBER SUITE</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
