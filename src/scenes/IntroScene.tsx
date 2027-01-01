import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame, FadeSlide, PhoneFrame } from "../components/DeviceFrames";
import { BRAND } from "../theme";

interface RoleBottleneck {
  role: string;
  subtitle: string;
  img: string;
  startSec: number;
  issues: string[];
}

const ROLE_BOTTLENECKS: RoleBottleneck[] = [
  {
    role: "PSR",
    subtitle: "Pharmaceutical Sales Representative",
    img: "roles/psr.jpg",
    startSec: 0,
    issues: [
      "Photos were not linked to itineraries, purchase orders, or collections",
      "Manual retries in low-signal areas with no offline proof queue",
      "No built-in Detailing Aids or territory client masterlist",
    ],
  },
  {
    role: "DSM",
    subtitle: "District Sales Manager",
    img: "roles/dsm.jpg",
    startSec: 6,
    issues: [
      "No real-time PSR location tracking during working hours",
      "Delayed call coverage, attendance, and fieldwork visibility",
      "Harder onboarding for new PSRs without a Doctor, Outlet & Hospital database",
    ],
  },
  {
    role: "Admin",
    subtitle: "Operations & Supervision",
    img: "roles/admin.jpg",
    startSec: 12,
    issues: [
      "Manual spreadsheet re-encoding caused delays and human errors",
      "No automated proof authentication or anomaly flagging",
      "Zero sync with Accounting (Inventory, Orders, Deliveries, AR, Collections)",
    ],
  },
];

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const activeRole = ROLE_BOTTLENECKS.find((r) => sec >= r.startSec && sec < r.startSec + 6);

  const logoScale = interpolate(frame, [18 * fps, 18.8 * fps], [0.85, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 200 }),
    output: "perceptual-scale",
  });

  if (activeRole) {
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
        {/* Top Header */}
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 18px",
              borderRadius: 99,
              backgroundColor: "#FEF3C7",
              border: "1px solid #FDE68A",
              color: "#B45309",
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: 1,
            }}
          >
            BEFORE ZYREMS • MARKI TOOL BOTTLENECKS
          </div>
          <h1 style={{ fontSize: 52, fontWeight: 800, color: BRAND.slate900, margin: "12px 0 0" }}>
            Pain Points Experienced by <span style={{ color: BRAND.rose }}>{activeRole.role}</span>
          </h1>
        </div>

        {/* Left Portrait + Right One-by-One Bottlenecks */}
        <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 56, flex: 1, marginTop: 24 }}>
          <FadeSlide delaySec={activeRole.startSec} durationSec={0.5} style={{ width: 520 }}>
            <div
              style={{
                backgroundColor: BRAND.surface,
                border: `1px solid ${BRAND.slate200}`,
                borderRadius: 28,
                padding: 24,
                boxShadow: "0 20px 50px rgba(15, 23, 42, 0.08)",
              }}
            >
              <div
                style={{
                  height: 430,
                  borderRadius: 20,
                  backgroundColor: BRAND.white,
                  border: `1px solid ${BRAND.slate200}`,
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Img src={staticFile(activeRole.img)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
              </div>
              <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 32, fontWeight: 800, color: BRAND.navy }}>{activeRole.role}</span>
                <span style={{ padding: "6px 14px", borderRadius: 99, backgroundColor: "#FFE4E6", color: BRAND.rose, fontSize: 15, fontWeight: 700 }}>
                  {activeRole.subtitle}
                </span>
              </div>
            </div>
          </FadeSlide>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
            {activeRole.issues.map((issue, idx) => (
              <FadeSlide key={issue} delaySec={activeRole.startSec + 0.5 + idx * 1.4} durationSec={0.6}>
                <div
                  style={{
                    padding: "26px 28px",
                    borderRadius: 20,
                    backgroundColor: "#FFF1F2",
                    border: "1px solid #FECDD3",
                    borderLeft: `8px solid ${BRAND.rose}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    boxShadow: "0 12px 28px rgba(225, 29, 72, 0.08)",
                  }}
                >
                  <span
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 99,
                      backgroundColor: BRAND.rose,
                      color: BRAND.white,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 22,
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <span style={{ fontSize: 25, fontWeight: 700, color: BRAND.slate900, lineHeight: 1.35 }}>
                    {issue}
                  </span>
                </div>
              </FadeSlide>
            ))}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.white,
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "64px 90px 120px",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 60,
      }}
    >
      <div style={{ flex: 1 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            padding: "10px 20px",
            borderRadius: 18,
            backgroundColor: BRAND.ice,
            border: `1px solid ${BRAND.slate200}`,
            scale: logoScale,
          }}
        >
          <Img src={staticFile("zyre-logo.png")} style={{ width: 46, height: 46, objectFit: "contain" }} />
          <span style={{ fontSize: 26, fontWeight: 800, color: BRAND.navy, letterSpacing: 0.8 }}>
            ZYREMS WEB &amp; OFFLINE APP
          </span>
        </div>

        <FadeSlide delaySec={18.1} durationSec={0.7}>
          <h1 style={{ fontSize: 62, fontWeight: 800, lineHeight: 1.08, color: BRAND.navy, margin: "26px 0 20px" }}>
            One Unified Platform
            <br />
            for Field Operations,
            <br />
            <span style={{ color: BRAND.blue }}>Sales &amp; Accounting.</span>
          </h1>
        </FadeSlide>

        <FadeSlide delaySec={18.6} durationSec={0.7}>
          <p style={{ fontSize: 26, lineHeight: 1.45, color: BRAND.slate700, maxWidth: 620, margin: 0 }}>
            Solving every PSR, DSM, and Admin bottleneck with Quick Proof, offline sync, territory masterlists, and live accounting integration.
          </p>
        </FadeSlide>
      </div>

      <div style={{ position: "relative", width: 880, height: 680 }}>
        <div style={{ position: "absolute", top: 10, left: 0 }}>
          <BrowserFrame title="ZyreMS Web App" url="https://zyrems.app/dashboard" width={780} height={510}>
            <div style={{ display: "flex", height: "100%", backgroundColor: BRAND.surface }}>
              <div style={{ width: 175, backgroundColor: BRAND.ice, padding: 18, borderRight: `1px solid ${BRAND.slate200}` }}>
                <div style={{ fontWeight: 800, color: BRAND.navy, fontSize: 18, marginBottom: 18 }}>ZYREMS</div>
                {["Dashboard", "Live Tracking", "PSR Fieldworks", "Masterlists", "Sales & Collections", "Reports"].map((item, idx) => (
                  <div
                    key={item}
                    style={{
                      padding: "8px 12px",
                      borderRadius: 10,
                      marginBottom: 6,
                      fontSize: 13,
                      fontWeight: 600,
                      backgroundColor: idx === 0 ? BRAND.navy : "transparent",
                      color: idx === 0 ? BRAND.white : BRAND.slate700,
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
              <div style={{ flex: 1, padding: 24 }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: BRAND.slate900, marginBottom: 18 }}>Real-Time Dashboard</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
                  {[
                    { label: "Call Coverage", value: "94%", color: BRAND.blue },
                    { label: "Purchase Orders", value: "₱2.4M", color: BRAND.emerald },
                    { label: "Collections", value: "₱1.9M", color: BRAND.amber },
                  ].map((card) => (
                    <div
                      key={card.label}
                      style={{
                        backgroundColor: BRAND.white,
                        borderRadius: 14,
                        padding: 16,
                        border: `1px solid ${BRAND.slate200}`,
                      }}
                    >
                      <div style={{ fontSize: 13, color: BRAND.slate500, fontWeight: 600 }}>{card.label}</div>
                      <div style={{ fontSize: 28, fontWeight: 800, color: card.color, marginTop: 6 }}>{card.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </BrowserFrame>
        </div>

        <div style={{ position: "absolute", right: 0, bottom: 0 }}>
          <PhoneFrame width={295} height={560}>
            <div
              style={{
                flex: 1,
                background: `linear-gradient(180deg, ${BRAND.navy} 0%, #0F172A 100%)`,
                padding: "54px 18px 22px",
                color: BRAND.white,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontSize: 13, color: "#6EE7B7", fontWeight: 700 }}>● OFFLINE READY</div>
                <div style={{ fontSize: 25, fontWeight: 800, marginTop: 4 }}>ZyreMS App</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {["Itinerary & Clients", "Attendance & Mileage", "Call Coverage & Incidental", "Purchase Order & Collection"].map((btn) => (
                  <div
                    key={btn}
                    style={{
                      padding: "12px 14px",
                      borderRadius: 12,
                      backgroundColor: "rgba(255,255,255,0.12)",
                      fontSize: 14,
                      fontWeight: 700,
                    }}
                  >
                    {btn}
                  </div>
                ))}
              </div>
              <div
                style={{
                  padding: "13px",
                  borderRadius: 14,
                  backgroundColor: BRAND.blue,
                  textAlign: "center",
                  fontWeight: 700,
                  fontSize: 15,
                }}
              >
                Sync &amp; Submit
              </div>
            </div>
          </PhoneFrame>
        </div>
      </div>
    </AbsoluteFill>
  );
};
