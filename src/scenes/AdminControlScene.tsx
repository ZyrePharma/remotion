import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame, FadeSlide } from "../components/DeviceFrames";
import { BRAND } from "../theme";

interface ControlTopic {
  id: string;
  tabLabel: string;
  tag: string;
  roleBadge: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeBg: string;
  badgeText: string;
  metrics: { label: string; value: string; color: string }[];
  points: string[];
}

const CONTROL_TOPICS: ControlTopic[] = [
  {
    id: "proof-auth",
    tabLabel: "Proof Authentication",
    tag: "11 / PROOF AUTHENTICATION",
    roleBadge: "DSM & ADMIN ONLY",
    title: "Automated Proof Anomaly Detection",
    subtitle: "The system automatically flags suspicious or mismatched proofs so DSMs & Admins can review fast.",
    badge: "ANOMALY FLAGGING",
    badgeBg: "#FFE4E6",
    badgeText: BRAND.rose,
    metrics: [
      { label: "Selfie Checks", value: "Flagged: 2", color: BRAND.rose },
      { label: "Signature Checks", value: "Flagged: 1", color: BRAND.amber },
      { label: "Verified Proofs", value: "99.1%", color: BRAND.emerald },
    ],
    points: [
      "Flags selfie, signature, and metadata anomalies automatically",
      "Centralized Action Requests & Proof Disputes review queue",
      "Accessible only to DSMs, Managers, and Admins",
    ],
  },
  {
    id: "live-tracking",
    tabLabel: "Live Tracking",
    tag: "12 / LIVE LOCATION TRACKING",
    roleBadge: "DSM & ADMIN ONLY",
    title: "Track PSR Locations During Working Hours",
    subtitle: "DSMs and Admins monitor real-time field locations, coordinates, and on-behalf audit trails.",
    badge: "WORKING HOURS GPS",
    badgeBg: "#D1FAE5",
    badgeText: BRAND.emerald,
    metrics: [
      { label: "Active PSRs", value: "48 Online", color: BRAND.emerald },
      { label: "GPS Verified", value: "100%", color: BRAND.blue },
      { label: "Audit Logs", value: "Tracked", color: BRAND.navy },
    ],
    points: [
      "View live PSR locations on the map during working hours",
      "Verify attendance Time In/Out and client visit coordinates",
      "Restricted to DSMs, Managers, and Admins for field oversight",
    ],
  },
  {
    id: "video-meetings",
    tabLabel: "Video Meetings",
    tag: "13 / VIDEO MEETINGS",
    roleBadge: "DSM & ADMIN ONLY (HOST)",
    title: "Schedule Video Meetings with Auto Email Invites",
    subtitle: "Managers & Admins can set up video meetings in ZyreMS Web App; all invited participants receive email invites.",
    badge: "AUTO EMAIL INVITES",
    badgeBg: "#DBEAFE",
    badgeText: BRAND.blue,
    metrics: [
      { label: "Meeting Host", value: "DSM / Admin", color: BRAND.blue },
      { label: "Email Invites", value: "Automatic", color: BRAND.emerald },
      { label: "Participants", value: "PSR & DSM", color: BRAND.navy },
    ],
    points: [
      "DSMs & Admins schedule video meetings directly inside ZyreMS Web App",
      "Email invitations are automatically sent to all invited participants",
      "Keeps district syncs, coaching & territory reviews in one place",
    ],
  },
  {
    id: "dashboard",
    tabLabel: "Live Dashboard",
    tag: "14 / REAL-TIME DASHBOARD",
    roleBadge: "ROLE-BASED VIEW",
    title: "Real-Time Executive & Field Dashboard",
    subtitle: "Instant visibility into daily visits, call coverage, orders, and collections tailored to each user's role.",
    badge: "LIVE KPIs",
    badgeBg: "#DBEAFE",
    badgeText: BRAND.blue,
    metrics: [
      { label: "Visits Today", value: "312", color: BRAND.blue },
      { label: "Call Coverage", value: "94%", color: BRAND.emerald },
      { label: "Orders Synced", value: "₱2.4M", color: BRAND.navy },
    ],
    points: [
      "Live visit, attendance, and sales summaries updated in real time",
      "Recent activities feed across PSRs, DSMs, FSMs, and NSMs",
      "Role-tailored metrics with instant period & district filters",
    ],
  },
  {
    id: "reports",
    tabLabel: "Reports",
    tag: "15 / SUPERVISOR REPORTING",
    roleBadge: "DSM & ADMIN ONLY",
    title: "Viewable & Downloadable Reports",
    subtitle: "Every itinerary, visit, attendance, and mileage log generates instant reports for DSMs & Admins.",
    badge: "PDF & EXCEL EXPORTS",
    badgeBg: BRAND.ice,
    badgeText: BRAND.navy,
    metrics: [
      { label: "Live Preview", value: "In-Browser", color: BRAND.blue },
      { label: "PDF Export", value: "Form 2021-04", color: BRAND.navy },
      { label: "Excel Export", value: ".xlsx Ready", color: BRAND.emerald },
    ],
    points: [
      "View formatted reports directly in ZyreMS before exporting",
      "Download official PDF reports including Vehicle Mileage Form 2021-04",
      "Export multi-user Excel (.xlsx) summaries by PSR or district",
    ],
  },
];

