import React, { useEffect, useRef, useState } from "react";
import {
  ClipboardCopy,
  Check,
  Link2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const ReferralLinkBox = ({ link }) => {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const resetTimer = useRef(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    };
  }, []);

  const handleCopy = async () => {
    if (!link) return;

    try {
      if (navigator.clipboard?.writeText && window.isSecureContext) {
        await navigator.clipboard.writeText(link);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = link;
        textArea.setAttribute("readonly", "");
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();
        const successful = document.execCommand("copy");
        document.body.removeChild(textArea);
        if (!successful) throw new Error("Copy command was unsuccessful");
      }

      setCopied(true);
      setCopyError(false);
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch (error) {
      console.error("Unable to copy referral link:", error);
      setCopyError(true);
      setCopied(false);
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopyError(false), 2600);
    }
  };

  return (
    <>
      <style>{`
        .opg-referral, .opg-referral * { box-sizing: border-box; }
        .opg-referral {
          --opg-blue: #0b3b82;
          --opg-blue-deep: #082b63;
          --opg-gold: #d6a51d;
          position: relative;
          isolation: isolate;
          width: 100%; min-width: 0; overflow: hidden;
          padding: 24px;
          border: 1px solid #d9e5f6;
          border-top: 3px solid var(--opg-gold);
          border-radius: 22px;
          color: #102a56;
          background: linear-gradient(135deg, #ffffff 0%, #f5f9ff 62%, #edf4ff 100%);
          box-shadow: 0 14px 34px rgba(14, 55, 112, .09), inset 0 1px 0 #fff;
          font-family: inherit;
        }
        .opg-referral::before {
          content: ""; position: absolute; z-index: -1; top: -105px; right: -70px;
          width: 230px; height: 230px; border: 1px solid rgba(214,165,29,.22);
          border-radius: 50%; box-shadow: 0 0 0 20px rgba(214,165,29,.045), 0 0 0 43px rgba(11,59,130,.025);
          pointer-events: none;
        }
        .opg-referral::after {
          content: ""; position: absolute; z-index: -1; left: 8%; right: 8%; bottom: 0; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(214,165,29,.65), transparent);
        }
        .opg-referral-content { position: relative; z-index: 1; width: 100%; min-width: 0; }
        .opg-referral-header { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin-bottom: 22px; }
        .opg-referral-heading { display: flex; align-items: center; gap: 13px; min-width: 0; }
        .opg-referral-icon {
          display: grid; width: 48px; height: 48px; flex: 0 0 auto; place-items: center;
          border: 1px solid rgba(214,165,29,.45); border-radius: 15px;
          color: #fff; background: linear-gradient(145deg, #1454a6, #082e70);
          box-shadow: 0 7px 16px rgba(8,46,112,.18), inset 0 1px 0 rgba(255,255,255,.2);
        }
        .opg-referral-title { margin: 0; color: #0b3474; font-size: 15px; font-weight: 900; letter-spacing: .8px; line-height: 1.3; text-transform: uppercase; }
        .opg-referral-subtitle { margin: 5px 0 0; color: #607493; font-size: 12px; line-height: 1.45; font-weight: 500; }
        .opg-referral-badge {
          display: inline-flex; flex: 0 0 auto; align-items: center; gap: 6px; padding: 8px 11px;
          border: 1px solid #ead69b; border-radius: 30px; color: #8a6508; background: #fff9e8;
          font-size: 9px; font-weight: 900; letter-spacing: .75px; text-transform: uppercase; white-space: nowrap;
        }
        .opg-referral-label { display: block; margin: 0 0 9px 1px; color: #526987; font-size: 10px; font-weight: 900; letter-spacing: 1.15px; text-transform: uppercase; }
        .opg-referral-row { display: flex; align-items: stretch; gap: 11px; width: 100%; min-width: 0; }
        .opg-referral-field { position: relative; flex: 1 1 auto; min-width: 0; }
        .opg-referral-field-icon { position: absolute; top: 50%; left: 15px; display: flex; color: #b18413; transform: translateY(-50%); pointer-events: none; }
        .opg-referral-input {
          display: block; width: 100%; min-width: 0; height: 53px; padding: 0 14px 0 43px;
          border: 1px solid #cbd9ed; border-radius: 13px; outline: none; color: #173b70;
          background: #fff; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 12px; font-weight: 600; transition: border-color .2s ease, box-shadow .2s ease, background .2s ease;
        }
        .opg-referral-input::placeholder { color: #8a9bb4; }
        .opg-referral-input:focus { border-color: #d6a51d; background: #fff; box-shadow: 0 0 0 3px rgba(214,165,29,.14); }
        .opg-referral-copy {
          display: inline-flex; min-width: 145px; height: 53px; flex: 0 0 auto; align-items: center; justify-content: center; gap: 9px;
          padding: 0 18px; border: 1px solid #e7c65c; border-radius: 13px; color: #fff;
          background: linear-gradient(110deg, #1454a6 0%, #0b3b82 58%, #082e70 100%);
          box-shadow: 0 7px 17px rgba(8,46,112,.18), inset 0 1px 0 rgba(255,255,255,.2);
          font-size: 10px; font-weight: 950; letter-spacing: .9px; cursor: pointer; white-space: nowrap;
          transition: transform .2s ease, filter .2s ease, box-shadow .2s ease;
        }
        .opg-referral-copy:hover:not(:disabled) { filter: brightness(1.08); transform: translateY(-2px); box-shadow: 0 10px 22px rgba(8,46,112,.24); }
        .opg-referral-copy:active:not(:disabled) { transform: scale(.97); }
        .opg-referral-copy.is-copied { color: #173d26; border-color: #9bc9a7; background: linear-gradient(110deg, #c8e8d0, #9fd1ad); }
        .opg-referral-copy:disabled { opacity: .45; cursor: not-allowed; filter: grayscale(.25); }
        .opg-referral-copy:focus-visible { outline: 2px solid #d6a51d; outline-offset: 3px; }
        .opg-referral-footer { display: flex; align-items: flex-start; gap: 8px; margin-top: 16px; color: #607493; font-size: 11px; font-weight: 500; line-height: 1.6; }
        .opg-referral-footer svg { flex: 0 0 auto; margin-top: 1px; color: #b18413; }
        .opg-referral-feedback { min-height: 16px; margin: 8px 0 0 23px; color: #23804b; font-size: 10px; font-weight: 750; }
        .opg-referral-feedback.is-error { color: #bd3d36; }
        @media (max-width: 768px) { .opg-referral { padding: 20px; border-radius: 19px; } .opg-referral-copy { min-width: 125px; padding: 0 14px; } }
        @media (max-width: 600px) {
          .opg-referral { padding: 17px; border-radius: 17px; }
          .opg-referral-header { margin-bottom: 17px; }
          .opg-referral-icon { width: 41px; height: 41px; border-radius: 13px; }
          .opg-referral-title { font-size: 12px; }
          .opg-referral-subtitle { font-size: 10px; }
          .opg-referral-badge { padding: 6px 8px; font-size: 8px; }
          .opg-referral-row { flex-direction: column; gap: 10px; }
          .opg-referral-input { height: 49px; font-size: 11px; }
          .opg-referral-copy { width: 100%; min-width: 0; height: 48px; }
          .opg-referral-footer { font-size: 10px; }
        }
        @media (max-width: 350px) {
          .opg-referral { padding: 14px; }
          .opg-referral-heading { gap: 8px; }
          .opg-referral-title { font-size: 11px; }
          .opg-referral-badge { padding: 5px 6px; font-size: 7px; }
          .opg-referral-input { padding-left: 37px; font-size: 10px; }
          .opg-referral-field-icon { left: 11px; }
        }
        @media (prefers-reduced-motion: reduce) { .opg-referral-copy, .opg-referral-input { transition: none; } }
      `}</style>

      <section className="opg-referral" aria-label="Referral link">
        <div className="opg-referral-content">
          <div className="opg-referral-header">
            <div className="opg-referral-heading">
              <div className="opg-referral-icon" aria-hidden="true">
                <Link2 size={22} strokeWidth={2} />
              </div>
              <div>
                <h3 className="opg-referral-title">Your Referral Link</h3>
                <p className="opg-referral-subtitle">Invite friends to grow your global community</p>
              </div>
            </div>
            <div className="opg-referral-badge"><Sparkles size={12} /> Personal link</div>
          </div>

          <label className="opg-referral-label" htmlFor="opg-referral-link">Your personal invite link</label>
          <div className="opg-referral-row">
            <div className="opg-referral-field">
              <span className="opg-referral-field-icon" aria-hidden="true"><Link2 size={17} /></span>
              <input
                id="opg-referral-link"
                type="text"
                readOnly
                value={link || ""}
                onFocus={(event) => event.target.select()}
                className="opg-referral-input"
                aria-label="Your referral link"
                placeholder="Referral link not available"
              />
            </div>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!link}
              className={`opg-referral-copy ${copied ? "is-copied" : ""}`}
              aria-live="polite"
            >
              {copied ? <><Check size={17} strokeWidth={2.8} /> COPIED</> : <><ClipboardCopy size={17} strokeWidth={2.2} /> COPY LINK</>}
            </button>
          </div>

          <div className="opg-referral-footer">
            <ShieldCheck size={15} />
            <span>Share your referral link and invite friends to join ONPASSIVE GLOBAL.</span>
          </div>
          <p className={`opg-referral-feedback ${copyError ? "is-error" : ""}`} role="status" aria-live="polite">
            {copied ? "Referral link copied to clipboard." : copyError ? "Could not copy automatically. Select the link and copy it manually." : ""}
          </p>
        </div>
      </section>
    </>
  );
};

export default ReferralLinkBox;
