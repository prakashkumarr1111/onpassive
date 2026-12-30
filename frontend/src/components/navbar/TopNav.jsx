// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import { Menu, LogOut, ChevronDown } from "lucide-react";

// const TopNav = ({ onHamburgerClick }) => {
//   const navigate = useNavigate();
//   const { logout } = useAuth();

//   const handleLogoClick = () => {
//     navigate("/dashboard");
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <>
//       <style>{`
//         .onpassive-topnav,.onpassive-topnav *{box-sizing:border-box}
//         .onpassive-topnav{
//           position:fixed;inset:0 0 auto;z-index:1000;width:100%;
//           background:linear-gradient(105deg,rgba(8,46,112,.97),rgba(20,75,157,.97) 58%,rgba(11,52,120,.97));
//           border-bottom:3px solid #D6A51D;
//           -webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);
//           box-shadow:0 10px 30px rgba(8,46,112,.18);
//         }
//         .onpassive-topnav:after{
//           content:"";position:absolute;left:5%;right:5%;bottom:-3px;height:1px;
//           background:linear-gradient(90deg,transparent,#FFE58A,transparent);pointer-events:none;
//         }
//         .onpassive-topnav-inner{
//           display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);
//           align-items:center;width:min(100%,1500px);height:76px;margin:0 auto;padding:0 30px;
//         }
//         .onpassive-topnav-left,.onpassive-topnav-right{display:flex;align-items:center;min-width:0}
//         .onpassive-topnav-left{justify-content:flex-start}.onpassive-topnav-right{justify-content:flex-end}
//         .onpassive-topnav-menu,.onpassive-topnav-logout{
//           display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:44px;
//           border:1px solid rgba(244,212,106,.65);border-radius:13px;color:#fff;
//           background:linear-gradient(145deg,rgba(255,255,255,.15),rgba(255,255,255,.06));
//           cursor:pointer;transition:all .2s ease;
//         }
//         .onpassive-topnav-menu{width:45px;height:45px;padding:0}
//         .onpassive-topnav-menu:hover,.onpassive-topnav-logout:hover{
//           color:#082E70;border-color:#FFE58A;background:linear-gradient(120deg,#FFE58A,#D6A51D);
//           box-shadow:0 7px 20px rgba(244,212,106,.22);transform:translateY(-1px);
//         }
//         .onpassive-topnav-menu:active,.onpassive-topnav-logout:active{transform:scale(.96)}
//         .onpassive-topnav-menu:focus-visible,.onpassive-topnav-logout:focus-visible,
//         .onpassive-topnav-brand:focus-visible{outline:2px solid #FFE58A;outline-offset:4px}
//         .onpassive-topnav-brand{
//           display:inline-flex;align-items:center;justify-content:center;min-width:0;padding:3px 14px;
//           border:0;border-radius:12px;background:transparent;cursor:pointer;user-select:none;
//           -webkit-tap-highlight-color:transparent;
//         }
//         .onpassive-topnav-logo{
//           display:block;width:190px;height:66px;object-fit:contain;
//           filter:drop-shadow(0 3px 10px rgba(0,0,0,.2));transition:transform .25s ease,filter .25s ease;
//         }
//         .onpassive-topnav-brand:hover .onpassive-topnav-logo{
//           transform:scale(1.035);filter:drop-shadow(0 4px 14px rgba(244,212,106,.28));
//         }
//         .onpassive-topnav-logout{
//           min-width:108px;padding:0 16px;color:#fff;border-color:rgba(244,212,106,.7);
//           background:rgba(255,255,255,.09);font-size:10px;font-weight:850;
//           letter-spacing:1.2px;text-transform:uppercase;
//         }
//         .onpassive-topnav-logout-label{display:inline-flex;align-items:center;gap:5px}
//         @media(max-width:768px){
//           .onpassive-topnav-inner{height:68px;padding:0 19px}
//           .onpassive-topnav-logo{width:160px;height:59px}
//         }
//         @media(max-width:480px){
//           .onpassive-topnav-inner{height:63px;padding:0 11px}
//           .onpassive-topnav-menu{width:39px;height:39px;min-height:39px;border-radius:11px}
//           .onpassive-topnav-menu svg{width:21px;height:21px}
//           .onpassive-topnav-brand{padding:2px 4px}
//           .onpassive-topnav-logo{width:130px;height:53px}
//           .onpassive-topnav-logout{width:39px;min-width:39px;height:39px;min-height:39px;padding:0;border-radius:11px}
//         }
//         @media(max-width:350px){
//           .onpassive-topnav-inner{padding:0 7px}
//           .onpassive-topnav-menu,.onpassive-topnav-logout{width:35px;min-width:35px;height:35px;min-height:35px}
//           .onpassive-topnav-logo{width:110px;height:48px}
//         }
//         @media(prefers-reduced-motion:reduce){
//           .onpassive-topnav-menu,.onpassive-topnav-logout,.onpassive-topnav-logo{transition:none}
//         }
//       `}</style>