export const AdminControlScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const perTopicSec = 5;
  const topicCount = CONTROL_TOPICS.length;
  const closingStartSec = perTopicSec * topicCount; // 25s

  if (frame >= closingStartSec * fps) {
    const logoScale = interpolate(frame, [closingStartSec * fps, (closingStartSec + 0.8) * fps], [0.85, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.spring({ damping: 200 }),
      output: "perceptual-scale",
    });

    return (
      <AbsoluteFill
        style={{
          backgroundColor: BRAND.white,
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "70px 100px 130px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <div style={{ scale: logoScale, marginBottom: 20 }}>
          <Img src={staticFile("zyre-with-text.png")} style={{ height: 88, objectFit: "contain" }} />
        </div>

        <FadeSlide delaySec={closingStartSec + 0.3}>
          <h2 style={{ fontSize: 56, fontWeight: 800, color: BRAND.navy, margin: "0 0 24px", lineHeight: 1.12 }}>
            From Marki Photo Uploads
            <br />
            <span style={{ color: BRAND.blue }}>to Complete ZyreMS Operations.</span>
          </h2>
        </FadeSlide>

        <FadeSlide delaySec={closingStartSec + 0.8}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, width: 1340, textAlign: "left" }}>
            <div style={{ padding: "28px 30px", borderRadius: 20, backgroundColor: "#FFF1F2", border: "1px solid #FECDD3" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: BRAND.rose, marginBottom: 12 }}>BEFORE (Marki Tool)</div>
              <div style={{ fontSize: 20, color: BRAND.slate900, lineHeight: 1.6 }}>
                • Standalone pictures with manual spreadsheet encoding
                <br />
                • No proof anomaly detection or live PSR location tracking
                <br />• Disconnected from orders, inventory &amp; accounting
              </div>
            </div>

            <div style={{ padding: "28px 30px", borderRadius: 20, backgroundColor: "#ECFDF5", border: "1px solid #A7F3D0" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: BRAND.emerald, marginBottom: 12 }}>NOW (ZyreMS Web &amp; Offline App)</div>
              <div style={{ fontSize: 20, color: BRAND.slate900, lineHeight: 1.6 }}>
                • Itineraries, Quick Proof, Detailing Aids &amp; Territory Masterlists
                <br />
                • Real-Time Dashboard, Proof Authentication &amp; Live Tracking
                <br />• Sales &amp; Collections synced directly to Zyre Accounting
              </div>
            </div>
          </div>
        </FadeSlide>

        <FadeSlide delaySec={closingStartSec + 1.4}>
          <div
            style={{
              marginTop: 34,
              padding: "16px 36px",
              borderRadius: 16,
              backgroundColor: BRAND.navy,
              color: BRAND.white,
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            Zyre Pharmaceuticals Corporation • ZyreMS Web &amp; Offline App
          </div>
        </FadeSlide>
      </AbsoluteFill>
    );
  }

  const activeIndex = Math.min(topicCount - 1, Math.floor(frame / (perTopicSec * fps)));
  const topic = CONTROL_TOPICS[activeIndex];
  const topicStartSec = activeIndex * perTopicSec;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.white,
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "56px 90px 120px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: BRAND.blue, letterSpacing: 1.4 }}>{topic.tag}</div>
          <span
            style={{
              padding: "5px 14px",
              borderRadius: 99,
              backgroundColor: BRAND.navy,
              color: BRAND.white,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: 0.8,
            }}
          >
            {topic.roleBadge}
          </span>
        </div>
        <h2 style={{ fontSize: 48, fontWeight: 800, color: BRAND.navy, margin: "6px 0 0" }}>{topic.title}</h2>
      </div>

      <div style={{ display: "flex", justifyContent: "center", flex: 1, alignItems: "center" }}>
        <BrowserFrame title={`ZyreMS — ${topic.tabLabel}`} url={`https://zyrems.app/${topic.id}`} width={1680} height={660}>
          <div style={{ padding: 40, backgroundColor: BRAND.surface, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <p style={{ fontSize: 24, color: BRAND.slate700, margin: 0, maxWidth: 1120 }}>{topic.subtitle}</p>
              <span style={{ padding: "8px 18px", borderRadius: 99, backgroundColor: topic.badgeBg, color: topic.badgeText, fontSize: 15, fontWeight: 800 }}>
                {topic.badge}
              </span>
            </div>

            {/* 3 Metric Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22, marginTop: 22 }}>
              {topic.metrics.map((m) => (
                <div key={m.label} style={{ backgroundColor: BRAND.white, borderRadius: 18, padding: 24, border: `1px solid ${BRAND.slate200}` }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: BRAND.slate500 }}>{m.label}</div>
                  <div style={{ fontSize: 40, fontWeight: 800, color: m.color, marginTop: 8 }}>{m.value}</div>
                </div>
              ))}
            </div>

            {/* 3 Sequential Feature Points */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 20 }}>
              {topic.points.map((pt, idx) => (
                <FadeSlide key={pt} delaySec={topicStartSec + 0.3 + idx * 0.9} durationSec={0.55}>
                  <div
                    style={{
                      padding: "18px 24px",
                      borderRadius: 16,
                      backgroundColor: BRAND.white,
                      border: `1px solid ${BRAND.slate200}`,
                      borderLeft: `6px solid ${topic.badgeText}`,
                      fontSize: 22,
                      fontWeight: 700,
                      color: BRAND.slate900,
                    }}
                  >
                    ✓ {pt}
                  </div>
                </FadeSlide>
              ))}
            </div>
          </div>
        </BrowserFrame>
      </div>
    </AbsoluteFill>
  );
};
