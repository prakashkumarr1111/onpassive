 


// import React, { useEffect, useState } from "react";
// import api from "../../api/axios";
// import { useNavigate, useLocation, Link } from "react-router-dom";
// import Select from "react-select";
// import FingerprintJS from "@fingerprintjs/fingerprintjs";

// import {
//   Globe,
//   Users,
//   User,
//   Mail,
//   Phone,
//   Wallet,
//   CheckCircle2,
//   XCircle,
//   ArrowRight,
//   Copy,
//   Sparkles,
//   LockKeyhole,
//   BadgeCheck,
//   RefreshCw,
//   ChevronRight,
//   ShieldCheck,
// } from "lucide-react";

// function Register() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [name, setName] = useState("");
//   const [mobile, setMobile] = useState("");
//   const [email, setEmail] = useState("");
//   const [country, setCountry] = useState("");
//   const [walletAddress, setWalletAddress] = useState("");
//   const [sponsorId, setSponsorId] = useState("");
//   const [sponsorName, setSponsorName] = useState("");

//   const [errorMsg, setErrorMsg] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [showPopup, setShowPopup] = useState(false);
//   const [registeredData, setRegisteredData] = useState(null);

//   // New popup states
//   const [copyMessage, setCopyMessage] = useState("");

//   const countryOptions = [
//     { value: "India", label: "India (+91)" },
//     { value: "USA", label: "United States (+1)" },
//     { value: "UK", label: "United Kingdom (+44)" },
//     { value: "UAE", label: "UAE (+971)" },
//     { value: "Australia", label: "Australia (+61)" },
//     { value: "Canada", label: "Canada (+1)" },
//     { value: "Singapore", label: "Singapore (+65)" },
//     { value: "Malaysia", label: "Malaysia (+60)" },
//     { value: "PK", label: "Pakistan (+92)" },
//     { value: "Bangladesh", label: "Bangladesh (+880)" },
//     { value: "Nepal", label: "Nepal (+977)" },
//     { value: "South Africa", label: "South Africa (+27)" },
//     { value: "Nigeria", label: "Nigeria (+234)" },
//     { value: "Saudi Arabia", label: "Saudi Arabia (+966)" },
//     { value: "Qatar", label: "Qatar (+974)" },
//     { value: "Oman", label: "Oman (+968)" },
//     { value: "Kuwait", label: "Kuwait (+965)" },
//     { value: "Bahrain", label: "Bahrain (+973)" },
//     { value: "Germany", label: "Germany (+49)" },
//     { value: "France", label: "France (+33)" },
//     { value: "Italy", label: "Italy (+39)" },
//     { value: "Spain", label: "Spain (+34)" },
//     { value: "Netherlands", label: "Netherlands (+31)" },
//     { value: "Ireland", label: "Ireland (+353)" },
//     { value: "Switzerland", label: "Switzerland (+41)" },
//     { value: "New Zealand", label: "New Zealand (+64)" },
//     { value: "Sri Lanka", label: "Sri Lanka (+94)" },
//     { value: "China", label: "China (+86)" },
//     { value: "Japan", label: "Japan (+81)" },
//     { value: "South Korea", label: "South Korea (+82)" },
//     { value: "Indonesia", label: "Indonesia (+62)" },
//     { value: "Philippines", label: "Philippines (+63)" },
//     { value: "Thailand", label: "Thailand (+66)" },
//     { value: "Vietnam", label: "Vietnam (+84)" },
//     { value: "Mexico", label: "Mexico (+52)" },
//     { value: "Brazil", label: "Brazil (+55)" },
//   ];

//   // Referral URL behavior
//   useEffect(() => {
//     const params = new URLSearchParams(location.search);
//     const ref = params.get("ref");

//     if (ref) {
//       setSponsorId(ref);
//       fetchSponsorName(ref);
//     }
//   }, [location.search]);

//   // Sponsor API
//   const fetchSponsorName = async (id) => {
//     if (id.length < 3) {
//       setSponsorName("");
//       return;
//     }

//     try {
//       const res = await api.get(
//         `/user/sponsor-name/${id}?t=${new Date().getTime()}`
//       );
//       setSponsorName(res.data.name);
//     } catch {
//       setSponsorName("Invalid Sponsor");
//     }
//   };

//   const handleMobileChange = (e) => {
//     let value = e.target.value.replace(/\D/g, "");
//     value = value.replace(/^0+/, "");

//     if (value.length > 15) value = value.slice(0, 15);
//     setMobile(value);
//   };

//   // Registration backend flow - unchanged
//   const handleRegister = async (e) => {
//     e.preventDefault();
//     setErrorMsg("");

//     const cleanName = name.trim();
//     const cleanEmail = email.trim();
//     const cleanMobile = mobile.trim();
//     const cleanWallet = walletAddress.trim();

//     if (
//       !cleanName ||
//       !cleanMobile ||
//       !cleanEmail ||
//       !country ||
//       !cleanWallet
//     ) {
//       setErrorMsg(
//         "All fields, including the BEP20 Wallet Address, are required."
//       );
//       return;
//     }

//     const nameRegex = /^[A-Za-z\s]{3,50}$/;

//     if (!nameRegex.test(cleanName)) {
//       setErrorMsg(
//         "Invalid Name. Only alphabets are allowed (No symbols or numbers)."
//       );
//       return;
//     }

//     if (!cleanEmail.toLowerCase().endsWith("@gmail.com")) {
//       setErrorMsg("Only @gmail.com emails are accepted.");
//       return;
//     }

//     if (country === "India" && cleanMobile.length !== 10) {
//       setErrorMsg("Mobile number must be exactly 10 digits for India.");
//       return;
//     } else if (
//       cleanMobile.length < 10 ||
//       cleanMobile.length > 15
//     ) {
//       setErrorMsg("Mobile number is invalid.");
//       return;
//     }

//     if (!/^0x[a-fA-F0-9]{28,48}$/.test(cleanWallet)) {
//       setErrorMsg(
//         'Invalid Wallet Address. It must start with "0x" and be a valid length.'
//       );
//       return;
//     }

//     setLoading(true);

//     try {
//       const fpPromise = FingerprintJS.load();
//       const fp = await fpPromise;
//       const result = await fp.get();
//       const visitorId = result.visitorId;

//       // Same endpoint and exact original payload
//       const response = await api.post("/auth/register", {
//         name: cleanName,
//         mobile: cleanMobile,
//         email: cleanEmail,
//         country,
//         sponsorId,
//         walletAddress: cleanWallet,
//         deviceId: visitorId,
//       });

//       // Backend-generated credentials
//       setRegisteredData({
//         userId: response.data.userId,
//         password: response.data.password,
//         name: response.data.name || cleanName,
//       });

//       setShowPopup(true);
//       setLoading(false);
//     } catch (err) {
//       setErrorMsg(
//         err.response?.data?.message ||
//           "Registration failed. Please check your details and try again."
//       );
//       setLoading(false);
//     }
//   };

//   const handlePopupClose = () => {
//     setShowPopup(false);
//     navigate("/login");
//   };

//   // Copy credentials
//   const copyToClipboard = async (text, label) => {
//     try {
//       await navigator.clipboard.writeText(String(text));
//       setCopyMessage(`${label} copied successfully!`);

//       setTimeout(() => {
//         setCopyMessage("");
//       }, 2200);
//     } catch {
//       setCopyMessage("Unable to copy. Please copy manually.");
//       setTimeout(() => setCopyMessage(""), 2200);
//     }
//   };

//   const selectStyles = {
//     control: (base, state) => ({
//       ...base,
//       minHeight: "56px",
//       borderRadius: "12px",
//       border: state.isFocused
//         ? "1px solid #1E5CB3"
//         : "1px solid #C7D7EB",
//       background: "#FFFFFF",
//       boxShadow: state.isFocused
//         ? "0 0 0 4px rgba(194,169,143,.10)"
//         : "none",
//       paddingLeft: "37px",
//       cursor: "pointer",
//       "&:hover": { borderColor: "#1E5CB3" },
//     }),

