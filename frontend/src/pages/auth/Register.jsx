 


import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate, useLocation, Link } from "react-router-dom";
import Select from "react-select";
import Confetti from "react-confetti";
import FingerprintJS from "@fingerprintjs/fingerprintjs";

import {
  Globe,
  Users,
  User,
  Mail,
  Phone,
  Wallet,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Copy,
  Sparkles,
  LockKeyhole,
  BadgeCheck,
  RefreshCw,
  ChevronRight,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";

function Register() {
  const navigate = useNavigate();
  const location = useLocation();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
  const [sponsorId, setSponsorId] = useState("");
  const [sponsorName, setSponsorName] = useState("");

  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [registeredData, setRegisteredData] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  // New popup states
  const [showPassword, setShowPassword] = useState(true);
  const [copyMessage, setCopyMessage] = useState("");

  const countryOptions = [
    { value: "India", label: "India (+91)" },
    { value: "USA", label: "United States (+1)" },
    { value: "UK", label: "United Kingdom (+44)" },
    { value: "UAE", label: "UAE (+971)" },
    { value: "Australia", label: "Australia (+61)" },
    { value: "Canada", label: "Canada (+1)" },
    { value: "Singapore", label: "Singapore (+65)" },
    { value: "Malaysia", label: "Malaysia (+60)" },
    { value: "PK", label: "Pakistan (+92)" },
    { value: "Bangladesh", label: "Bangladesh (+880)" },
    { value: "Nepal", label: "Nepal (+977)" },
    { value: "South Africa", label: "South Africa (+27)" },
    { value: "Nigeria", label: "Nigeria (+234)" },
    { value: "Saudi Arabia", label: "Saudi Arabia (+966)" },
    { value: "Qatar", label: "Qatar (+974)" },
    { value: "Oman", label: "Oman (+968)" },
    { value: "Kuwait", label: "Kuwait (+965)" },
    { value: "Bahrain", label: "Bahrain (+973)" },
    { value: "Germany", label: "Germany (+49)" },
    { value: "France", label: "France (+33)" },
    { value: "Italy", label: "Italy (+39)" },
    { value: "Spain", label: "Spain (+34)" },
    { value: "Netherlands", label: "Netherlands (+31)" },
    { value: "Ireland", label: "Ireland (+353)" },
    { value: "Switzerland", label: "Switzerland (+41)" },
    { value: "New Zealand", label: "New Zealand (+64)" },
    { value: "Sri Lanka", label: "Sri Lanka (+94)" },
    { value: "China", label: "China (+86)" },
    { value: "Japan", label: "Japan (+81)" },
    { value: "South Korea", label: "South Korea (+82)" },
    { value: "Indonesia", label: "Indonesia (+62)" },
    { value: "Philippines", label: "Philippines (+63)" },
    { value: "Thailand", label: "Thailand (+66)" },
    { value: "Vietnam", label: "Vietnam (+84)" },
    { value: "Mexico", label: "Mexico (+52)" },
    { value: "Brazil", label: "Brazil (+55)" },
  ];

  // Referral URL behavior
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const ref = params.get("ref");

    if (ref) {
      setSponsorId(ref);
      fetchSponsorName(ref);
    }
  }, [location.search]);

  // Sponsor API
  const fetchSponsorName = async (id) => {
    if (id.length < 3) {
      setSponsorName("");
      return;
    }

    try {
      const res = await api.get(
        `/user/sponsor-name/${id}?t=${new Date().getTime()}`
      );
      setSponsorName(res.data.name);
    } catch {
      setSponsorName("Invalid Sponsor");
    }
  };

  const handleMobileChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    value = value.replace(/^0+/, "");

    if (value.length > 15) value = value.slice(0, 15);
    setMobile(value);
  };

  // Registration backend flow - unchanged
  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMobile = mobile.trim();
    const cleanWallet = walletAddress.trim();

    if (
      !cleanName ||
      !cleanMobile ||
      !cleanEmail ||
      !country ||
      !cleanWallet
    ) {
      setErrorMsg(
        "All fields, including the BEP20 Wallet Address, are required."
      );
      return;
    }

    const nameRegex = /^[A-Za-z\s]{3,50}$/;

    if (!nameRegex.test(cleanName)) {
      setErrorMsg(
        "Invalid Name. Only alphabets are allowed (No symbols or numbers)."
      );
      return;
    }

    if (!cleanEmail.toLowerCase().endsWith("@gmail.com")) {
      setErrorMsg("Only @gmail.com emails are accepted.");
      return;
    }

    if (country === "India" && cleanMobile.length !== 10) {
      setErrorMsg("Mobile number must be exactly 10 digits for India.");
      return;
    } else if (
      cleanMobile.length < 10 ||
      cleanMobile.length > 15
    ) {
      setErrorMsg("Mobile number must be between 10 to 15 digits.");
      return;
    }

    if (!/^0x[a-fA-F0-9]{28,48}$/.test(cleanWallet)) {
      setErrorMsg(
        'Invalid Wallet Address. It must start with "0x" and be a valid length.'
      );
      return;
    }

    setLoading(true);

    try {
      const fpPromise = FingerprintJS.load();
      const fp = await fpPromise;
      const result = await fp.get();
      const visitorId = result.visitorId;

      // Same endpoint and exact original payload
      const response = await api.post("/auth/register", {
        name: cleanName,
        mobile: cleanMobile,
        email: cleanEmail,
        country,
        sponsorId,
        walletAddress: cleanWallet,
        deviceId: visitorId,
      });

      // Backend-generated credentials
      setRegisteredData({
        userId: response.data.userId,
        password: response.data.password,
        name: response.data.name || cleanName,
      });

      setShowPopup(true);
      setShowConfetti(true);
      setShowPassword(true);
      setLoading(false);
    } catch (err) {
      setErrorMsg(
        err.response?.data?.message ||
          "Registration failed. Please check your details and try again."
      );
      setLoading(false);
    }
  };

  const handlePopupClose = () => {
    setShowPopup(false);
    setShowConfetti(false);
    navigate("/login");
  };

  // Copy credentials
  const copyToClipboard = async (text, label) => {
    try {
      await navigator.clipboard.writeText(String(text));
      setCopyMessage(`${label} copied successfully!`);

      setTimeout(() => {
        setCopyMessage("");
      }, 2200);
    } catch {
      setCopyMessage("Unable to copy. Please copy manually.");
      setTimeout(() => setCopyMessage(""), 2200);
    }
  };

  const selectStyles = {
    control: (base, state) => ({
      ...base,
      minHeight: "56px",
      borderRadius: "12px",
      border: state.isFocused
        ? "1px solid #1E5CB3"
        : "1px solid #C7D7EB",
      background: "#FFFFFF",
      boxShadow: state.isFocused
        ? "0 0 0 4px rgba(194,169,143,.10)"
        : "none",
      paddingLeft: "37px",
      cursor: "pointer",
      "&:hover": { borderColor: "#1E5CB3" },
    }),

    singleValue: (base) => ({
      ...base,
      color: "#102A56",
      fontWeight: 650,
      fontSize: "13px",
    }),

    placeholder: (base) => ({
      ...base,
      color: "#9B8C80",
      fontSize: "13px",
    }),

    menu: (base) => ({
      ...base,
      zIndex: 100,
      borderRadius: "12px",
      overflow: "hidden",
    }),

    option: (base, state) => ({
      ...base,
      background: state.isFocused ? "#3A2E25" : "#FFFFFF",
      color: "#102A56",
      padding: "12px 15px",
      fontSize: "13px",
      cursor: "pointer",
    }),
  };


  return (
    <div className="usdt-register-page">
      <style>{`
        .usdt-register-page{min-height:100vh;background:linear-gradient(135deg,#F8FBFF 0%,#EAF2FF 52%,#FFFDF7 100%);color:#102A56;font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
        .usdt-register-page *{box-sizing:border-box}
        .ur-nav{height:78px;position:relative;overflow:hidden;padding:0 clamp(20px,6vw,88px);display:flex;align-items:center;justify-content:space-between;background:linear-gradient(105deg,#082E70 0%,#124B9D 58%,#0B3478 100%);border-bottom:3px solid #D6A51D;box-shadow:0 8px 28px #0D3B8218}
        .ur-brand{display:flex;align-items:center;gap:12px;color:#FFFFFF;text-decoration:none;font-weight:850;letter-spacing:.4px;font-size:18px}
        .ur-brand-mark{width:42px;height:42px;border-radius:14px;background:linear-gradient(145deg,#FFE58A,#D6A51D);color:#082E70;box-shadow:0 5px 16px #00000025;display:grid;place-items:center}
        .ur-brand small{display:block;color:#DCE9FF;font-size:9px;letter-spacing:2px;font-weight:700;margin-top:2px}
        .ur-nav-right{display:flex;align-items:center;gap:16px;color:#E6EEFF;font-size:12px}
        .ur-nav-link{padding:11px 18px;border-radius:9px;border:1px solid #F1CC59;color:#FFFFFF;text-decoration:none;font-weight:750}
        .ur-nav-link:hover{background:#D6A51D;color:#082E70}
        .ur-shell{max-width:1240px;margin:0 auto;padding:48px 24px 72px;display:grid;grid-template-columns:minmax(270px,.78fr) minmax(0,1.22fr);gap:34px;align-items:start}
        .ur-intro{position:sticky;top:28px;padding:34px 30px 30px;border:1px solid #D6A51D;border-radius:24px;background:linear-gradient(145deg,#0A3479 0%,#1454A6 58%,#082B67 100%);overflow:hidden;min-height:580px}
        .ur-intro:before{content:"";position:absolute;width:310px;height:310px;border:1px solid #D6A51D22;border-radius:50%;right:-170px;top:90px;box-shadow:0 0 0 35px #D6A51D08,0 0 0 70px #D6A51D05}
        .ur-intro-content{position:relative;z-index:1}
        .ur-eyebrow{display:inline-flex;align-items:center;gap:8px;color:#F5D46A;font-size:10px;font-weight:850;letter-spacing:1.8px;text-transform:uppercase}
        .ur-intro h1{font-size:clamp(34px,4vw,49px);line-height:1.08;letter-spacing:-1.8px;margin:48px 0 17px;color:#FFFFFF}
        .ur-intro h1 span{color:#F5D46A}
        .ur-intro-copy{font-size:14px;line-height:1.85;color:#E2ECFF;max-width:360px;margin:0}
        .ur-steps{display:grid;gap:17px;margin-top:48px}
        .ur-step{display:flex;align-items:center;gap:13px;color:#F4F7FF;font-size:12px;font-weight:650}
        .ur-step-no{width:32px;height:32px;border-radius:10px;background:#F5D46A;color:#0A3479;display:grid;place-items:center;font-size:11px;font-weight:900}
        .ur-intro-foot{position:absolute;bottom:28px;left:30px;right:30px;display:flex;align-items:center;gap:9px;padding-top:18px;border-top:1px solid #FFFFFF55;color:#E2ECFF;font-size:10px}
        .ur-form-wrap{min-width:0}
        .ur-heading{margin:4px 0 23px}
        .ur-heading .ur-eyebrow{margin-bottom:12px}
        .ur-heading h2{font-size:30px;letter-spacing:-1px;margin:0 0 8px;color:#102A56}
        .ur-heading p{margin:0;color:#607493;font-size:13px;line-height:1.7}
        .ur-form-card{background:#FFFFFF;border:1px solid #D6A51D;border-radius:22px;overflow:visible;box-shadow:0 24px 70px #163B7020}
        .ur-card-top{padding:23px 27px;border-bottom:1px solid #DCE6F3;display:flex;align-items:center;justify-content:space-between;gap:12px}
        .ur-card-top strong{display:block;color:#102A56;font-size:14px}
        .ur-card-top span{display:block;color:#71839D;font-size:11px;margin-top:5px}
        .ur-card-icon{width:42px;height:42px;border-radius:13px;background:#E6EFFB;color:#D6A51D;display:grid;place-items:center}
        .ur-form-body{padding:26px 27px 28px}
        .ur-error{display:flex;align-items:flex-start;gap:9px;padding:13px 14px;margin-bottom:20px;border:1px solid #E7B7B2;background:#FFF0EE;border-radius:11px;color:#B5473D;font-size:12px;line-height:1.6}
        .ur-group{margin-bottom:24px}
        .ur-group-head{display:flex;align-items:center;gap:9px;margin-bottom:14px;color:#D6A51D;font-size:10px;font-weight:850;letter-spacing:1.5px;text-transform:uppercase}
        .ur-group-head:after{content:"";height:1px;background:#D6E2F3;flex:1}
        .ur-sponsor{padding:16px;background:#EEF4FC;border:1px solid #C7D7EB;border-radius:13px}
        .ur-sponsor-label{display:flex;justify-content:space-between;gap:10px;margin-bottom:9px;color:#334D73;font-size:11px;font-weight:750}
        .ur-sponsor-label em{font-style:normal;color:#71839D;font-size:9px;letter-spacing:1px}
        .ur-sponsor-input{position:relative}
        .ur-sponsor-input input,.ur-field input{width:100%;height:50px;border:1px solid #C7D7EB;border-radius:10px;background:#FFFFFF;color:#102A56;outline:none;font-family:inherit;font-size:13px;font-weight:600;transition:.2s}
        .ur-sponsor-input input{padding:0 44px 0 14px;font-family:ui-monospace,monospace}
        .ur-field input{padding:0 14px 0 43px}
        .ur-sponsor-input input:focus,.ur-field input:focus{border-color:#1E5CB3;box-shadow:0 0 0 3px #D6A51D18}
        .ur-sponsor-status{position:absolute;right:13px;top:14px}
        .ur-sponsor-result{min-height:12px;margin:8px 1px 0;font-size:10px;font-weight:750}
        .ur-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
        .ur-field{min-width:0}
        .ur-field.full{grid-column:1/-1}
        .ur-field label{display:block;margin:0 0 8px 2px;color:#334D73;font-size:10px;font-weight:800;letter-spacing:.7px;text-transform:uppercase}
        .ur-control{position:relative}
        .ur-field-icon{position:absolute;left:14px;top:16px;color:#71839D;z-index:2;pointer-events:none}
        .ur-select .css-1jqq78o-placeholder,.ur-select .css-1dimb5e-singleValue{color:#102A56}
        .ur-submit{width:100%;height:54px;margin-top:23px;border:1px solid #D6A51D;border-radius:11px;background:linear-gradient(110deg,#0D4A9B,#082E70);color:#FFFFFF;display:flex;align-items:center;justify-content:center;gap:10px;font-size:11px;font-weight:950;letter-spacing:1.1px;cursor:pointer;transition:.2s}
        .ur-submit:hover:not(:disabled){transform:translateY(-2px);filter:brightness(1.08)}
        .ur-submit:disabled{opacity:.65;cursor:wait}
        .ur-legal{display:flex;align-items:center;justify-content:center;gap:7px;margin-top:15px;color:#71839D;font-size:10px}
        .ur-login-note{text-align:center;color:#607493;font-size:12px;margin-top:19px}
        .ur-login-note a{color:#D6A51D;font-weight:850;text-decoration:none}
        .ur-footer{text-align:center;padding:20px;border-top:1px solid #DCE6F3;color:#81766d;font-size:10px}
        .ur-overlay{position:fixed;inset:0;z-index:2000;padding:18px;display:flex;align-items:center;justify-content:center;background:#102A56CC;backdrop-filter:blur(9px)}
        .ur-modal{width:min(100%,510px);max-height:92vh;overflow:auto;background:#FFFFFF;border:1px solid #D6A51D;border-radius:23px;box-shadow:0 35px 100px #102A5630;animation:urIn .32s ease}
        .ur-modal-head{padding:27px 28px 24px;background:linear-gradient(135deg,#0A3479,#1454A6 58%,#082B67);border-bottom:2px solid #D6A51D}
        .ur-modal-success{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:#D6A51D;color:#FFFFFF;margin-bottom:17px}
        .ur-modal-head h2{margin:0 0 8px;color:#FFFFFF;font-size:25px;letter-spacing:-.7px}
        .ur-modal-head p{margin:0;color:#E2ECFF;font-size:12px;line-height:1.7}
        .ur-modal-body{padding:24px 28px 27px}
        .ur-modal-kicker{color:#D6A51D;font-size:10px;font-weight:900;letter-spacing:1.5px;margin-bottom:13px}
        .ur-credential{display:flex;align-items:center;gap:12px;padding:14px;margin-bottom:10px;border:1px solid #C7D7EB;border-radius:12px;background:#EEF4FC}
        .ur-credential-info{flex:1;min-width:0}
        .ur-credential-label{color:#71839D;font-size:9px;font-weight:850;letter-spacing:1px;margin-bottom:6px}
        .ur-credential-value{color:#102A56;font:800 14px ui-monospace,monospace;overflow-wrap:anywhere}
        .ur-copy{width:38px;height:38px;flex-shrink:0;border:1px solid #D6A51D;border-radius:9px;background:#FFFFFF;color:#D6A51D;display:grid;place-items:center;cursor:pointer}
        .ur-copy:hover{background:#0D4A9B;color:#FFFFFF}
        .ur-reveal{margin-top:7px;border:0;background:none;padding:0;color:#D6A51D;font-size:10px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:5px}
        .ur-copy-message{padding:10px 12px;border-radius:9px;background:#FFF7E3;color:#8A6500;font-size:11px;margin:12px 0}
        .ur-warning{display:flex;gap:10px;padding:13px;margin:16px 0;border:1px solid #E5BE4A;border-radius:11px;background:#FFF7E3;color:#8A6500;font-size:10px;line-height:1.65}
        .ur-continue{width:100%;height:51px;border:1px solid #E5BE4A;border-radius:10px;background:linear-gradient(110deg,#0D4A9B,#082E70);color:#FFFFFF;font-size:11px;font-weight:950;letter-spacing:1px;display:flex;align-items:center;justify-content:center;gap:9px;cursor:pointer}
        .ur-modal-foot{text-align:center;color:#71839D;font-size:9px;margin-top:14px}
        @keyframes urIn{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}
        @keyframes urSpin{to{transform:rotate(360deg)}}
        @media(max-width:850px){.ur-shell{grid-template-columns:1fr;max-width:700px;padding-top:30px}.ur-intro{position:relative;top:auto;min-height:unset;padding:25px}.ur-intro h1{font-size:34px;margin:25px 0 12px}.ur-intro-copy{max-width:550px}.ur-steps{grid-template-columns:repeat(3,1fr);gap:8px;margin-top:25px}.ur-step{font-size:10px;align-items:flex-start}.ur-intro-foot{position:relative;left:auto;right:auto;bottom:auto;margin-top:24px}.ur-intro:before{top:-170px}.ur-form-wrap{width:100%}}
        @media(max-width:560px){.ur-nav{height:66px;padding:0 16px}.ur-brand{font-size:15px}.ur-brand-mark{width:35px;height:35px}.ur-nav-right{gap:8px;font-size:0}.ur-nav-link{font-size:10px;padding:9px 12px}.ur-shell{padding:20px 13px 42px;gap:20px}.ur-intro{padding:21px;border-radius:18px}.ur-intro h1{font-size:29px;margin:20px 0 10px}.ur-intro-copy{font-size:12px}.ur-steps{margin-top:20px;grid-template-columns:1fr;gap:9px}.ur-step-no{width:27px;height:27px}.ur-intro-foot{margin-top:18px}.ur-heading h2{font-size:25px}.ur-card-top{padding:18px}.ur-form-body{padding:20px 16px}.ur-grid{grid-template-columns:1fr;gap:14px}.ur-field.full{grid-column:auto}.ur-modal-head{padding:23px 20px}.ur-modal-body{padding:20px}.ur-modal-head h2{font-size:22px}}
        @media(prefers-reduced-motion:reduce){.ur-modal,.ur-submit{animation:none;transition:none}}

        /* ONPASSIVE GLOBAL — refreshed registration layout */
        .ur-shell{max-width:1320px;padding:42px 26px 76px;grid-template-columns:minmax(300px,.82fr) minmax(0,1.18fr);gap:30px;align-items:stretch}
        .ur-intro{position:relative;top:auto;min-height:100%;padding:38px 34px 34px;border-radius:28px;background:linear-gradient(150deg,#082E70 0%,#1454A6 55%,#082B67 100%);box-shadow:0 22px 55px #0D3B8225}
        .ur-intro:after{content:"";position:absolute;left:-100px;bottom:-180px;width:340px;height:340px;border:1px solid #F4D46A55;border-radius:50%;box-shadow:0 0 0 28px #F4D46A10,0 0 0 58px #F4D46A08;pointer-events:none}
        .ur-intro h1{margin-top:54px;font-size:clamp(38px,4.2vw,54px);line-height:1.05;letter-spacing:-2px}
        .ur-intro h1 span{display:inline-block;color:#F4D46A}
        .ur-intro-copy{color:#EAF1FF;font-size:14px;max-width:390px}
        .ur-steps{gap:13px;margin-top:42px}
        .ur-step{padding:13px 14px;border:1px solid #FFFFFF2A;border-radius:14px;background:#FFFFFF0D;color:#FFFFFF;font-size:12px}
        .ur-step-no{width:36px;height:36px;border-radius:11px;background:linear-gradient(145deg,#FFE58A,#D6A51D);color:#082E70;font-size:12px;flex-shrink:0}
        .ur-intro-foot{color:#EAF1FF;border-top-color:#FFFFFF35;line-height:1.6}
        .ur-form-wrap{padding:4px 0}
        .ur-heading{padding:4px 4px 0;margin-bottom:20px}
        .ur-heading h2{color:#102A56;font-size:clamp(26px,3vw,34px)}
        .ur-heading p{color:#526987}
        .ur-form-card{border:1px solid #D6A51D;border-radius:25px;box-shadow:0 20px 55px #0D3B8215}
        .ur-card-top{padding:22px 27px;background:linear-gradient(100deg,#F5F9FF,#FFFFFF);border-bottom:1px solid #D8E3F3}
        .ur-card-top strong{color:#0B3478;font-size:15px}
        .ur-card-top span{color:#607493}
        .ur-card-icon{background:#EAF2FF;color:#0D4A9B;border:1px solid #D6A51D}
        .ur-form-body{padding:27px}
        .ur-group-head{color:#0D4A9B}
        .ur-group-head:after{background:#D8E3F3}
        .ur-sponsor{background:linear-gradient(135deg,#F3F7FF,#FFFFFF);border-color:#C7D7EB}
        .ur-sponsor-label{color:#173D78}
        .ur-field label{color:#334D73}
        .ur-field input,.ur-sponsor-input input{border-color:#C7D7EB;background:#FBFDFF;color:#102A56}
        .ur-field input::placeholder,.ur-sponsor-input input::placeholder{color:#8798B0}
        .ur-field input:focus,.ur-sponsor-input input:focus{border-color:#0D4A9B;box-shadow:0 0 0 4px #0D4A9B16}
        .ur-submit{height:56px;border-radius:13px;background:linear-gradient(105deg,#0D4A9B,#082E70);box-shadow:0 10px 22px #0D3B8225}
        .ur-submit:hover:not(:disabled){box-shadow:0 14px 26px #0D3B8235}
        .ur-legal{color:#607493}
        .ur-login-note{color:#526987}
        .ur-login-note a{color:#0D4A9B}
        .ur-footer{color:#607493;background:#F7FAFF;border-top-color:#D8E3F3}
        .ur-modal{border-radius:25px}
        .ur-modal-head{background:linear-gradient(135deg,#082E70,#1454A6 58%,#082B67);border-bottom:2px solid #D6A51D}
        .ur-modal-head h2{color:#FFFFFF}
        .ur-modal-head p{color:#EAF1FF}
        .ur-modal-success{background:linear-gradient(145deg,#FFE58A,#D6A51D);color:#082E70}
        .ur-credential{background:#F4F8FF;border-color:#D8E3F3}
        .ur-credential-label{color:#607493}
        .ur-credential-value{color:#102A56}
        .ur-copy{color:#0D4A9B;border-color:#D6A51D}
        .ur-reveal{color:#0D4A9B}
        .ur-warning{background:#FFF9E8;color:#765600;border-color:#E5BE4A}
        .ur-continue{background:linear-gradient(105deg,#0D4A9B,#082E70);box-shadow:0 8px 18px #0D3B8220}
        .ur-modal-foot{color:#607493}
        @media(max-width:850px){
          .ur-shell{grid-template-columns:1fr;max-width:760px;padding-top:28px;gap:22px}
          .ur-intro{min-height:auto;padding:28px}
          .ur-intro h1{margin:27px 0 14px;font-size:38px}
          .ur-steps{grid-template-columns:repeat(3,minmax(0,1fr));margin-top:25px}
          .ur-step{align-items:center;padding:11px;min-width:0}
          .ur-intro-foot{position:relative;left:auto;right:auto;bottom:auto;margin-top:23px}
        }
        @media(max-width:560px){
          .ur-nav{height:68px;padding:0 15px}
          .ur-brand{font-size:13px;gap:9px}
          .ur-brand-mark{width:36px;height:36px}
          .ur-nav-right{font-size:0;gap:7px}
          .ur-nav-link{font-size:10px;padding:9px 11px}
          .ur-shell{padding:17px 12px 40px;gap:18px}
          .ur-intro{padding:22px 19px;border-radius:20px}
          .ur-intro h1{font-size:32px;margin:23px 0 12px}
          .ur-intro-copy{font-size:12px;line-height:1.7}
          .ur-steps{grid-template-columns:1fr;gap:8px;margin-top:20px}
          .ur-step{font-size:11px;padding:10px 12px}
          .ur-step-no{width:31px;height:31px}
          .ur-form-body{padding:19px 15px 21px}
          .ur-card-top{padding:17px}
          .ur-heading h2{font-size:25px}
        }

      `}</style>

      <header className="ur-nav">
        <Link to="/" className="ur-brand">
          <span className="ur-brand-mark"><Globe size={21}/></span>
          <span>ONPASSIVE GLOBAL<small>MEMBER REGISTRATION</small></span>
        </Link>
        <div className="ur-nav-right">Already have access? <Link className="ur-nav-link" to="/login">SIGN IN <ChevronRight size={13} style={{display:"inline",verticalAlign:"middle"}}/></Link></div>
      </header>

      <main className="ur-shell">
        <aside className="ur-intro">
          <div className="ur-intro-content">
            <div className="ur-eyebrow"><Sparkles size={14}/> GET STARTED</div>
            <h1>Join the<br/><span>ONPASSIVE GLOBAL.</span></h1>
            <p className="ur-intro-copy">Complete your member details to register with ONPASSIVE GLOBAL. Please review your information before submitting.</p>
            <div className="ur-steps">
              <div className="ur-step"><span className="ur-step-no">01</span><span>Referral details</span></div>
              <div className="ur-step"><span className="ur-step-no">02</span><span>Personal information</span></div>
              <div className="ur-step"><span className="ur-step-no">03</span><span>Wallet & account setup</span></div>
            </div>
          </div>
          <div className="ur-intro-foot"><ShieldCheck size={16}/> Enter accurate details and keep your login credentials private.</div>
        </aside>

        <section className="ur-form-wrap">
          <div className="ur-heading">
            <div className="ur-eyebrow"><BadgeCheck size={14}/> NEW ACCOUNT</div>
            <h2>Create your membership</h2>
            <p>Enter the details below to complete your ONPASSIVE GLOBAL registration.</p>
          </div>

          <section className="ur-form-card">
            <div className="ur-card-top">
              <div><strong>Account information</strong><span>All required fields must be completed.</span></div>
              <div className="ur-card-icon"><LockKeyhole size={21}/></div>
            </div>
            <div className="ur-form-body">
              {errorMsg && <div className="ur-error"><XCircle size={17}/><span>{errorMsg}</span></div>}

              <div className="ur-group">
                <div className="ur-group-head"><Users size={15}/> Referral details</div>
                <div className="ur-sponsor">
                  <div className="ur-sponsor-label"><label htmlFor="ur-sponsor">Sponsor ID</label><em>OPTIONAL REFERRAL</em></div>
                  <div className="ur-sponsor-input">
                    <input id="ur-sponsor" type="text" value={sponsorId} placeholder="Enter sponsor ID" onChange={(e)=>{const value=e.target.value.replace(/\D/g,"");setSponsorId(value);fetchSponsorName(value);}}/>
                    <div className="ur-sponsor-status">
                      {sponsorName === "Invalid Sponsor" && <XCircle size={18} color="#C44E45"/>}
                      {sponsorName && sponsorName !== "Invalid Sponsor" && <CheckCircle2 size={18} color="#1D8B63"/>}
                    </div>
                  </div>
                  <p className="ur-sponsor-result" style={{color:sponsorName==="Invalid Sponsor"?"#C44E45":"#1D8B63"}}>
                    {sponsorName ? sponsorName==="Invalid Sponsor" ? "This sponsor ID could not be verified." : `Sponsor verified: ${sponsorName}` : "If you have a sponsor ID, enter it here."}
                  </p>
                </div>
              </div>

              <form onSubmit={handleRegister}>
                <div className="ur-group">
                  <div className="ur-group-head"><User size={15}/> Personal details</div>
                  <div className="ur-grid">
                    <div className="ur-field">
                      <label htmlFor="ur-name">Full name</label>
                      <div className="ur-control"><User className="ur-field-icon" size={17}/><input id="ur-name" type="text" placeholder="Your full name" value={name} onChange={(e)=>setName(e.target.value.replace(/[^A-Za-z\s]/g,""))} autoComplete="name"/></div>
                    </div>
                    <div className="ur-field">
                      <label htmlFor="ur-email">Email address</label>
                      <div className="ur-control"><Mail className="ur-field-icon" size={17}/><input id="ur-email" type="email" placeholder="Your Gmail address" value={email} onChange={(e)=>setEmail(e.target.value)} autoComplete="email"/></div>
                    </div>
                    <div className="ur-field">
                      <label>Country</label>
                      <div className="ur-control"><Globe className="ur-field-icon" size={17} style={{zIndex:3}}/><Select className="ur-select" options={countryOptions} value={countryOptions.find(item=>item.value===country)||null} onChange={selected=>setCountry(selected?selected.value:"")} styles={selectStyles} placeholder="Select country" isSearchable={false}/></div>
                    </div>
                    <div className="ur-field">
                      <label htmlFor="ur-mobile">Mobile number</label>
                      <div className="ur-control"><Phone className="ur-field-icon" size={17}/><input id="ur-mobile" type="tel" placeholder="Mobile number" value={mobile} onChange={handleMobileChange} inputMode="numeric" autoComplete="tel"/></div>
                    </div>
                  </div>
                </div>

                <div className="ur-group">
                  <div className="ur-group-head"><Wallet size={15}/> Wallet details</div>
                  <div className="ur-field full">
                    <label htmlFor="ur-wallet">USDT BEP20 wallet address</label>
                    <div className="ur-control"><Wallet className="ur-field-icon" size={17}/><input id="ur-wallet" type="text" placeholder="Paste your BEP20 address (0x...)" value={walletAddress} onChange={e=>setWalletAddress(e.target.value)} autoComplete="off" spellCheck="false"/></div>
                  </div>
                </div>

                <button type="submit" className="ur-submit" disabled={loading}>
                  {loading ? <><RefreshCw size={17} style={{animation:"urSpin 1s linear infinite"}}/> SUBMITTING DETAILS...</> : <>CREATE ACCOUNT <ArrowRight size={18}/></>}
                </button>
              </form>

              <div className="ur-legal"><LockKeyhole size={13}/> Your information is submitted through the account registration service.</div>
              <div className="ur-login-note">Already registered? <Link to="/login">Go to sign in</Link></div>
            </div>
          </section>
        </section>
      </main>

      <footer className="ur-footer">© {new Date().getFullYear()} ONPASSIVE GLOBAL. All rights reserved.</footer>

      {showPopup && registeredData && (
        <div className="ur-overlay">
          {showConfetti && <Confetti width={window.innerWidth} height={window.innerHeight} recycle={false} numberOfPieces={180}/>}
          <section className="ur-modal" role="dialog" aria-modal="true" aria-labelledby="ur-success-title">
            <div className="ur-modal-head">
              <div className="ur-modal-success"><CheckCircle2 size={29}/></div>
              <h2 id="ur-success-title">Registration complete</h2>
              <p>Your ONPASSIVE GLOBAL account has been created, {registeredData.name}. Save your sign-in details before continuing.</p>
            </div>
            <div className="ur-modal-body">
              <div className="ur-modal-kicker">YOUR SIGN-IN DETAILS</div>
              <div className="ur-credential">
                <div className="ur-credential-info"><div className="ur-credential-label">USER ID</div><div className="ur-credential-value">{registeredData.userId}</div></div>
                <button type="button" className="ur-copy" onClick={()=>copyToClipboard(registeredData.userId,"User ID")} aria-label="Copy user ID" title="Copy user ID"><Copy size={16}/></button>
              </div>
              <div className="ur-credential">
                <div className="ur-credential-info">
                  <div className="ur-credential-label">PASSWORD</div>
                  <div className="ur-credential-value">{showPassword?registeredData.password:"••••••••••••"}</div>
                  <button type="button" className="ur-reveal" onClick={()=>setShowPassword(!showPassword)}>{showPassword?<><EyeOff size={13}/> HIDE PASSWORD</>:<><Eye size={13}/> SHOW PASSWORD</>}</button>
                </div>
                <button type="button" className="ur-copy" onClick={()=>copyToClipboard(registeredData.password,"Password")} aria-label="Copy password" title="Copy password"><Copy size={16}/></button>
              </div>
              {copyMessage && <div className="ur-copy-message">{copyMessage}</div>}
              <div className="ur-warning"><span>!</span><span>Keep these credentials in a safe place. Do not share your password with anyone. You will need them to sign in.</span></div>
              <button type="button" className="ur-continue" onClick={handlePopupClose}>CONTINUE TO SIGN IN <ArrowRight size={17}/></button>
              <div className="ur-modal-foot"><ShieldCheck size={12} style={{display:"inline",verticalAlign:"middle",marginRight:5}}/> Keep your account credentials private.</div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default Register;
