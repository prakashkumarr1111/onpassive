 


import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { QRCodeCanvas } from "qrcode.react";
import {
  Copy,
  CheckCircle2,
  AlertTriangle,
  X,
  Wallet,
  QrCode,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Clock3,
  ArrowRight,
  CircleCheck,
  Info,
} from "lucide-react";

export default function DepositModal({ onClose, user, userId }) {
  const [address, setAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [step, setStep] = useState("amount");
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [popup, setPopup] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (userId) fetchDepositAddress();
  }, [userId]);

  const fetchDepositAddress = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const res = await api.get("/deposit/get-address", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setAddress(res.data.address || "");
    } catch (err) {
      console.error("Failed to fetch deposit address:", err);
      setPopup({
        type: "error",
        title: "Address unavailable",
        message:
          "We couldn't load your deposit address. Please close this window and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const copyText = async () => {
    if (!address) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(address);
      } else {
        const ta = document.createElement("textarea");
        ta.value = address;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }

      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setPopup({
        type: "error",
        title: "Copy unsuccessful",
        message: "Please select and copy your wallet address manually.",
      });
    }
  };

  const handleContinueToPayment = () => {
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount < 5) {
      setPopup({
        type: "error",
        title: "Minimum deposit is $5",
        message: "Please enter a valid deposit amount of at least $5 to continue."
      });
      return;
    }
    if (!address) {
      setPopup({ type: "error", title: "Address unavailable", message: "Please try again in a moment." });
      return;
    }
    setStep("payment");
  };

//   const handleVerifyDeposit = async () => {
//     if (verifying || !address || Number(amount) < 5) return;

//     try {
//       setVerifying(true);
//       const token = localStorage.getItem("token");

//       const response = await api.post(
//         "/deposit/verify-deposit",
//         { amount: Number(amount) },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       if (response.data?.success) {
//      setSuccessMessage(
//   response.data.message ||
//   `Success! ${Number(amount).toFixed(2)} USDT has been credited to your wallet.`
// );


// setPopup({ type: "success" });
//       } else {
//         setPopup({
//           type: "pending",
//           title: "Deposit not detected yet",
//           message:
//             response.data?.message ||
//             "No payment has been detected yet. Please send the USDT first. Your wallet will be credited only after the payment is detected and confirmed on the blockchain.",
//         });
//       }
//     } catch (error) {
//       const serverMessage = error.response?.data?.message;

//       setPopup({
//         type: "pending",
//         title: "Deposit is still pending",
//         message:
//           serverMessage ||
//           "No confirmed payment was detected. If you have already sent USDT, wait for blockchain confirmation and submit again. Funds will reach your wallet only after successful verification.",
//       });
//     } finally {
//       setVerifying(false);
//     }
//   };



