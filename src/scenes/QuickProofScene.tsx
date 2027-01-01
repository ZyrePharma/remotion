import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame, FadeSlide, PhoneFrame } from "../components/DeviceFrames";
import { BRAND } from "../theme";

interface TopicSlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  device: "web" | "phone";
  highlights: string[];
  screenTitle: string;
  screenItems: string[];
}

const TOPICS: TopicSlide[] = [
  {
    id: "itinerary",
    tag: "01 / MAKING ITINERARIES",
    title: "Monthly Itineraries & Daily Call Plans",
    subtitle: "Plan territory coverage ahead of time and keep field schedules aligned.",
    device: "web",
    highlights: [
      "Create and manage Monthly Itineraries per territory",
      "Organize Daily Call Plans for Doctors & Trade Outlets",
      "Managers review & track planned vs. actual coverage",
    ],
    screenTitle: "Monthly Itinerary & Call Plan",
    screenItems: ["Mon: Makati Medical — 8 Doctors", "Tue: Quezon City — 10 Trade Outlets", "Wed: Pasig Hospitals — 6 Calls"],
  },
  {
    id: "clients",
    tag: "02 / CLIENT MANAGEMENT",
    title: "Manage Official, Submitted & Rejected Clients",
    subtitle: "Keep client records clean, verified, and up to date across teams.",
    device: "web",
    highlights: [
      "Browse Official Clients assigned to your territory",
      "Submit new Doctors & Trade Outlets for approval",
      "Track Submitted and Rejected client statuses in real time",
    ],
    screenTitle: "Clients Directory",
    screenItems: ["Official Clients (Approved)", "Submitted Clients (Pending Review)", "Rejected Clients (With Remarks)"],
  },
  {
    id: "attendance",
    tag: "03 / ATTENDANCE PROOF",
    title: "Verified Time In & Time Out",
    subtitle: "Accurate daily attendance with selfie, GPS coordinates, and timestamp.",
    device: "phone",
    highlights: [
      "One-tap Time In / Time Out via Quick Proof",
      "Automatic GPS location & time watermark",
      "Instant visibility for DSMs and Admins",
    ],
    screenTitle: "Attendance — Time In",
    screenItems: ["Selfie Proof Captured", "GPS: 14.5995° N, 120.9842° E", "Time: 08:02 AM • Verified"],
  },
  {
    id: "mileage",
    tag: "04 / VEHICLE MILEAGE",
    title: "Odometer & Vehicle Mileage Proof",
    subtitle: "Eliminate manual mileage logs with photo-verified odometer readings.",
    device: "phone",
    highlights: [
      "Capture odometer photo at start and end of trips",
      "Auto-calculates distance from previous checkpoint",
      "Feeds directly into Finance & Admin Form 2021-04",
    ],
    screenTitle: "Odometer Log",
    screenItems: ["Start: 42,110 km • HOME", "End: 42,168 km • 58 km", "Odometer Photo Attached"],
  },
  {
    id: "incidental",
    tag: "05 / INCIDENTAL CALLS",
    title: "Capture Unscheduled Field Engagements",
    subtitle: "Log walk-in or unplanned client calls with camera or signature proof.",
    device: "phone",
    highlights: [
      "Record unplanned doctor or outlet visits on the spot",
      "Supports both Camera Photo and Digital Signature",
      "Automatically links to client & territory metrics",
    ],
    screenTitle: "Incidental Call",
    screenItems: ["Camera or Signature Mode", "Client Linked & Watermarked", "Submitted in Seconds"],
  },
  {
    id: "coverage",
    tag: "06 / CALL COVERAGE",
    title: "Doctor & Trade Outlet Visit Logs",
    subtitle: "Track call frequency, detailing, and joint manager calls accurately.",
    device: "phone",
    highlights: [
      "Verify every Doctor and Trade Outlet visit with proof",
      "Supports joint calls with DSM/FSM/NSM signatures",
      "Live call coverage percentage on the dashboard",
    ],
    screenTitle: "Call Coverage — Visit",
    screenItems: ["Doctor / Outlet Selected", "Proof Photo + Signature", "Coverage Target Updated"],
  },
  {
    id: "offline",
    tag: "07 / OFFLINE APP",
    title: "Works Offline — Syncs Automatically",
    subtitle: "Field work never stops in low-signal clinics or remote provinces.",
    device: "phone",
    highlights: [
      "Cached reference data & clients available offline",
      "Queue proofs safely in local storage without internet",
      "Auto-syncs cleanly when connection returns",
    ],
    screenTitle: "Offline Queue",
    screenItems: ["3 Proofs Saved Locally", "Signal Restored → Syncing", "All Records Synced ✓"],
  },
];

