import React from "react";
import { CalendarDays, Crown, UserRound, Wallet } from "lucide-react";

/**
 * UserIdentityCard
 *
 * Import this component into any dashboard page and pass the logged-in user:
 * <UserIdentityCard user={user} />
 *
 * Optional props:
 * - packageName: explicit package name from your package subscription data
 * - packageStatus: explicit status, e.g. "ACTIVE"
 *
 * The component also tries to identify a package from user.packages or
 * user.purchasedPackages using the package amounts in the current plan.
 */

const PACKAGE_NAMES_BY_AMOUNT = {
  15: "Silver",
  35: "Gold",
  75: "Ruby",
  200: "Diamond",
};

const formatJoinDate = (dateValue) => {
  if (!dateValue) return "Not available";

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getPackageDetails = (user, packageName, packageStatus) => {
  if (packageName) {
    return {
      name: packageName,
      status: packageStatus || "ACTIVE",
    };
  }

  const packageRecords = Array.isArray(user?.packages) ? user.packages : [];
  const latestRecord = [...packageRecords]
    .filter((item) => item && Number(item.amount) > 0)
    .sort(
      (a, b) =>
        new Date(b.startDate || 0).getTime() -
        new Date(a.startDate || 0).getTime()
    )[0];

  const purchased = Array.isArray(user?.purchasedPackages)
    ? user.purchasedPackages
    : [];

  const amount = Number(
    latestRecord?.amount || purchased[purchased.length - 1] || 0
  );

  return {
    name: PACKAGE_NAMES_BY_AMOUNT[amount] || (amount ? `$${amount} Package` : "No Package"),
    status: packageStatus || (amount ? "ACTIVE" : " ACTIVE"),
  };
};

export default function UserIdentityCard({
  user,
  packageName,
  packageStatus,
  className = "",
}) {
  const name = user?.name || "User";
  const userId = user?.userId ?? "—";
  const joinedAt = user?.createdAt || user?.joinDate;
  const packageDetails = getPackageDetails(user, packageName, packageStatus);
  const initial = String(name).trim().charAt(0).toUpperCase() || "U";
  const isActive = String(packageDetails.status).toUpperCase() === "ACTIVE";

  return (
    <section className={`user-identity-card ${className}`}>
      <style>{`
        .user-identity-card {
          --uic-navy: #082E70;
          --uic-blue: #0D4A9B;
          --uic-gold: #D6A51D;
          width: 100%;
          display: flex;
          align-items: center;
          gap: 18px;
          padding: 18px 20px;
          border: 1px solid rgba(13, 74, 155, .24);
          border-top: 3px solid var(--uic-gold);
          border-radius: 18px;
          color: #102A56;
          background: linear-gradient(120deg, #FFFFFF 0%, #F1F6FF 68%, #FFFDF6 100%);
          box-shadow: 0 10px 28px rgba(8, 46, 112, .09);
          box-sizing: border-box;
          font-family: Inter, ui-sans-serif, Arial, sans-serif;
        }
        .user-identity-card * { box-sizing: border-box; }
        .uic-avatar {
          width: 68px;
          height: 68px;
          flex: 0 0 68px;
          display: grid;
          place-items: center;
          border: 2px solid #18B9C5;
          border-radius: 18px;
          color: #0D4A9B;
          background: linear-gradient(145deg, #E8FBFF, #FFFFFF 65%, #FFF6D9);
          box-shadow: inset 0 0 0 3px rgba(255,255,255,.8);
          font-size: 29px;
          font-weight: 950;
          text-transform: uppercase;
        }
        .uic-main { min-width: 0; flex: 1; }
        .uic-heading {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 9px 12px;
          margin-bottom: 9px;
        }
        .uic-name {
          min-width: 0;
          color: var(--uic-navy);
          font-size: clamp(17px, 2.4vw, 24px);
          font-weight: 950;
          line-height: 1.2;
          overflow-wrap: anywhere;
          letter-spacing: .2px;
        }
        .uic-status {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border: 1px solid #D6A51D;
          border-radius: 999px;
          color: #80600A;
          background: #FFF8DF;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1px;
          white-space: nowrap;
        }
        .uic-status.inactive {
          border-color: #CBD5E1;
          color: #64748B;
          background: #F1F5F9;
        }
        .uic-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px 17px;
          color: #456184;
          font-size: 13px;
          font-weight: 700;
        }
        .uic-meta-item {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          min-width: 0;
          overflow-wrap: anywhere;
        }
        .uic-meta-item svg { flex: 0 0 auto; color: #0D9EAE; }
        .uic-meta-item strong { color: #0D4A9B; font-weight: 900; }
        .uic-dot { color: #D6A51D; font-weight: 950; }
        @media (max-width: 560px) {
          .user-identity-card {
            gap: 11px;
            padding: 13px 11px;
            border-radius: 13px;
          }
          .uic-avatar {
            width: 49px;
            height: 49px;
            flex-basis: 49px;
            border-radius: 13px;
            font-size: 22px;
          }
          .uic-heading { gap: 6px; margin-bottom: 7px; }
          .uic-name { font-size: 15px; }
          .uic-status { padding: 5px 8px; font-size: 8px; letter-spacing: .6px; }
          .uic-meta { gap: 6px 10px; font-size: 10px; }
        }
      `}</style>

      <div className="uic-avatar" aria-hidden="true">{initial}</div>

      <div className="uic-main">
        <div className="uic-heading">
          <div className="uic-name">{name}</div>
          <span className={`uic-status ${isActive ? "" : "inactive"}`}>
            <Crown size={13} />
            {packageDetails.name.toUpperCase()} {packageDetails.status.toUpperCase()}
          </span>
        </div>

        <div className="uic-meta">
          <span className="uic-meta-item">
            <UserRound size={15} />
            ID: <strong>{userId}</strong>
          </span>

          <span className="uic-dot" aria-hidden="true">•</span>

          <span className="uic-meta-item">
            <CalendarDays size={15} />
            Joined: <strong>{formatJoinDate(joinedAt)}</strong>
          </span>
        </div>
      </div>
    </section>
  );
}