//     singleValue: (base) => ({
//       ...base,
//       color: "#102A56",
//       fontWeight: 650,
//       fontSize: "13px",
//     }),

//     placeholder: (base) => ({
//       ...base,
//       color: "#9B8C80",
//       fontSize: "13px",
//     }),

//     menu: (base) => ({
//       ...base,
//       zIndex: 100,
//       borderRadius: "12px",
//       overflow: "hidden",
//     }),

//     option: (base, state) => ({
//       ...base,
//       background: state.isFocused ? "#3A2E25" : "#FFFFFF",
//       color: "#102A56",
//       padding: "12px 15px",
//       fontSize: "13px",
//       cursor: "pointer",
//     }),
//   };


//   return (
//     <div className="usdt-register-page">
//       <style>{`
//         .usdt-register-page{min-height:100vh;background:linear-gradient(135deg,#F8FBFF 0%,#EAF2FF 52%,#FFFDF7 100%);color:#102A56;font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
//         .usdt-register-page *{box-sizing:border-box}
//         .ur-nav{height:78px;position:relative;overflow:hidden;padding:0 clamp(20px,6vw,88px);display:flex;align-items:center;justify-content:space-between;background:linear-gradient(105deg,#082E70 0%,#124B9D 58%,#0B3478 100%);border-bottom:3px solid #D6A51D;box-shadow:0 8px 28px #0D3B8218}
//         .ur-brand{display:flex;align-items:center;gap:12px;color:#FFFFFF;text-decoration:none;font-weight:850;letter-spacing:.4px;font-size:18px}
//         .ur-brand-mark{width:42px;height:42px;border-radius:14px;background:linear-gradient(145deg,#FFE58A,#D6A51D);color:#082E70;box-shadow:0 5px 16px #00000025;display:grid;place-items:center}
//         .ur-brand small{display:block;color:#DCE9FF;font-size:9px;letter-spacing:2px;font-weight:700;margin-top:2px}
//         .ur-nav-right{display:flex;align-items:center;gap:16px;color:#E6EEFF;font-size:12px}
//         .ur-nav-link{padding:11px 18px;border-radius:9px;border:1px solid #F1CC59;color:#FFFFFF;text-decoration:none;font-weight:750}
//         .ur-nav-link:hover{background:#D6A51D;color:#082E70}
//         .ur-shell{max-width:1240px;margin:0 auto;padding:48px 24px 72px;display:grid;grid-template-columns:minmax(270px,.78fr) minmax(0,1.22fr);gap:34px;align-items:start}
//         .ur-intro{position:sticky;top:28px;padding:34px 30px 30px;border:1px solid #D6A51D;border-radius:24px;background:linear-gradient(145deg,#0A3479 0%,#1454A6 58%,#082B67 100%);overflow:hidden;min-height:580px}
//         .ur-intro:before{content:"";position:absolute;width:310px;height:310px;border:1px solid #D6A51D22;border-radius:50%;right:-170px;top:90px;box-shadow:0 0 0 35px #D6A51D08,0 0 0 70px #D6A51D05}
//         .ur-intro-content{position:relative;z-index:1}
//         .ur-eyebrow{display:inline-flex;align-items:center;gap:8px;color:#F5D46A;font-size:10px;font-weight:850;letter-spacing:1.8px;text-transform:uppercase}
//         .ur-intro h1{font-size:clamp(34px,4vw,49px);line-height:1.08;letter-spacing:-1.8px;margin:48px 0 17px;color:#FFFFFF}
//         .ur-intro h1 span{color:#F5D46A}
//         .ur-intro-copy{font-size:14px;line-height:1.85;color:#E2ECFF;max-width:360px;margin:0}
//         .ur-steps{display:grid;gap:17px;margin-top:48px}
//         .ur-step{display:flex;align-items:center;gap:13px;color:#F4F7FF;font-size:12px;font-weight:650}
//         .ur-step-no{width:32px;height:32px;border-radius:10px;background:#F5D46A;color:#0A3479;display:grid;place-items:center;font-size:11px;font-weight:900}
//         .ur-intro-foot{position:absolute;bottom:28px;left:30px;right:30px;display:flex;align-items:center;gap:9px;padding-top:18px;border-top:1px solid #FFFFFF55;color:#E2ECFF;font-size:10px}
//         .ur-form-wrap{min-width:0}
//         .ur-heading{margin:4px 0 23px}
//         .ur-heading .ur-eyebrow{margin-bottom:12px}
//         .ur-heading h2{font-size:30px;letter-spacing:-1px;margin:0 0 8px;color:#102A56}
//         .ur-heading p{margin:0;color:#607493;font-size:13px;line-height:1.7}
//         .ur-form-card{background:#FFFFFF;border:1px solid #D6A51D;border-radius:22px;overflow:visible;box-shadow:0 24px 70px #163B7020}
//         .ur-card-top{padding:23px 27px;border-bottom:1px solid #DCE6F3;display:flex;align-items:center;justify-content:space-between;gap:12px}
//         .ur-card-top strong{display:block;color:#102A56;font-size:14px}
//         .ur-card-top span{display:block;color:#71839D;font-size:11px;margin-top:5px}
//         .ur-card-icon{width:42px;height:42px;border-radius:13px;background:#E6EFFB;color:#D6A51D;display:grid;place-items:center}
//         .ur-form-body{padding:26px 27px 28px}
//         .ur-error{display:flex;align-items:flex-start;gap:9px;padding:13px 14px;margin-bottom:20px;border:1px solid #E7B7B2;background:#FFF0EE;border-radius:11px;color:#B5473D;font-size:12px;line-height:1.6}
//         .ur-group{margin-bottom:24px}
//         .ur-group-head{display:flex;align-items:center;gap:9px;margin-bottom:14px;color:#D6A51D;font-size:10px;font-weight:850;letter-spacing:1.5px;text-transform:uppercase}
//         .ur-group-head:after{content:"";height:1px;background:#D6E2F3;flex:1}
//         .ur-sponsor{padding:16px;background:#EEF4FC;border:1px solid #C7D7EB;border-radius:13px}
//         .ur-sponsor-label{display:flex;justify-content:space-between;gap:10px;margin-bottom:9px;color:#334D73;font-size:11px;font-weight:750}
//         .ur-sponsor-label em{font-style:normal;color:#71839D;font-size:9px;letter-spacing:1px}
//         .ur-sponsor-input{position:relative}
//         .ur-sponsor-input input,.ur-field input{width:100%;height:50px;border:1px solid #C7D7EB;border-radius:10px;background:#FFFFFF;color:#102A56;outline:none;font-family:inherit;font-size:13px;font-weight:600;transition:.2s}
//         .ur-sponsor-input input{padding:0 44px 0 14px;font-family:ui-monospace,monospace}
//         .ur-field input{padding:0 14px 0 43px}
//         .ur-sponsor-input input:focus,.ur-field input:focus{border-color:#1E5CB3;box-shadow:0 0 0 3px #D6A51D18}
//         .ur-sponsor-status{position:absolute;right:13px;top:14px}
//         .ur-sponsor-result{min-height:12px;margin:8px 1px 0;font-size:10px;font-weight:750}
//         .ur-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
//         .ur-field{min-width:0}
//         .ur-field.full{grid-column:1/-1}
//         .ur-field label{display:block;margin:0 0 8px 2px;color:#334D73;font-size:10px;font-weight:800;letter-spacing:.7px;text-transform:uppercase}
//         .ur-control{position:relative}
//         .ur-field-icon{position:absolute;left:14px;top:16px;color:#71839D;z-index:2;pointer-events:none}
//         .ur-select .css-1jqq78o-placeholder,.ur-select .css-1dimb5e-singleValue{color:#102A56}
//         .ur-submit{width:100%;height:54px;margin-top:23px;border:1px solid #D6A51D;border-radius:11px;background:linear-gradient(110deg,#0D4A9B,#082E70);color:#FFFFFF;display:flex;align-items:center;justify-content:center;gap:10px;font-size:11px;font-weight:950;letter-spacing:1.1px;cursor:pointer;transition:.2s}
//         .ur-submit:hover:not(:disabled){transform:translateY(-2px);filter:brightness(1.08)}
//         .ur-submit:disabled{opacity:.65;cursor:wait}
//         .ur-legal{display:flex;align-items:center;justify-content:center;gap:7px;margin-top:15px;color:#71839D;font-size:10px}
//         .ur-login-note{text-align:center;color:#607493;font-size:12px;margin-top:19px}
//         .ur-login-note a{color:#D6A51D;font-weight:850;text-decoration:none}
//         .ur-footer{text-align:center;padding:20px;border-top:1px solid #DCE6F3;color:#81766d;font-size:10px}
//         .ur-overlay{position:fixed;inset:0;z-index:2000;padding:18px;display:flex;align-items:center;justify-content:center;background:#102A56CC;backdrop-filter:blur(9px)}
//         .ur-modal{width:min(100%,510px);max-height:92vh;overflow:auto;background:#FFFFFF;border:1px solid #D6A51D;border-radius:23px;box-shadow:0 35px 100px #102A5630;animation:urIn .32s ease}
//         .ur-modal-head{padding:27px 28px 24px;background:linear-gradient(135deg,#0A3479,#1454A6 58%,#082B67);border-bottom:2px solid #D6A51D}
//         .ur-modal-success{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:#D6A51D;color:#FFFFFF;margin-bottom:17px}
//         .ur-modal-head h2{margin:0 0 8px;color:#FFFFFF;font-size:25px;letter-spacing:-.7px}
//         .ur-modal-head p{margin:0;color:#E2ECFF;font-size:12px;line-height:1.7}
//         .ur-modal-body{padding:24px 28px 27px}
//         .ur-modal-kicker{color:#D6A51D;font-size:10px;font-weight:900;letter-spacing:1.5px;margin-bottom:13px}
//         .ur-credential{display:flex;align-items:center;gap:12px;padding:14px;margin-bottom:10px;border:1px solid #C7D7EB;border-radius:12px;background:#EEF4FC}
//         .ur-credential-info{flex:1;min-width:0}
//         .ur-credential-label{color:#71839D;font-size:9px;font-weight:850;letter-spacing:1px;margin-bottom:6px}
//         .ur-credential-value{color:#102A56;font:800 14px ui-monospace,monospace;overflow-wrap:anywhere}
//         .ur-copy{width:38px;height:38px;flex-shrink:0;border:1px solid #D6A51D;border-radius:9px;background:#FFFFFF;color:#D6A51D;display:grid;place-items:center;cursor:pointer}
//         .ur-copy:hover{background:#0D4A9B;color:#FFFFFF}
//         .ur-reveal{margin-top:7px;border:0;background:none;padding:0;color:#D6A51D;font-size:10px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:5px}
//         .ur-copy-message{padding:10px 12px;border-radius:9px;background:#FFF7E3;color:#8A6500;font-size:11px;margin:12px 0}
//         .ur-warning{display:flex;gap:10px;padding:13px;margin:16px 0;border:1px solid #E5BE4A;border-radius:11px;background:#FFF7E3;color:#8A6500;font-size:10px;line-height:1.65}
//         .ur-continue{width:100%;height:51px;border:1px solid #E5BE4A;border-radius:10px;background:linear-gradient(110deg,#0D4A9B,#082E70);color:#FFFFFF;font-size:11px;font-weight:950;letter-spacing:1px;display:flex;align-items:center;justify-content:center;gap:9px;cursor:pointer}
//         .ur-modal-foot{text-align:center;color:#71839D;font-size:9px;margin-top:14px}
//         @keyframes urIn{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}
//         @keyframes urSpin{to{transform:rotate(360deg)}}
//         @media(max-width:850px){.ur-shell{grid-template-columns:1fr;max-width:700px;padding-top:30px}.ur-intro{position:relative;top:auto;min-height:unset;padding:25px}.ur-intro h1{font-size:34px;margin:25px 0 12px}.ur-intro-copy{max-width:550px}.ur-steps{grid-template-columns:repeat(3,1fr);gap:8px;margin-top:25px}.ur-step{font-size:10px;align-items:flex-start}.ur-intro-foot{position:relative;left:auto;right:auto;bottom:auto;margin-top:24px}.ur-intro:before{top:-170px}.ur-form-wrap{width:100%}}
//         @media(max-width:560px){.ur-nav{height:66px;padding:0 16px}.ur-brand{font-size:15px}.ur-brand-mark{width:35px;height:35px}.ur-nav-right{gap:8px;font-size:0}.ur-nav-link{font-size:10px;padding:9px 12px}.ur-shell{padding:20px 13px 42px;gap:20px}.ur-intro{padding:21px;border-radius:18px}.ur-intro h1{font-size:29px;margin:20px 0 10px}.ur-intro-copy{font-size:12px}.ur-steps{margin-top:20px;grid-template-columns:1fr;gap:9px}.ur-step-no{width:27px;height:27px}.ur-intro-foot{margin-top:18px}.ur-heading h2{font-size:25px}.ur-card-top{padding:18px}.ur-form-body{padding:20px 16px}.ur-grid{grid-template-columns:1fr;gap:14px}.ur-field.full{grid-column:auto}.ur-modal-head{padding:23px 20px}.ur-modal-body{padding:20px}.ur-modal-head h2{font-size:22px}}
//         @media(prefers-reduced-motion:reduce){.ur-modal,.ur-submit{animation:none;transition:none}}