const handleVerifyDeposit = async () => {
  if (verifying || !address || Number(amount) < 5) return;

  try {
    setVerifying(true);
    const token = localStorage.getItem("token");

    const response = await api.post(
      "/deposit/verify-deposit",
      { amount: Number(amount) },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    if (response.data?.success) {
      // Backend response se actual USDT amount nikalo
      const backendMessage = response.data.message || "";
      const amountMatch = backendMessage.match(/[\d.]+\s*USDT/i);
      const backendAmount = amountMatch
        ? amountMatch[0].replace(/USDT/i, "").trim()
        : "";

      setSuccessMessage(
        backendAmount
          ? `Success! ${backendAmount} USDT has been credited to your wallet.`
          : backendMessage
      );

      setPopup({
        type: "success",
        amount: backendAmount,
      });
    } else {
      setPopup({
        type: "pending",
        title: "Deposit not detected yet",
        message:
          response.data?.message ||
          "No payment has been detected yet. Please send the USDT first. Your wallet will be credited only after the payment is detected and confirmed on the blockchain.",
      });
    }
  } catch (error) {
    const serverMessage = error.response?.data?.message;

    setPopup({
      type: "pending",
      title: "Deposit is still pending",
      message:
        serverMessage ||
        "No confirmed payment was detected. If you have already sent USDT, wait for blockchain confirmation and submit again. Funds will reach your wallet only after successful verification.",
    });
  } finally {
    setVerifying(false);
  }
};

  const closeSuccess = () => {
    onClose();
    window.location.reload();
  };

  return (
    <>
      <style>{`
        .dp-overlay{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(5,12,14,.88);backdrop-filter:blur(12px);font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#f2e9df}
        .dp-overlay *{box-sizing:border-box}
        .dp-modal{width:min(100%,900px);max-height:95vh;overflow:auto;border:1px solid #426b70;border-radius:22px;background:#102a34;box-shadow:0 28px 90px #0009}
        .dp-head{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 25px;border-bottom:1px solid #24505a;background:linear-gradient(110deg,#153b49,#102b37)}
        .dp-head-main{min-width:0}
        .dp-kicker{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border:1px solid #167b7a;border-radius:30px;background:#0c4148;color:#3ac9b4;font-size:8px;font-weight:950;letter-spacing:1.2px;text-transform:uppercase}
        .dp-title{margin:10px 0 5px;color:#f4f7f5;font-size:24px;font-weight:950;letter-spacing:-.8px}
        .dp-title span{color:#22c9c5}
        .dp-subtitle{margin:0;color:#9cb4bc;font-size:11px;line-height:1.6}
        .dp-close{width:36px;height:36px;display:grid;place-items:center;flex-shrink:0;border:1px solid #315d65;border-radius:10px;background:#12323c;color:#d8e5e7;cursor:pointer}
        .dp-content{padding:22px 25px}
        .dp-step-card{width:min(100%,590px);margin:0 auto;padding:22px;border:1px solid #286170;border-top:2px solid #21c6c0;border-radius:20px;background:linear-gradient(145deg,#153b4b,#102d3a);box-shadow:0 14px 35px #0002}
        .dp-step-heading{display:flex;align-items:center;gap:12px;padding-bottom:15px;border-bottom:1px solid #28515d}
        .dp-step-icon{width:40px;height:40px;display:grid;place-items:center;flex-shrink:0;border-radius:13px;background:linear-gradient(145deg,#18c9bb,#25c5e8);color:#09252c;box-shadow:0 5px 15px #0bc4bf33}
        .dp-step-title{margin:0;color:#f2f7f7;font-size:15px;font-weight:950;text-transform:uppercase}
        .dp-step-caption{margin-top:4px;color:#25c7c0;font-size:9px;font-weight:850;letter-spacing:.7px;text-transform:uppercase}
        .dp-step-count{margin-left:auto;padding:6px 9px;border:1px solid #167d79;border-radius:30px;background:#0d4149;color:#3bcab9;font-size:8px;font-weight:950;white-space:nowrap}
        .dp-label{display:block;margin:17px 0 8px;color:#a9c0c7;font-size:9px;font-weight:950;letter-spacing:.8px;text-transform:uppercase}
        .dp-amount-wrap{position:relative}
        .dp-currency{position:absolute;top:50%;left:15px;color:#23cbd0;font-size:22px;font-weight:950;transform:translateY(-50%);pointer-events:none}
        .dp-amount{width:100%;height:58px;padding:0 75px 0 38px;border:1px solid #238b9b;border-radius:12px;outline:none;background:#0b2632;color:#f4f8f7;font:900 23px ui-monospace,monospace;box-shadow:inset 0 1px 7px #0003}
        .dp-amount:focus{border-color:#20d1d0;box-shadow:0 0 0 3px #1ac6c522}
        .dp-amount::placeholder{color:#7f9aa4}
        .dp-unit{position:absolute;top:50%;right:12px;padding:6px 10px;border:1px solid #315e69;border-radius:8px;background:#163642;color:#8eddd6;font-size:9px;font-weight:950;transform:translateY(-50%)}
        .dp-hint{margin-top:8px;color:#91aab2;font-size:9px;line-height:1.5}
        .dp-presets{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;margin-top:15px}
        .dp-preset{min-height:36px;border:1px solid #234f5d;border-radius:9px;background:#0b2632;color:#d6e3e5;font-size:10px;font-weight:950;cursor:pointer;transition:.15s}
        .dp-preset:hover,.dp-preset.active{border-color:#23c9c8;background:#124754;color:#5be3dd;box-shadow:0 0 0 2px #1bc5c31a}
        .dp-primary{width:100%;min-height:48px;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:17px;padding:12px 16px;border:1px solid #1ac9ca;border-radius:11px;background:linear-gradient(100deg,#0bc5a9,#13c8e7);color:#062a32;font-size:11px;font-weight:950;letter-spacing:.6px;text-transform:uppercase;cursor:pointer;box-shadow:0 6px 18px #09c9c02b;transition:.2s}
        .dp-primary:hover:not(:disabled){transform:translateY(-1px);filter:brightness(1.05)}
        .dp-primary:disabled{opacity:.5;cursor:not-allowed}
        .dp-secondary{width:100%;min-height:42px;margin-top:9px;border:1px solid #315a64;border-radius:10px;background:#102d38;color:#a9c0c7;font-size:10px;font-weight:850;cursor:pointer}
        .dp-pay-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:17px}
        .dp-panel{padding:17px;border:1px solid #286170;border-radius:16px;background:#123441}
        .dp-amount-line{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px;border:1px solid #27616d;border-radius:11px;background:#0b2632}
        .dp-amount-line strong{color:#f0f7f5;font:950 20px ui-monospace,monospace}
        .dp-amount-line small{color:#2bd0c3;font-size:10px;font-weight:900}
        .dp-qr-wrap{display:flex;justify-content:center;margin:15px 0}
        .dp-qr{display:flex;align-items:center;flex-direction:column;padding:12px;border:1px solid #47727a;border-radius:14px;background:#f8fbf8}
        .dp-qr canvas{display:block;width:190px!important;height:190px!important;max-width:100%}
        .dp-qr-label{display:flex;align-items:center;gap:5px;margin-top:8px;color:#24434b;font-size:8px;font-weight:950;letter-spacing:1px;text-transform:uppercase}
        .dp-address-label{display:flex;justify-content:space-between;gap:10px;margin:12px 0 7px;color:#91aab2;font-size:8px;font-weight:950;letter-spacing:.8px;text-transform:uppercase}
        .dp-address-row{display:flex;gap:7px}
        .dp-address{width:100%;min-width:0;height:42px;padding:0 10px;border:1px solid #285563;border-radius:9px;outline:none;background:#0b2632;color:#e3eff0;font:10px ui-monospace,monospace}
        .dp-copy{display:flex;align-items:center;justify-content:center;gap:5px;min-width:75px;padding:0 10px;border:1px solid #188d83;border-radius:9px;background:#0b5b5b;color:#8af0dd;font-size:9px;font-weight:950;cursor:pointer}
        .dp-copy.copied{background:#164b43;color:#7ee0bb}
        .dp-live{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;color:#eaf4f4;font-size:12px;font-weight:950}
        .dp-live-dot{width:8px;height:8px;display:inline-block;margin-right:7px;border-radius:50%;background:#20c9b8;box-shadow:0 0 10px #20c9b8}
        .dp-listening{padding:5px 8px;border:1px solid #167d79;border-radius:30px;background:#0d4149;color:#35cdbb;font-size:8px;font-weight:950}
        .dp-scan-status{padding:13px;border:1px solid #244f5c;border-radius:11px;background:#0b2632;color:#9eb6bd;font:10px ui-monospace,monospace;line-height:1.6}
        .dp-instructions{display:grid;gap:10px;margin-top:12px;padding:13px;border:1px solid #285664;border-radius:12px;background:#102c38}
        .dp-instruction{display:flex;align-items:flex-start;gap:9px;color:#afc3c8;font-size:10px;line-height:1.55}
        .dp-instruction-num{width:19px;height:19px;display:grid;place-items:center;flex-shrink:0;border-radius:6px;background:#124b59;color:#2ed4d1;font:900 9px ui-monospace,monospace}
        .dp-note{display:flex;align-items:flex-start;gap:8px;margin-top:12px;padding:11px;border:1px solid #765e3d;border-radius:10px;background:#30291f;color:#d8c39f;font-size:9px;line-height:1.6}
        .dp-note svg{flex-shrink:0;margin-top:1px}
        .dp-loading{display:flex;min-height:240px;align-items:center;justify-content:center;flex-direction:column;gap:12px;color:#29c9c4}
        .dp-loading p{margin:0;color:#a7bdc2;font-size:9px;font-weight:900;letter-spacing:1px}
        .dp-result-overlay{position:fixed;inset:0;z-index:2100;display:flex;align-items:center;justify-content:center;padding:16px;background:#020b10b8;backdrop-filter:blur(8px)}
        .dp-result-card{width:min(100%,420px);padding:27px 23px;border:1px solid #38636b;border-radius:20px;background:#12313e;text-align:center;box-shadow:0 25px 80px #0009}
        .dp-result-icon{width:70px;height:70px;display:grid;place-items:center;margin:0 auto 15px;border:1px solid #47737a;border-radius:50%;background:#0b2632;color:#23c9bf}
        .dp-result-icon.pending{color:#d9b16f}.dp-result-icon.error{color:#e38b7e}
        .dp-result-eyebrow{color:#80a5ad;font-size:8px;font-weight:950;letter-spacing:1.7px}
        .dp-result-title{margin:8px 0 0;color:#f3f8f7;font-size:22px;font-weight:950}
        .dp-result-description{margin:10px 0 0;color:#a9c0c7;font-size:11px;line-height:1.7}
        .dp-result-note{display:flex;align-items:flex-start;gap:8px;margin-top:16px;padding:11px;border:1px solid #365d65;border-radius:10px;background:#0d2934;color:#c2d2d4;text-align:left;font-size:9px;line-height:1.6}
        .dp-result-note svg{flex-shrink:0}
        .dp-result-button{width:100%;min-height:44px;margin-top:17px;border:1px solid #1ac9ca;border-radius:10px;background:linear-gradient(100deg,#0bc5a9,#13c8e7);color:#062a32;font-size:10px;font-weight:950;cursor:pointer}
        @media(max-width:700px){.dp-overlay{align-items:flex-end;padding:0}.dp-modal{width:100%;max-height:97dvh;border-radius:20px 20px 0 0}.dp-head{padding:17px}.dp-content{padding:14px}.dp-step-card{padding:17px}.dp-pay-grid{grid-template-columns:1fr}.dp-qr canvas{width:165px!important;height:165px!important}.dp-presets{grid-template-columns:repeat(3,minmax(0,1fr))}}
        @media(max-width:380px){.dp-title{font-size:20px}.dp-step-card{padding:13px}.dp-amount{font-size:20px}}

        /* ONPASSIVE GLOBAL: royal blue, white and gold */
        .dp-overlay{background:rgba(8,46,112,.60)!important;color:#102A56!important}
        .dp-modal{background:#FFFFFF!important;border:1px solid #D6A51D!important;color:#102A56!important}
        .dp-head{background:linear-gradient(110deg,#082E70,#1454A6)!important;border-bottom:2px solid #D6A51D!important}
        .dp-kicker{background:rgba(255,255,255,.10)!important;border-color:#F4D46A!important;color:#FFE58A!important}
        .dp-title{color:#FFFFFF!important}
        .dp-title span{color:#F4D46A!important}
        .dp-subtitle{color:#EAF1FF!important}
        .dp-close{background:rgba(255,255,255,.12)!important;border-color:rgba(255,255,255,.55)!important;color:#FFFFFF!important}
        .dp-content{background:#FFFFFF!important}
        .dp-step-card{background:linear-gradient(145deg,#FFFFFF,#F1F6FF)!important;border:1px solid #C7D7EB!important;border-top:3px solid #D6A51D!important;box-shadow:0 12px 30px rgba(8,46,112,.08)!important}
        .dp-step-heading{border-bottom-color:#D8E3F3!important}
        .dp-step-icon{background:linear-gradient(145deg,#F4D46A,#D6A51D)!important;color:#082E70!important;box-shadow:0 5px 15px rgba(214,165,29,.20)!important}
        .dp-step-title{color:#082E70!important}
        .dp-step-caption{color:#0D4A9B!important}
        .dp-step-count{background:#EAF1FC!important;border-color:#D6A51D!important;color:#082E70!important}
        .dp-label{color:#526987!important}
        .dp-currency{color:#0D4A9B!important}
        .dp-amount{background:#FFFFFF!important;border-color:#B9CBE3!important;color:#102A56!important;box-shadow:inset 0 1px 5px rgba(8,46,112,.04)!important}
        .dp-amount:focus{border-color:#0D4A9B!important;box-shadow:0 0 0 3px rgba(13,74,155,.12)!important}
        .dp-amount::placeholder{color:#8292A8!important}
        .dp-unit{background:#EAF1FC!important;border-color:#C7D7EB!important;color:#0D4A9B!important}
        .dp-hint{color:#607493!important}
        .dp-presets{gap:8px}
        .dp-preset{background:#FFFFFF!important;border-color:#C7D7EB!important;color:#0D3B82!important}
        .dp-preset:hover,.dp-preset.active{background:#EAF2FF!important;border-color:#D6A51D!important;color:#082E70!important;box-shadow:0 0 0 2px rgba(214,165,29,.12)!important}
        .dp-primary{background:linear-gradient(110deg,#F4D46A,#D6A51D)!important;border:1px solid #B18412!important;color:#082E70!important;box-shadow:0 6px 18px rgba(214,165,29,.20)!important}
        .dp-secondary{background:#FFFFFF!important;border-color:#B9CBE3!important;color:#082E70!important}
        .dp-pay-grid .dp-panel{background:#F5F8FE!important;border-color:#C7D7EB!important}
        .dp-amount-line{background:#FFFFFF!important;border-color:#D6A51D!important}
        .dp-amount-line strong{color:#082E70!important}
        .dp-amount-line small{color:#9A720A!important}
        .dp-qr{background:#FFFFFF!important;border-color:#D6A51D!important}
        .dp-qr-label{color:#082E70!important}
        .dp-address-label{color:#526987!important}
        .dp-address-row .dp-address{background:#FFFFFF!important;border-color:#B9CBE3!important;color:#102A56!important}
        .dp-copy{background:#EAF1FC!important;border-color:#D6A51D!important;color:#082E70!important}
        .dp-copy.copied{background:#EAF7EF!important;border-color:#86C69A!important;color:#176B3A!important}
        .dp-live{color:#082E70!important}
        .dp-live-dot{background:#D6A51D!important;box-shadow:0 0 9px rgba(214,165,29,.5)!important}
        .dp-listening{background:#EAF1FC!important;border-color:#D6A51D!important;color:#0D4A9B!important}
        .dp-scan-status{background:#FFFFFF!important;border-color:#C7D7EB!important;color:#526987!important}
        .dp-instructions{background:#FFFFFF!important;border-color:#C7D7EB!important}
        .dp-instruction{color:#526987!important}
        .dp-instruction-num{background:#EAF1FC!important;color:#0D4A9B!important}
        .dp-note{background:#FFF8E8!important;border-color:#E7C66C!important;color:#795B0B!important}
        .dp-loading{color:#0D4A9B!important}
        .dp-loading p{color:#526987!important}
        .dp-result-overlay{background:rgba(8,46,112,.66)!important}
        .dp-result-card{background:#FFFFFF!important;border:1px solid #D6A51D!important;box-shadow:0 25px 80px rgba(8,46,112,.25)!important}
        .dp-result-icon{background:#EAF1FC!important;border-color:#C7D7EB!important;color:#0D4A9B!important}
        .dp-result-icon.pending{color:#9A720A!important}
        .dp-result-icon.error{color:#B42318!important}
        .dp-result-eyebrow{color:#9A720A!important}
        .dp-result-title{color:#082E70!important}
        .dp-result-description{color:#526987!important}
        .dp-result-note{background:#F5F8FE!important;border-color:#C7D7EB!important;color:#526987!important}
        .dp-result-button{background:linear-gradient(110deg,#F4D46A,#D6A51D)!important;border:1px solid #B18412!important;color:#082E70!important}
        @media(max-width:700px){.dp-overlay{background:rgba(8,46,112,.60)!important}}

      `}</style>

      <div className="dp-overlay">
        <section className="dp-modal" role="dialog" aria-modal="true" aria-label="Deposit USDT BEP-20">
          <header className="dp-head">
            <div className="dp-head-main">
              <div className="dp-kicker"><Wallet size={11}/> Deposit gateway <span style={{opacity:.65}}>●</span> BNB Smart Chain (BEP-20) only</div>
              <h2 className="dp-title">Deposit <span>USDT</span> (BEP-20)</h2>
              <p className="dp-subtitle">{step === "amount" ? "Specify the amount of USDT to deposit and generate your personal BEP-20 deposit QR code." : `Send exactly $${Number(amount).toFixed(2)} USDT to your personal dedicated BEP-20 address below.`}</p>
            </div>
            <button type="button" onClick={onClose} className="dp-close" aria-label="Close deposit modal"><X size={17}/></button>
          </header>

          <div className="dp-content">
            {loading ? (
              <div className="dp-loading"><RefreshCcw size={28} className="animate-spin"/><p>GENERATING YOUR DEPOSIT ADDRESS...</p></div>
            ) : step === "amount" ? (
              <div className="dp-step-card">
                <div className="dp-step-heading">
                  <div className="dp-step-icon"><Wallet size={21}/></div>
                  <div><h3 className="dp-step-title">Enter Deposit Amount</h3><div className="dp-step-caption">BNB Smart Chain (BEP-20) only · Fund wallet</div></div>
                  <span className="dp-step-count">STEP 1/2</span>
                </div>
                <label className="dp-label" htmlFor="dp-amount">Deposit amount</label>
                <div className="dp-amount-wrap">
                  <span className="dp-currency">$</span>
                  <input id="dp-amount" className="dp-amount" type="number" min="5" step="0.01" inputMode="decimal" placeholder="0.00" value={amount} onChange={(e)=>setAmount(e.target.value)}/>
                  <span className="dp-unit">● USDT</span>
                </div>
                <div className="dp-hint">Minimum: <strong style={{color:"#082E70"}}>$5.00 USDT</strong> · Auto-settlement after blockchain confirmation</div>
                <div className="dp-presets">
                  {[15,35,75,100,200,500].map((v)=><button key={v} type="button" className={`dp-preset ${Number(amount)===v?"active":""}`} onClick={()=>setAmount(String(v))}>${v}</button>)}
                </div>
                <button type="button" className="dp-primary" onClick={handleContinueToPayment} disabled={!address}><Sparkles size={15}/> View Deposit QR <ArrowRight size={15}/></button>
                <div className="dp-note"><ShieldCheck size={15}/><span>Use only the BNB Smart Chain (BEP-20) network. Your deposit is credited only after the blockchain payment is detected and confirmed.</span></div>
              </div>
            ) : (
              <div className="dp-pay-grid">
                <section className="dp-panel">
                  <div className="dp-step-heading" style={{paddingBottom:12}}>
                    <div className="dp-step-icon"><QrCode size={20}/></div>
                    <div><h3 className="dp-step-title">Deposit USDT</h3><div className="dp-step-caption">Send exactly · BEP-20 network</div></div>
                    <span className="dp-step-count">STEP 2/2</span>
                  </div>
                  <div className="dp-amount-line"><strong>${Number(amount).toFixed(2)}</strong><small>USDT</small></div>
                  <div className="dp-qr-wrap">
                    <div className="dp-qr">
                      {address ? <QRCodeCanvas value={address} size={190} level="H" includeMargin={true}/> : <div style={{width:190,height:190,display:"grid",placeItems:"center",color:"#607493",fontSize:11}}>Address unavailable</div>}
                      <div className="dp-qr-label"><QrCode size={11}/> Scan to pay · BEP-20</div>
                    </div>
                  </div>
                  <div className="dp-address-label"><span>Deposit wallet address</span><span style={{color:"#D6A51D"}}>Permanent vault</span></div>
                  <div className="dp-address-row">
                    <input className="dp-address" type="text" readOnly value={address} onFocus={(e)=>e.target.select()} aria-label="Deposit wallet address"/>
                    <button type="button" onClick={copyText} disabled={!address} className={`dp-copy ${copied?"copied":""}`}>{copied?<><CheckCircle2 size={13}/> Copied</>:<><Copy size={13}/> Copy</>}</button>
                  </div>
                  <div className="dp-hint" style={{marginTop:10}}>Credits automatically to <strong style={{color:"#0D4A9B"}}>Fund Wallet (USDT)</strong></div>
                </section>

                <section className="dp-panel">
                  <div className="dp-live"><span><i className="dp-live-dot"/> LIVE BLOCKCHAIN SCANNER</span><span className="dp-listening">LISTENING</span></div>
                  <div className="dp-scan-status">{verifying?"Checking blockchain for your incoming USDT payment...":"Scanner is ready. Submit a check after sending your USDT on-chain."}</div>
                  <div className="dp-instructions">
                    <div className="dp-instruction"><span className="dp-instruction-num">1</span><span>Send exactly <strong style={{color:"#0D4A9B"}}>${Number(amount).toFixed(2)} USDT (BEP-20)</strong> from Binance, Trust Wallet, Bybit, OKX or MetaMask to the address shown.</span></div>
                    <div className="dp-instruction"><span className="dp-instruction-num">2</span><span>After sending, press the button below. The system checks the blockchain and credits your Fund Wallet only after confirmation.</span></div>
                  </div>
                  <button type="button" className="dp-primary" onClick={handleVerifyDeposit} disabled={verifying||!address}>{verifying?<><RefreshCcw size={15} className="animate-spin"/> Checking payment...</>:<><RefreshCcw size={15}/> Check &amp; settle incoming crypto <ArrowRight size={15}/></>}</button>
                  <button type="button" className="dp-secondary" onClick={()=>setStep("amount")}>← Change deposit amount</button>
                  <div className="dp-note"><AlertTriangle size={15}/><span><strong>Network warning:</strong> Send only USDT through BNB Smart Chain (BEP-20). Other networks may result in loss of funds.</span></div>
                </section>
              </div>
            )}
          </div>
        </section>
      </div>

      {popup && (
        <div className="dp-result-overlay" role="dialog" aria-modal="true" aria-labelledby="dp-result-title">
          <div className="dp-result-card">
            <div className={`dp-result-icon ${popup.type}`} >
              {popup.type==="success"?<CircleCheck size={39}/>:popup.type==="pending"?<Clock3 size={38}/>:<AlertTriangle size={38}/>}
            </div>
            <div className="dp-result-eyebrow">{popup.type==="success"?"TRANSACTION CONFIRMED":popup.type==="pending"?"PAYMENT STATUS":"DEPOSIT GATEWAY"}</div>
<h2 className="dp-result-title" id="dp-result-title">
{popup.type === "success"
  ? `Deposit Successful! ${popup.amount} USDT`
  : popup.title || "Unable to continue"}
</h2>            {popup.type==="success"?<p className="dp-result-description">{successMessage}</p>:<p className="dp-result-description">{popup.message}</p>}
            {popup.type!=="error"&&<div className="dp-result-note"><Info size={15}/><span>{popup.type==="success"?"Your payment has been verified by the system. Your wallet balance is now updated.":"Blockchain confirmations can take time. Make sure your transaction was sent using the correct BEP-20 network."}</span></div>}
            <button type="button" className="dp-result-button" onClick={popup.type==="success"?closeSuccess:()=>setPopup(null)}>{popup.type==="success"?"DONE":popup.type==="pending"?"OK, GOT IT":"CLOSE"}</button>
            {popup.type==="pending"&&<button type="button" className="dp-secondary" onClick={()=>{setPopup(null);handleVerifyDeposit();}}>Try verification again</button>}
          </div>
        </div>
      )}
    </>
  );
}