//       <header className="onpassive-topnav">
//         <div className="onpassive-topnav-inner">
//           <div className="onpassive-topnav-left">
//             <button type="button" className="onpassive-topnav-menu"
//               onClick={onHamburgerClick} aria-label="Open navigation menu" title="Open menu">
//               <Menu size={23} strokeWidth={2.2} />
//             </button>
//           </div>

//           <button type="button" className="onpassive-topnav-brand"
//             onClick={handleLogoClick} aria-label="Go to ONPASSIVE GLOBAL dashboard">
//             <img src="/logo1.jpg" alt="ONPASSIVE GLOBAL" className="onpassive-topnav-logo" />
//           </button>

//           <div className="onpassive-topnav-right">
//             <button type="button" onClick={logout} className="onpassive-topnav-logout"
//               aria-label="Logout" title="Logout">
//               <LogOut size={17} strokeWidth={2.2} />
//               <span className="onpassive-topnav-logout-label">
//                 <span className="hidden md:inline">Logout</span>
//                 <ChevronDown className="hidden md:inline" size={13} />
//               </span>
//             </button>
//           </div>
//         </div>
//       </header>
//     </>
//   );
// };

// export default TopNav;



import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Menu, LogOut, ChevronDown } from "lucide-react";

const TopNav = ({ onHamburgerClick }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogoClick = () => {
    navigate("/dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style>{`
        .onpassive-topnav,
        .onpassive-topnav * {
          box-sizing: border-box;
        }

        .onpassive-topnav {
          position: fixed;
          inset: 0 0 auto;
          z-index: 1000;
          width: 100%;
          background: linear-gradient(
            105deg,
            #FFFFFF 0%,
            #F5F9FF 55%,
            #EAF2FF 100%
          );
          border-bottom: 3px solid #D6A51D;
          box-shadow: 0 8px 25px rgba(8,46,112,.10);
        }

        .onpassive-topnav:after {
          content: "";
          position: absolute;
          left: 5%;
          right: 5%;
          bottom: -3px;
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            #D6A51D,
            transparent
          );
          pointer-events: none;
        }

        .onpassive-topnav-inner {
          display: grid;
          grid-template-columns: minmax(0,1fr) auto minmax(0,1fr);
          align-items: center;
          width: min(100%,1500px);
          height: 76px;
          margin: 0 auto;
          padding: 0 30px;
        }

        .onpassive-topnav-left,
        .onpassive-topnav-right {
          display: flex;
          align-items: center;
          min-width: 0;
        }

        .onpassive-topnav-left {
          justify-content: flex-start;
        }

        .onpassive-topnav-right {
          justify-content: flex-end;
        }

        .onpassive-topnav-menu,
        .onpassive-topnav-logout {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 44px;
          border: 1px solid #D6A51D;
          border-radius: 13px;
          color: #FFFFFF;
          background: linear-gradient(
            145deg,
            #1454A6,
            #082E70
          );
          cursor: pointer;
          transition: all .2s ease;
          box-shadow: 0 4px 12px rgba(8,46,112,.12);
        }

        .onpassive-topnav-menu {
          width: 45px;
          height: 45px;
          padding: 0;
        }

        .onpassive-topnav-menu:hover,
        .onpassive-topnav-logout:hover {
          color: #082E70;
          border-color: #D6A51D;
          background: linear-gradient(
            120deg,
            #FFE58A,
            #D6A51D
          );
          box-shadow: 0 7px 20px rgba(214,165,29,.22);
          transform: translateY(-1px);
        }

        .onpassive-topnav-menu:active,
        .onpassive-topnav-logout:active {
          transform: scale(.96);
        }

        .onpassive-topnav-menu:focus-visible,
        .onpassive-topnav-logout:focus-visible,
        .onpassive-topnav-brand:focus-visible {
          outline: 2px solid #D6A51D;
          outline-offset: 4px;
        }

        .onpassive-topnav-brand {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 0;
          padding: 3px 14px;
          border: 0;
          border-radius: 12px;
          background: transparent;
          cursor: pointer;
          user-select: none;
          -webkit-tap-highlight-color: transparent;
        }

        .onpassive-topnav-logo {
          display: block;
          width: 190px;
          height: 66px;
          object-fit: contain;
          filter: drop-shadow(0 3px 8px rgba(8,46,112,.10));
          transition: transform .25s ease, filter .25s ease;
        }

        .onpassive-topnav-brand:hover .onpassive-topnav-logo {
          transform: scale(1.035);
          filter: drop-shadow(0 4px 12px rgba(214,165,29,.22));
        }

        .onpassive-topnav-logout {
          min-width: 108px;
          padding: 0 16px;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .onpassive-topnav-logout-label {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        @media(max-width:768px) {
          .onpassive-topnav-inner {
            height: 68px;
            padding: 0 19px;
          }

          .onpassive-topnav-logo {
            width: 160px;
            height: 59px;
          }
        }

        @media(max-width:480px) {
          .onpassive-topnav-inner {
            height: 63px;
            padding: 0 11px;
          }

          .onpassive-topnav-menu {
            width: 39px;
            height: 39px;
            min-height: 39px;
            border-radius: 11px;
          }

          .onpassive-topnav-menu svg {
            width: 21px;
            height: 21px;
          }

          .onpassive-topnav-brand {
            padding: 2px 4px;
          }

          .onpassive-topnav-logo {
            width: 130px;
            height: 53px;
          }

          .onpassive-topnav-logout {
            width: 39px;
            min-width: 39px;
            height: 39px;
            min-height: 39px;
            padding: 0;
            border-radius: 11px;
          }
        }

        @media(max-width:350px) {
          .onpassive-topnav-inner {
            padding: 0 7px;
          }

          .onpassive-topnav-menu,
          .onpassive-topnav-logout {
            width: 35px;
            min-width: 35px;
            height: 35px;
            min-height: 35px;
          }

          .onpassive-topnav-logo {
            width: 110px;
            height: 48px;
          }
        }

        @media(prefers-reduced-motion:reduce) {
          .onpassive-topnav-menu,
          .onpassive-topnav-logout,
          .onpassive-topnav-logo {
            transition: none;
          }
        }
      `}</style>

      <header className="onpassive-topnav">
        <div className="onpassive-topnav-inner">

          {/* LEFT MENU */}
          <div className="onpassive-topnav-left">
            <button
              type="button"
              className="onpassive-topnav-menu"
              onClick={onHamburgerClick}
              aria-label="Open navigation menu"
              title="Open menu"
            >
              <Menu size={23} strokeWidth={2.2} />
            </button>
          </div>

          {/* CENTER LOGO */}
          <button
            type="button"
            className="onpassive-topnav-brand"
            onClick={handleLogoClick}
            aria-label="Go to ONPASSIVE GLOBAL dashboard"
          >
            <img
              src="/logo1.jpg"
              alt="ONPASSIVE GLOBAL"
              className="onpassive-topnav-logo"
            />
          </button>

          {/* RIGHT LOGOUT */}
          <div className="onpassive-topnav-right">
            <button
              type="button"
              onClick={logout}
              className="onpassive-topnav-logout"
              aria-label="Logout"
              title="Logout"
            >
              <LogOut size={17} strokeWidth={2.2} />

              <span className="onpassive-topnav-logout-label">
                <span className="hidden md:inline">Logout</span>
                <ChevronDown className="hidden md:inline" size={13} />
              </span>
            </button>
          </div>

        </div>
      </header>
    </>
  );
};

export default TopNav;