//         /* ONPASSIVE GLOBAL — refreshed registration layout */
//         .ur-shell{max-width:1320px;padding:42px 26px 76px;grid-template-columns:minmax(300px,.82fr) minmax(0,1.18fr);gap:30px;align-items:stretch}
//         .ur-intro{position:relative;top:auto;min-height:100%;padding:38px 34px 34px;border-radius:28px;background:linear-gradient(150deg,#082E70 0%,#1454A6 55%,#082B67 100%);box-shadow:0 22px 55px #0D3B8225}
//         .ur-intro:after{content:"";position:absolute;left:-100px;bottom:-180px;width:340px;height:340px;border:1px solid #F4D46A55;border-radius:50%;box-shadow:0 0 0 28px #F4D46A10,0 0 0 58px #F4D46A08;pointer-events:none}
//         .ur-intro h1{margin-top:54px;font-size:clamp(38px,4.2vw,54px);line-height:1.05;letter-spacing:-2px}
//         .ur-intro h1 span{display:inline-block;color:#F4D46A}
//         .ur-intro-copy{color:#EAF1FF;font-size:14px;max-width:390px}
//         .ur-steps{gap:13px;margin-top:42px}
//         .ur-step{padding:13px 14px;border:1px solid #FFFFFF2A;border-radius:14px;background:#FFFFFF0D;color:#FFFFFF;font-size:12px}
//         .ur-step-no{width:36px;height:36px;border-radius:11px;background:linear-gradient(145deg,#FFE58A,#D6A51D);color:#082E70;font-size:12px;flex-shrink:0}
//         .ur-intro-foot{color:#EAF1FF;border-top-color:#FFFFFF35;line-height:1.6}
//         .ur-form-wrap{padding:4px 0}
//         .ur-heading{padding:4px 4px 0;margin-bottom:20px}
//         .ur-heading h2{color:#102A56;font-size:clamp(26px,3vw,34px)}
//         .ur-heading p{color:#526987}
//         .ur-form-card{border:1px solid #D6A51D;border-radius:25px;box-shadow:0 20px 55px #0D3B8215}
//         .ur-card-top{padding:22px 27px;background:linear-gradient(100deg,#F5F9FF,#FFFFFF);border-bottom:1px solid #D8E3F3}
//         .ur-card-top strong{color:#0B3478;font-size:15px}
//         .ur-card-top span{color:#607493}
//         .ur-card-icon{background:#EAF2FF;color:#0D4A9B;border:1px solid #D6A51D}
//         .ur-form-body{padding:27px}
//         .ur-group-head{color:#0D4A9B}
//         .ur-group-head:after{background:#D8E3F3}
//         .ur-sponsor{background:linear-gradient(135deg,#F3F7FF,#FFFFFF);border-color:#C7D7EB}
//         .ur-sponsor-label{color:#173D78}
//         .ur-field label{color:#334D73}
//         .ur-field input,.ur-sponsor-input input{border-color:#C7D7EB;background:#FBFDFF;color:#102A56}
//         .ur-field input::placeholder,.ur-sponsor-input input::placeholder{color:#8798B0}
//         .ur-field input:focus,.ur-sponsor-input input:focus{border-color:#0D4A9B;box-shadow:0 0 0 4px #0D4A9B16}
//         .ur-submit{height:56px;border-radius:13px;background:linear-gradient(105deg,#0D4A9B,#082E70);box-shadow:0 10px 22px #0D3B8225}
//         .ur-submit:hover:not(:disabled){box-shadow:0 14px 26px #0D3B8235}
//         .ur-legal{color:#607493}
//         .ur-login-note{color:#526987}
//         .ur-login-note a{color:#0D4A9B}
//         .ur-footer{color:#607493;background:#F7FAFF;border-top-color:#D8E3F3}
//         .ur-modal{border-radius:25px}
//         .ur-modal-head{background:linear-gradient(135deg,#082E70,#1454A6 58%,#082B67);border-bottom:2px solid #D6A51D}
//         .ur-modal-head h2{color:#FFFFFF}
//         .ur-modal-head p{color:#EAF1FF}
//         .ur-modal-success{background:linear-gradient(145deg,#FFE58A,#D6A51D);color:#082E70}
//         .ur-credential{background:#F4F8FF;border-color:#D8E3F3}
//         .ur-credential-label{color:#607493}
//         .ur-credential-value{color:#102A56}
//         .ur-copy{color:#0D4A9B;border-color:#D6A51D}
//         .ur-reveal{color:#0D4A9B}
//         .ur-warning{background:#FFF9E8;color:#765600;border-color:#E5BE4A}
//         .ur-continue{background:linear-gradient(105deg,#0D4A9B,#082E70);box-shadow:0 8px 18px #0D3B8220}
//         .ur-modal-foot{color:#607493}
//         @media(max-width:850px){
//           .ur-shell{grid-template-columns:1fr;max-width:760px;padding-top:28px;gap:22px}
//           .ur-intro{min-height:auto;padding:28px}
//           .ur-intro h1{margin:27px 0 14px;font-size:38px}
//           .ur-steps{grid-template-columns:repeat(3,minmax(0,1fr));margin-top:25px}
//           .ur-step{align-items:center;padding:11px;min-width:0}
//           .ur-intro-foot{position:relative;left:auto;right:auto;bottom:auto;margin-top:23px}
//         }
//         @media(max-width:560px){
//           .ur-nav{height:68px;padding:0 15px}
//           .ur-brand{font-size:13px;gap:9px}
//           .ur-brand-mark{width:36px;height:36px}
//           .ur-nav-right{font-size:0;gap:7px}
//           .ur-nav-link{font-size:10px;padding:9px 11px}
//           .ur-shell{padding:17px 12px 40px;gap:18px}
//           .ur-intro{padding:22px 19px;border-radius:20px}
//           .ur-intro h1{font-size:32px;margin:23px 0 12px}
//           .ur-intro-copy{font-size:12px;line-height:1.7}
//           .ur-steps{grid-template-columns:1fr;gap:8px;margin-top:20px}
//           .ur-step{font-size:11px;padding:10px 12px}
//           .ur-step-no{width:31px;height:31px}
//           .ur-form-body{padding:19px 15px 21px}
//           .ur-card-top{padding:17px}
//           .ur-heading h2{font-size:25px}
//         }