export const QuickProofScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const perTopicSec = 5;
  const activeIndex = Math.min(TOPICS.length - 1, Math.floor(frame / (perTopicSec * fps)));
  const topic = TOPICS[activeIndex];
  const topicStartSec = activeIndex * perTopicSec;

  const shutterPulse = interpolate(
    frame % (3 * fps),
    [0, 0.3 * fps, 0.6 * fps],
    [1, 0.9, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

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
      {/* Header */}
      <div>
        <div style={{ fontSize: 18, fontWeight: 800, color: BRAND.blue, letterSpacing: 1.4 }}>{topic.tag}</div>
        <h2 style={{ fontSize: 48, fontWeight: 800, color: BRAND.navy, margin: "6px 0 0", lineHeight: 1.1 }}>{topic.title}</h2>
      </div>

      {/* Main Split Content */}
      <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 64, flex: 1, marginTop: 20 }}>
        {/* Left: Visual Device */}
        <div style={{ width: topic.device === "web" ? 760 : 420, display: "flex", justifyContent: "center" }}>
          {topic.device === "web" ? (
            <BrowserFrame title={topic.screenTitle} url={`https://zyrems.app/${topic.id}`} width={740} height={540}>
              <div style={{ padding: 30, backgroundColor: BRAND.surface, height: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: BRAND.navy }}>{topic.screenTitle}</div>
                {topic.screenItems.map((item) => (
                  <div
                    key={item}
                    style={{
                      padding: "20px 22px",
                      borderRadius: 14,
                      backgroundColor: BRAND.white,
                      border: `1px solid ${BRAND.slate200}`,
                      fontSize: 20,
                      fontWeight: 700,
                      color: BRAND.slate900,
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </BrowserFrame>
          ) : (
            <PhoneFrame width={360} height={680}>
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#000000",
                  color: BRAND.white,
                  padding: "46px 18px 20px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 700, color: "#93C5FD" }}>
                  <span>● QUICK PROOF</span>
                  <span>OFFLINE READY</span>
                </div>

                <div style={{ backgroundColor: "#111827", borderRadius: 20, padding: 18, border: "1px solid rgba(255,255,255,0.14)", display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: BRAND.white }}>{topic.screenTitle}</div>
                  {topic.screenItems.map((item) => (
                    <div key={item} style={{ padding: "10px 12px", borderRadius: 10, backgroundColor: "rgba(255,255,255,0.08)", fontSize: 14, fontWeight: 600, color: "#E2E8F0" }}>
                      {item}
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", justifyContent: "center" }}>
                  <div style={{ width: 60, height: 60, borderRadius: 99, border: "4px solid #FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", scale: shutterPulse }}>
                    <div style={{ width: 44, height: 44, borderRadius: 99, backgroundColor: BRAND.white }} />
                  </div>
                </div>
              </div>
            </PhoneFrame>
          )}
        </div>

        {/* Right: Highlights One by One */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
          <p style={{ fontSize: 24, color: BRAND.slate700, lineHeight: 1.45, margin: "0 0 8px" }}>{topic.subtitle}</p>
          {topic.highlights.map((hl, idx) => (
            <FadeSlide key={hl} delaySec={topicStartSec + idx * 0.8} durationSec={0.55}>
              <div
                style={{
                  padding: "22px 26px",
                  borderRadius: 18,
                  backgroundColor: BRAND.surface,
                  border: `1px solid ${BRAND.slate200}`,
                  borderLeft: `6px solid ${BRAND.blue}`,
                  fontSize: 23,
                  fontWeight: 700,
                  color: BRAND.slate900,
                }}
              >
                ✓ {hl}
              </div>
            </FadeSlide>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