//       `}</style>

//       <header className="ur-nav">
//         <Link to="/" className="ur-brand">
//           <span className="ur-brand-mark"><Globe size={21}/></span>
//           <span>ONPASSIVE GLOBAL<small>MEMBER REGISTRATION</small></span>
//         </Link>
//         <div className="ur-nav-right">Already have access? <Link className="ur-nav-link" to="/login">SIGN IN <ChevronRight size={13} style={{display:"inline",verticalAlign:"middle"}}/></Link></div>
//       </header>

//       <main className="ur-shell">
       

//         <section className="ur-form-wrap">
//           <div className="ur-heading">
//             <div className="ur-eyebrow"><BadgeCheck size={14}/> NEW ACCOUNT</div>
//             <h2>Create your membership</h2>
//             <p>Enter the details below to complete your ONPASSIVE GLOBAL registration.</p>
//           </div>

//           <section className="ur-form-card">
//             <div className="ur-card-top">
//               <div><strong>Account information</strong><span>All required fields must be completed.</span></div>
//               <div className="ur-card-icon"><LockKeyhole size={21}/></div>
//             </div>
//             <div className="ur-form-body">
//               {errorMsg && <div className="ur-error"><XCircle size={17}/><span>{errorMsg}</span></div>}

//               <div className="ur-group">
//                 <div className="ur-group-head"><Users size={15}/> Referral details</div>
//                 <div className="ur-sponsor">
//                   <div className="ur-sponsor-label"><label htmlFor="ur-sponsor">Sponsor ID</label><em>OPTIONAL REFERRAL</em></div>
//                   <div className="ur-sponsor-input">
//                     <input id="ur-sponsor" type="text" value={sponsorId} placeholder="Enter sponsor ID" onChange={(e)=>{const value=e.target.value.replace(/\D/g,"");setSponsorId(value);fetchSponsorName(value);}}/>
//                     <div className="ur-sponsor-status">
//                       {sponsorName === "Invalid Sponsor" && <XCircle size={18} color="#C44E45"/>}
//                       {sponsorName && sponsorName !== "Invalid Sponsor" && <CheckCircle2 size={18} color="#1D8B63"/>}
//                     </div>
//                   </div>
//                   <p className="ur-sponsor-result" style={{color:sponsorName==="Invalid Sponsor"?"#C44E45":"#1D8B63"}}>
//                     {sponsorName ? sponsorName==="Invalid Sponsor" ? "This sponsor ID could not be verified." : `Sponsor verified: ${sponsorName}` : "If you have a sponsor ID, enter it here."}
//                   </p>
//                 </div>
//               </div>

//               <form onSubmit={handleRegister}>
//                 <div className="ur-group">
//                   <div className="ur-group-head"><User size={15}/> Personal details</div>
//                   <div className="ur-grid">
//                     <div className="ur-field">
//                       <label htmlFor="ur-name">Full name</label>
//                       <div className="ur-control"><User className="ur-field-icon" size={17}/><input id="ur-name" type="text" placeholder="Your full name" value={name} onChange={(e)=>setName(e.target.value.replace(/[^A-Za-z\s]/g,""))} autoComplete="name"/></div>
//                     </div>
//                     <div className="ur-field">
//                       <label htmlFor="ur-email">Email address</label>
//                       <div className="ur-control"><Mail className="ur-field-icon" size={17}/><input id="ur-email" type="email" placeholder="Your Gmail address" value={email} onChange={(e)=>setEmail(e.target.value)} autoComplete="email"/></div>
//                     </div>
//                     <div className="ur-field">
//                       <label>Country</label>
//                       <div className="ur-control"><Globe className="ur-field-icon" size={17} style={{zIndex:3}}/><Select className="ur-select" options={countryOptions} value={countryOptions.find(item=>item.value===country)||null} onChange={selected=>setCountry(selected?selected.value:"")} styles={selectStyles} placeholder="Select country" isSearchable={false}/></div>
//                     </div>
//                     <div className="ur-field">
//                       <label htmlFor="ur-mobile">Mobile number</label>
//                       <div className="ur-control"><Phone className="ur-field-icon" size={17}/><input id="ur-mobile" type="tel" placeholder="Mobile number" value={mobile} onChange={handleMobileChange} inputMode="numeric" autoComplete="tel"/></div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="ur-group">
//                   <div className="ur-group-head"><Wallet size={15}/> Wallet details</div>
//                   <div className="ur-field full">
//                     <label htmlFor="ur-wallet">USDT BEP20 wallet address</label>
//                     <div className="ur-control"><Wallet className="ur-field-icon" size={17}/><input id="ur-wallet" type="text" placeholder="Paste your BEP20 address (0x...)" value={walletAddress} onChange={e=>setWalletAddress(e.target.value)} autoComplete="off" spellCheck="false"/></div>
//                   </div>
//                 </div>

//                 <button type="submit" className="ur-submit" disabled={loading}>
//                   {loading ? <><RefreshCw size={17} style={{animation:"urSpin 1s linear infinite"}}/> SUBMITTING DETAILS...</> : <>CREATE ACCOUNT <ArrowRight size={18}/></>}
//                 </button>
//               </form>

//               <div className="ur-legal"><LockKeyhole size={13}/> Your information is submitted through the account registration service.</div>
//               <div className="ur-login-note">Already registered? <Link to="/login">Go to sign in</Link></div>
//             </div>
//           </section>
//         </section>
//       </main>

//       <footer className="ur-footer">© {new Date().getFullYear()} ONPASSIVE GLOBAL. All rights reserved.</footer>

//       {showPopup && registeredData && (
//         <div className="ur-overlay">
//           <section className="ur-modal" role="dialog" aria-modal="true" aria-labelledby="ur-success-title">
//             <div className="ur-modal-head">
//               <div className="ur-modal-success"><CheckCircle2 size={29}/></div>
//               <h2 id="ur-success-title">Registration complete</h2>
//               <p>Your ONPASSIVE GLOBAL account has been created, {registeredData.name}. Save your sign-in details before continuing.</p>
//             </div>
//             <div className="ur-modal-body">
//               <div className="ur-modal-kicker">YOUR SIGN-IN DETAILS</div>
//               <div className="ur-credential">
//                 <div className="ur-credential-info"><div className="ur-credential-label">USER ID</div><div className="ur-credential-value">{registeredData.userId}</div></div>
//                 <button type="button" className="ur-copy" onClick={()=>copyToClipboard(registeredData.userId,"User ID")} aria-label="Copy user ID" title="Copy user ID"><Copy size={16}/></button>
//               </div>
//               <div className="ur-credential">
//                 <div className="ur-credential-info">
//                   <div className="ur-credential-label">PASSWORD</div>
//                   <div className="ur-credential-value">{registeredData.password}</div>
//                 </div>
//                 <button type="button" className="ur-copy" onClick={()=>copyToClipboard(registeredData.password,"Password")} aria-label="Copy password" title="Copy password"><Copy size={16}/></button>
//               </div>
//               {copyMessage && <div className="ur-copy-message">{copyMessage}</div>}
//               <div className="ur-warning"><span>!</span><span>Keep these credentials in a safe place. Do not share your password with anyone. You will need them to sign in.</span></div>
//               <button type="button" className="ur-continue" onClick={handlePopupClose}>CONTINUE TO SIGN IN <ArrowRight size={17}/></button>
//               <div className="ur-modal-foot"><ShieldCheck size={12} style={{display:"inline",verticalAlign:"middle",marginRight:5}}/> Keep your account credentials private.</div>
//             </div>
//           </section>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Register;


import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate, useLocation, Link } from "react-router-dom";
import Select from "react-select";
import FingerprintJS from "@fingerprintjs/fingerprintjs";
import {
  Globe, User, Mail, Phone, CheckCircle2, XCircle, ArrowRight, Copy,
  LockKeyhole, RefreshCw, Eye, EyeOff, ShieldCheck, Download, AlertTriangle,
} from "lucide-react";

function Register() {
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("India");
  const [sponsorId, setSponsorId] = useState("");
  const [sponsorName, setSponsorName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [registeredData, setRegisteredData] = useState(null);
  const [copyMessage, setCopyMessage] = useState("");
  const [showPopupPassword, setShowPopupPassword] = useState(false);

  const countryOptions = [
    { value: "India", label: "🇮🇳 India (+91)" },
    { value: "USA", label: "🇺🇸 United States (+1)" },
    { value: "UK", label: "🇬🇧 United Kingdom (+44)" },
    { value: "UAE", label: "🇦🇪 UAE (+971)" },
    { value: "Australia", label: "🇦🇺 Australia (+61)" },
    { value: "Canada", label: "🇨🇦 Canada (+1)" },
    { value: "Singapore", label: "🇸🇬 Singapore (+65)" },
    { value: "Malaysia", label: "🇲🇾 Malaysia (+60)" },
    { value: "PK", label: "🇵🇰 Pakistan (+92)" },
    { value: "Bangladesh", label: "🇧🇩 Bangladesh (+880)" },
    { value: "Nepal", label: "🇳🇵 Nepal (+977)" },
    { value: "South Africa", label: "🇿🇦 South Africa (+27)" },
    { value: "Nigeria", label: "🇳🇬 Nigeria (+234)" },
    { value: "Saudi Arabia", label: "🇸🇦 Saudi Arabia (+966)" },
    { value: "Qatar", label: "🇶🇦 Qatar (+974)" },
    { value: "Oman", label: "🇴🇲 Oman (+968)" },
    { value: "Kuwait", label: "🇰🇼 Kuwait (+965)" },
    { value: "Bahrain", label: "🇧🇭 Bahrain (+973)" },
    { value: "Germany", label: "🇩🇪 Germany (+49)" },
    { value: "France", label: "🇫🇷 France (+33)" },
    { value: "Italy", label: "🇮🇹 Italy (+39)" },
    { value: "Spain", label: "🇪🇸 Spain (+34)" },
    { value: "Netherlands", label: "🇳🇱 Netherlands (+31)" },
    { value: "Ireland", label: "🇮🇪 Ireland (+353)" },
    { value: "Switzerland", label: "🇨🇭 Switzerland (+41)" },
    { value: "New Zealand", label: "🇳🇿 New Zealand (+64)" },
    { value: "Sri Lanka", label: "🇱🇰 Sri Lanka (+94)" },
    { value: "China", label: "🇨🇳 China (+86)" },
    { value: "Japan", label: "🇯🇵 Japan (+81)" },
    { value: "South Korea", label: "🇰🇷 South Korea (+82)" },
    { value: "Indonesia", label: "🇮🇩 Indonesia (+62)" },
    { value: "Philippines", label: "🇵🇭 Philippines (+63)" },
    { value: "Thailand", label: "🇹🇭 Thailand (+66)" },
    { value: "Vietnam", label: "🇻🇳 Vietnam (+84)" },
    { value: "Mexico", label: "🇲🇽 Mexico (+52)" },
    { value: "Brazil", label: "🇧🇷 Brazil (+55)" },
  ];

  useEffect(() => {
    const ref = new URLSearchParams(location.search).get("ref");
    if (ref) {
      setSponsorId(ref);
      fetchSponsorName(ref);
    }
  }, [location.search]);

  const fetchSponsorName = async (id) => {
    if (id.length < 3) { setSponsorName(""); return; }
    try {
      const res = await api.get(`/user/sponsor-name/${id}?t=${Date.now()}`);
      setSponsorName(res.data.name);
    } catch {
      setSponsorName("Invalid Sponsor");
    }
  };

  const handleMobileChange = (e) => {
    let value = e.target.value.replace(/\D/g, "").replace(/^0+/, "");
    if (value.length > 15) value = value.slice(0, 15);
    setMobile(value);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMobile = mobile.trim();

    if (!sponsorId.trim() || !cleanName || !cleanMobile || !cleanEmail || !country || !password || !confirmPassword) {
      setErrorMsg("Please complete all required fields.");
      return;
    }
    if (sponsorName === "Invalid Sponsor") {
      setErrorMsg("Please enter a valid Sponsor / Referral ID.");
      return;
    }
    if (!/^[A-Za-z\s]{3,50}$/.test(cleanName)) {
      setErrorMsg("Invalid name. Use 3–50 letters only.");
      return;
    }
    if (!cleanEmail.toLowerCase().endsWith("@gmail.com")) {
      setErrorMsg("Only @gmail.com emails are accepted.");
      return;
    }
    if (country === "India" && cleanMobile.length !== 10) {
      setErrorMsg("Mobile number must be exactly 10 digits for India.");
      return;
    }
    if (cleanMobile.length < 10 || cleanMobile.length > 15) {
      setErrorMsg("Mobile number is invalid.");
      return;
    }
    if (password.length < 8) {
      setErrorMsg("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Password and Confirm Password do not match.");
      return;
    }

    setLoading(true);
    try {
      const fp = await FingerprintJS.load();
      const result = await fp.get();
      const response = await api.post("/auth/register", {
        name: cleanName,
        mobile: cleanMobile,
        email: cleanEmail,
        country,
        sponsorId: sponsorId.trim(),
        password,
        confirmPassword,
        deviceId: result.visitorId,
      });
      setRegisteredData({
        userId: response.data.userId,
        password: response.data.password || password,
        name: response.data.name || cleanName,
        email: cleanEmail,
        mobile: cleanMobile,
        country,
        sponsorId: sponsorId.trim(),
      });
      setShowPopup(true);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Registration failed. Please check your details and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePopupClose = () => { setShowPopup(false); navigate("/login"); };

  const copyToClipboard = async (text, label) => {
    try {
      await navigator.clipboard.writeText(String(text));
      setCopyMessage(`${label} copied successfully!`);
    } catch {
      setCopyMessage("Unable to copy. Please copy manually.");
    }
    setTimeout(() => setCopyMessage(""), 2200);
  };

  const copyAllDetails = async () => {
    if (!registeredData) return;
    const details = [
      "ONPASSIVE GLOBAL - ACCOUNT CREDENTIALS",
      `Member ID: ${registeredData.userId}`,
      `Password: ${registeredData.password}`,
      `Full Name: ${registeredData.name}`,
      `Sponsor ID: ${registeredData.sponsorId}`,
      `Email Address: ${registeredData.email}`,
      `Mobile Number: ${registeredData.mobile}`,
    ].join("\n");
    await copyToClipboard(details, "All account details");
  };

  const downloadDetails = () => {
    if (!registeredData) return;
    const details = [
      "ONPASSIVE GLOBAL - ACCOUNT CREDENTIALS",
      "=====================================",
      `Member ID: ${registeredData.userId}`,
      `Password: ${registeredData.password}`,
      `Full Name: ${registeredData.name}`,
      `Sponsor ID: ${registeredData.sponsorId}`,
      `Email Address: ${registeredData.email}`,
      `Mobile Number: ${registeredData.mobile}`,
    ].join("\n");
    const blob = new Blob([details], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ONPASSIVE-GLOBAL-${registeredData.userId}-credentials.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const selectStyles = {
    control: (base, state) => ({
      ...base, minHeight: 43, borderRadius: 10,
      border: state.isFocused ? "1px solid #3B82F6" : "1px solid #1E40AF",
      background: "#0B1F3A", boxShadow: state.isFocused ? "0 0 0 3px #3B82F622" : "none",
      paddingLeft: 7, cursor: "pointer", "&:hover": { borderColor: "#3B82F6" },
    }),
    valueContainer: (base) => ({ ...base, padding: "0 8px" }),
    singleValue: (base) => ({ ...base, color: "#EAFBFF", fontWeight: 600, fontSize: 12 }),
    placeholder: (base) => ({ ...base, color: "#718B98", fontSize: 12 }),
    input: (base) => ({ ...base, color: "#EAFBFF", fontSize: 12 }),
    indicatorSeparator: () => ({ display: "none" }),
    dropdownIndicator: (base) => ({ ...base, color: "#D9F8FA", padding: 7 }),
    menu: (base) => ({ ...base, zIndex: 20, background: "#102A4C", border: "1px solid #1D4ED8", borderRadius: 10, overflow: "hidden" }),
    option: (base, state) => ({ ...base, background: state.isFocused ? "#1E40AF" : "#102A4C", color: "#EAFBFF", padding: "10px 12px", fontSize: 12, cursor: "pointer" }),
  };

  return (
    <div className="oi-register-page">
      <style>{`
        .oi-register-page{min-height:100vh;padding:22px 14px 28px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;background:radial-gradient(ellipse at 50% 0%,#12315B 0%,#07172B 48%,#040D1B 100%);color:#EAFBFF;font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
        .oi-register-page:before,.oi-register-page:after{content:"";position:fixed;width:7px;height:7px;border:1px solid #38BDF8;border-radius:50%;box-shadow:0 0 13px #38BDF8;top:15px;left:15px;pointer-events:none}
        .oi-register-page:after{left:auto;right:15px}
        .oi-register-page *{box-sizing:border-box}
        .oi-card{width:min(100%,575px);position:relative;padding:35px 40px 25px;border:1px solid #1D4ED8;border-radius:21px;background:linear-gradient(155deg,rgba(19,45,82,.98),rgba(12,32,61,.98));box-shadow:0 0 0 1px #2563EB22,0 0 32px #2563EB18,0 24px 70px #0008}
        .oi-card:before{content:"";position:absolute;inset:-1px;border-radius:22px;padding:1px;background:linear-gradient(135deg,#60A5FA,#1D4ED8 35%,#0B1F3A 70%,#3B82F6);-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none;opacity:.7}
        .oi-brand{display:flex;justify-content:center;align-items:center;gap:13px;margin:0 auto 27px;text-align:left}
        .oi-brand-mark{width:39px;height:43px;display:grid;place-items:center;clip-path:polygon(50% 0,94% 22%,94% 78%,50% 100%,6% 78%,6% 22%);border:0;background:linear-gradient(145deg,#60A5FA,#1D4ED8);color:#F1FFFF;font:700 25px Georgia,serif;text-shadow:0 0 8px #fff;filter:drop-shadow(0 0 8px #3B82F6)}
        .oi-brand-name{font-size:20px;line-height:1.1;font-weight:900;letter-spacing:-.5px;color:#F3FFFF;white-space:nowrap}
        .oi-brand-name span{color:#60A5FA}
        .oi-brand-tag{margin-top:5px;color:#93C5FD;font:700 9px ui-monospace,SFMono-Regular,monospace;letter-spacing:2px;text-align:center}
        .oi-kicker{width:max-content;max-width:100%;margin:0 auto 10px;padding:6px 18px;border:1px solid #1D4ED8;border-radius:30px;color:#60A5FA;font-size:11px;font-weight:800;letter-spacing:.35px}
        .oi-title{text-align:center;margin:0;color:#F6FFFF;font-size:clamp(27px,5vw,31px);line-height:1.15;font-weight:950;letter-spacing:-1.1px}
        .oi-title span{color:#60A5FA}
        .oi-subtitle{text-align:center;margin:8px 0 27px;color:#91AAB6;font-size:11px;font-weight:700;letter-spacing:.25px}
        .oi-field{min-width:0;margin-bottom:19px}
        .oi-field label{display:block;margin:0 0 8px;color:#D2E3E9;font-size:11px;font-weight:850;letter-spacing:.15px;text-transform:uppercase}
        .oi-field label b{color:#60A5FA}
        .oi-input-wrap{position:relative}
        .oi-input{width:100%;height:42px;border:1px solid #1E40AF;border-radius:12px;background:#0B1F3A;color:#F1FFFF;padding:0 15px;outline:none;font:500 13px Inter,ui-sans-serif,system-ui,sans-serif;transition:border-color .2s,box-shadow .2s}
        .oi-input::placeholder{color:#6E8794}
        .oi-input:focus{border-color:#3B82F6;box-shadow:0 0 0 3px #3B82F61B}
        .oi-input.has-icon{padding-right:45px}
        .oi-password-toggle{position:absolute;right:12px;top:50%;transform:translateY(-50%);display:grid;place-items:center;border:0;background:transparent;color:#8DAAB5;padding:4px;cursor:pointer}
        .oi-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}
        .oi-country .oi-field label{margin-bottom:8px}
        .oi-sponsor-status{position:absolute;right:13px;top:12px}
        .oi-sponsor-result{margin:6px 2px 0;font-size:10px;font-weight:650}
        .oi-error{display:flex;align-items:flex-start;gap:8px;padding:11px 12px;margin:0 0 17px;border:1px solid #A94B58;border-radius:10px;background:#4A202A;color:#FFDCE1;font-size:11px;line-height:1.5}
        .oi-submit{width:100%;height:47px;margin-top:0;border:0;border-radius:12px;background:linear-gradient(105deg,#2563EB 0%,#3B82F6 100%);color:#06232D;display:flex;align-items:center;justify-content:center;gap:8px;font-size:11px;font-weight:950;letter-spacing:.55px;cursor:pointer;box-shadow:0 9px 22px #2563EB2B;transition:transform .2s,filter .2s}
        .oi-submit:hover:not(:disabled){transform:translateY(-1px);filter:brightness(1.07)}
        .oi-submit:disabled{opacity:.65;cursor:wait}
        .oi-login{text-align:center;margin:24px 0 19px;color:#9CB1BB;font-size:11px}
        .oi-login a{color:#60A5FA;text-decoration:none;font-weight:850}
        .oi-footer-links{display:flex;justify-content:center;flex-wrap:wrap;gap:11px;padding-top:17px;border-top:1px solid #FFFFFF13;color:#9CB0BA;font-size:10px}
        .oi-footer-links a{color:inherit;text-decoration:none}
        .oi-dot{color:#55717D}
        .oi-entity-note{text-align:center;margin:10px 0 0;color:#617E8B;font-size:9px}
        .oi-overlay{position:fixed;inset:0;z-index:2000;padding:18px;display:flex;align-items:center;justify-content:center;background:#020D14D9;backdrop-filter:blur(9px)}
        .oi-modal{width:min(100%,680px);max-height:94vh;overflow:auto;background:#12364A;border:1px solid #2563EB;border-radius:22px;box-shadow:0 0 38px #2563EB24,0 30px 90px #0009}
        .oi-modal-head{padding:34px 30px 25px;text-align:center;background:linear-gradient(160deg,#143E54,#102E43);border-bottom:1px solid #1D5C7D}
        .oi-modal-success{width:100px;height:100px;border-radius:28px;display:grid;place-items:center;background:linear-gradient(135deg,#2563EB,#38BDF8 58%,#F4D35E);color:#061B2A;margin:0 auto 15px;box-shadow:0 12px 32px #2563EB35}
        .oi-modal-head .oi-complete-pill{display:inline-flex;align-items:center;gap:8px;padding:7px 15px;border:1px solid #1D7890;border-radius:30px;background:#0C4655;color:#38BDF8;font:800 11px ui-monospace,monospace;letter-spacing:1px;margin-bottom:18px}
        .oi-modal-head h2{margin:0 0 10px;color:#F2FFFF;font-size:clamp(25px,4vw,36px);font-weight:950;letter-spacing:-1.2px;text-transform:uppercase}
        .oi-modal-head h2 span{color:#38BDF8}
        .oi-modal-head p{max-width:560px;margin:0 auto;color:#A9C0CC;font-size:13px;line-height:1.75}
        .oi-modal-body{padding:22px 30px 28px}
        .oi-modal-alert{display:flex;align-items:flex-start;gap:13px;padding:16px 18px;margin:0 0 20px;border:1px solid #8A7650;border-radius:17px;background:#2C3036;color:#E4E8EF;font-size:12px;line-height:1.65}
        .oi-modal-alert-icon{width:39px;height:39px;flex-shrink:0;border-radius:13px;display:grid;place-items:center;background:#5A512F;color:#F4D35E}
        .oi-modal-alert strong{display:block;color:#F4D35E;font-size:13px;margin-bottom:3px}
        .oi-modal-kicker{color:#38BDF8;font-size:10px;font-weight:900;letter-spacing:1.4px;margin:0 0 12px}
        .oi-credential-panel{padding:18px 20px;border:1px solid #15566D;border-radius:19px;background:#0D2939}
        .oi-credential{display:flex;align-items:center;gap:12px;padding:14px 15px;margin-bottom:10px;border:1px solid #176078;border-radius:14px;background:#071F2B}
        .oi-credential.password-row{border-color:#5D5A37}
        .oi-credential-info{flex:1;min-width:0}.oi-credential-label{color:#91AAB6;font-size:9px;font-weight:850;letter-spacing:1px;margin-bottom:5px}.oi-credential-value{color:#38D5F2;font:800 22px ui-monospace,monospace;overflow-wrap:anywhere}.oi-credential.password-row .oi-credential-value{color:#F4D35E;font-size:19px}
        .oi-copy{min-width:78px;height:38px;flex-shrink:0;border:1px solid #24718B;border-radius:10px;background:#123A50;color:#EAFBFF;display:flex;align-items:center;justify-content:center;gap:7px;font-size:11px;font-weight:800;cursor:pointer}
        .oi-copy:hover,.oi-modal-action:hover{filter:brightness(1.15)}
        .oi-password-reveal{width:36px;height:38px;flex-shrink:0;border:1px solid #315F75;border-radius:9px;background:#123A50;color:#9DC5D5;display:grid;place-items:center;cursor:pointer}
        .oi-detail-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}
        .oi-detail{min-width:0;padding:13px;border:1px solid #12485C;border-radius:13px;background:#071F2B}
        .oi-detail-label{color:#91AAB6;font:700 9px ui-monospace,monospace;letter-spacing:.8px;margin-bottom:5px}
        .oi-detail-value{color:#EAFBFF;font:750 12px ui-monospace,monospace;overflow-wrap:anywhere}
        .oi-detail-value.accent{color:#38D5F2}
        .oi-modal-actions{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:28px 0 20px}
        .oi-modal-action{height:58px;border:1px solid #1B7189;border-radius:14px;background:#12394B;color:#38D5F2;display:flex;align-items:center;justify-content:center;gap:9px;font-size:12px;font-weight:950;letter-spacing:.3px;cursor:pointer}
        .oi-modal-action.copy-all{border-color:#6E6337;color:#F4D35E}
        .oi-continue{width:100%;height:68px;border:0;border-radius:17px;background:linear-gradient(105deg,#2563EB,#38BDF8 58%,#F4D35E);color:#061B2A;font-size:14px;font-weight:950;letter-spacing:.5px;display:flex;align-items:center;justify-content:center;gap:12px;cursor:pointer;box-shadow:0 12px 25px #2563EB30}
        .oi-modal-foot{text-align:center;color:#8FAAB5;font-size:10px;margin-top:15px}
        @keyframes oiSpin{to{transform:rotate(360deg)}}
        @media(max-width:560px){.oi-register-page{padding:13px 10px;align-items:flex-start}.oi-card{margin:10px auto;padding:27px 19px 21px;border-radius:18px}.oi-brand{margin-bottom:23px}.oi-brand-name{font-size:18px}.oi-title{font-size:27px}.oi-subtitle{font-size:9px;margin-bottom:23px}.oi-field{margin-bottom:16px}.oi-row{gap:10px}.oi-input{height:41px;font-size:12px;padding-left:12px}.oi-field label{font-size:10px}.oi-login{margin-top:21px}.oi-footer-links{gap:8px;font-size:9px}.oi-modal-head{padding:25px 18px 20px}.oi-modal-success{width:78px;height:78px;border-radius:23px}.oi-modal-body{padding:18px 14px 20px}.oi-modal-alert{padding:12px}.oi-credential-panel{padding:12px}.oi-credential{padding:11px 10px;gap:7px}.oi-credential-value{font-size:18px}.oi-copy{min-width:62px;font-size:10px}.oi-detail-grid{gap:8px}.oi-detail{padding:10px}.oi-modal-actions{gap:8px;margin:20px 0 15px}.oi-modal-action{height:52px;font-size:10px}.oi-continue{height:58px;font-size:12px}}
        @media(max-width:380px){.oi-card{padding-left:15px;padding-right:15px}.oi-row{grid-template-columns:1fr}.oi-brand-name{font-size:16px}}
        @media(prefers-reduced-motion:reduce){.oi-submit{transition:none}}
      `}</style>

      <main className="oi-card">
        <div className="oi-brand">
          <div className="oi-brand-mark">O</div>
          <div><div className="oi-brand-name">ONPASSIVE <span>GLOBAL</span></div><div className="oi-brand-tag">LEVEL UNLOCKING PROTOCOL</div></div>
        </div>
        <div className="oi-kicker">REGISTER NEW INVESTOR</div>
        <h1 className="oi-title">CREATE <span>ACCOUNT</span></h1>
        <p className="oi-subtitle">JOIN THE ONPASSIVE GLOBAL LEVEL UNLOCKING PROTOCOL</p>

        {errorMsg && <div className="oi-error"><XCircle size={16}/><span>{errorMsg}</span></div>}

        <div className="oi-field">
          <label htmlFor="oi-sponsor">SPONSOR / REFERRAL ID <b>*</b></label>
          <div className="oi-input-wrap">
            <input id="oi-sponsor" className="oi-input" type="text" value={sponsorId} placeholder="ENTER SPONSOR ID (E.G. 1234567)" onChange={(e)=>{const value=e.target.value.trim();setSponsorId(value);fetchSponsorName(value);}} autoComplete="off" />
            <div className="oi-sponsor-status">{sponsorName === "Invalid Sponsor" ? <XCircle size={17} color="#FF7885"/> : sponsorName ? <CheckCircle2 size={17} color="#60A5FA"/> : null}</div>
          </div>
          {sponsorName && <p className="oi-sponsor-result" style={{color:sponsorName === "Invalid Sponsor" ? "#FF8790" : "#93C5FD"}}>{sponsorName === "Invalid Sponsor" ? "Sponsor ID could not be verified." : `Sponsor verified: ${sponsorName}`}</p>}
        </div>

        <form onSubmit={handleRegister}>
          <div className="oi-field">
            <label htmlFor="oi-name">FULL NAME <b>*</b></label>
            <input id="oi-name" className="oi-input" type="text" placeholder="Enter your full name" value={name} onChange={(e)=>setName(e.target.value.replace(/[^A-Za-z\s]/g,""))} autoComplete="name" />
          </div>
          <div className="oi-field">
            <label htmlFor="oi-email">EMAIL ADDRESS <b>*</b></label>
            <input id="oi-email" className="oi-input" type="email" placeholder="name@example.com" value={email} onChange={(e)=>setEmail(e.target.value)} autoComplete="email" />
          </div>
          <div className="oi-row">
            <div className="oi-field oi-country">
              <label>COUNTRY <b>*</b></label>
              <Select options={countryOptions} value={countryOptions.find(item=>item.value===country)||null} onChange={selected=>setCountry(selected?selected.value:"")} styles={selectStyles} placeholder="Select country" isSearchable />
            </div>
            <div className="oi-field">
              <label htmlFor="oi-mobile">PHONE NUMBER <b>*</b></label>
              <input id="oi-mobile" className="oi-input" type="tel" placeholder="Phone number" value={mobile} onChange={handleMobileChange} inputMode="numeric" autoComplete="tel" />
            </div>
          </div>
          <div className="oi-row">
            <div className="oi-field">
              <label htmlFor="oi-password">PASSWORD <b>*</b></label>
              <div className="oi-input-wrap"><input id="oi-password" className="oi-input has-icon" type={showPassword ? "text" : "password"} placeholder="Create password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="new-password"/><button type="button" className="oi-password-toggle" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={16}/> : <Eye size={16}/>}</button></div>
            </div>
            <div className="oi-field">
              <label htmlFor="oi-confirm-password">CONFIRM PASSWORD <b>*</b></label>
              <div className="oi-input-wrap"><input id="oi-confirm-password" className="oi-input has-icon" type={showConfirmPassword ? "text" : "password"} placeholder="Confirm password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} autoComplete="new-password"/><button type="button" className="oi-password-toggle" onClick={()=>setShowConfirmPassword(v=>!v)} aria-label={showConfirmPassword ? "Hide password" : "Show password"}>{showConfirmPassword ? <EyeOff size={16}/> : <Eye size={16}/>}</button></div>
            </div>
          </div>
          <button type="submit" className="oi-submit" disabled={loading}>{loading ? <><RefreshCw size={16} style={{animation:"oiSpin 1s linear infinite"}}/> CREATING ACCOUNT...</> : <>REGISTER ACCOUNT <ArrowRight size={17}/></>}</button>
        </form>

        <div className="oi-login">Already have an account? <Link to="/login">Sign In Here</Link></div>
        <div className="oi-footer-links"><Link to="/terms">Terms of Service</Link><span className="oi-dot">•</span><Link to="/privacy">Privacy Policy</Link><span className="oi-dot">•</span><Link to="/disclaimer">Disclaimer</Link></div>
        <div className="oi-entity-note">GST-Registered Business Entity • Official Member Portal</div>
      </main>

      {showPopup && registeredData && (
        <div className="oi-overlay">
          <section className="oi-modal" role="dialog" aria-modal="true" aria-labelledby="oi-success-title">
            <div className="oi-modal-head">
              <div className="oi-modal-success"><ShieldCheck size={48}/></div>
              <div className="oi-complete-pill"><CheckCircle2 size={13}/> REGISTRATION COMPLETE</div>
              <h2 id="oi-success-title">YOUR ACCOUNT <span>CREDENTIALS</span></h2>
             </div>
            <div className="oi-modal-body">
              
              <div className="oi-credential-panel">
                <div className="oi-credential">
                  <div className="oi-credential-info"><div className="oi-credential-label">ASSIGNED MEMBER ID</div><div className="oi-credential-value">{registeredData.userId}</div></div>
                  <button type="button" className="oi-copy" onClick={()=>copyToClipboard(registeredData.userId,"Member ID")} aria-label="Copy member ID"><Copy size={14}/> Copy</button>
                </div>
               <div className="oi-credential password-row">
  <div className="oi-credential-info">
    <div className="oi-credential-label">LOGIN PASSWORD</div>
    <div className="oi-credential-value">{registeredData.password}</div>
  </div>

  <button
    type="button"
    className="oi-copy"
    onClick={() => copyToClipboard(registeredData.password, "Password")}
    aria-label="Copy password"
  >
    <Copy size={14} /> Copy
  </button>
</div>
                <div className="oi-detail-grid">
                  <div className="oi-detail"><div className="oi-detail-label">FULL NAME</div><div className="oi-detail-value">{registeredData.name}</div></div>
                  <div className="oi-detail"><div className="oi-detail-label">SPONSOR ID</div><div className="oi-detail-value accent">{registeredData.sponsorId || "—"}</div></div>
                  <div className="oi-detail"><div className="oi-detail-label">EMAIL ADDRESS</div><div className="oi-detail-value">{registeredData.email}</div></div>
                  <div className="oi-detail"><div className="oi-detail-label">MOBILE NUMBER</div><div className="oi-detail-value">{registeredData.mobile}</div></div>
                </div>
              </div>
              {copyMessage && <div className="oi-modal-foot" role="status">{copyMessage}</div>}
              <div className="oi-modal-actions">
                <button type="button" className="oi-modal-action" onClick={downloadDetails}><Download size={17}/> DOWNLOAD (.TXT)</button>
                <button type="button" className="oi-modal-action copy-all" onClick={copyAllDetails}><Copy size={16}/> COPY ALL DETAILS</button>
              </div>
              <button type="button" className="oi-continue" onClick={handlePopupClose}>PROCEED TO LOGIN <ArrowRight size={19}/></button>
              <div className="oi-modal-foot"><ShieldCheck size={12} style={{display:"inline",verticalAlign:"middle",marginRight:5}}/> Keep your account credentials private and secure.</div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default Register;
