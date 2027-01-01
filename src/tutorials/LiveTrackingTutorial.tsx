import React from "react";
import { CalendarIcon, ClockIcon, MaximizeIcon } from "../components/Icons";
import { BRAND } from "../theme";
import { MascotKeyframe, StandardStepItem, TapIndicator, TutorialShell } from "./TutorialShell";

const STEPS: StandardStepItem[] = [
  {
    badge: "GPS Map",
    title: "1. Open Live Tracking",
    detail:
      "Open Live Tracking in the left sidebar to monitor working-hour PSR and team member locations across the Philippines on an interactive map.",
    highlights: [
      "Green pins show Online team members",
      "Click Fit All to center all markers",
      "Managers & Admins only",
    ],
    mascotMood: "happy",
    mascotPos: { x: 1180, y: 455, dir: "right" },
  },
  {
    badge: "Map Styles",
    title: "2. Switch Map Views",
    detail:
      "Use the top-left map switcher to toggle between Streets, Satellite, Hybrid, and Dark modes for clearer clinic and road visibility.",
    highlights: [
      "Streets, Satellite, Hybrid & Dark",
      "Zoom in/out & Fit All controls",
      "Clear landmark & street context",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 865, y: 310, dir: "right" },
  },
  {
    badge: "Filters",
    title: "3. Filter by District, Date & Time",
    detail:
      "Filter the map by District, Date, and Time range at the top-right to inspect historical or live field coverage routes.",
    highlights: [
      "Select specific Zyre District",
      "Pick Date & From/To Time window",
      "Instant map pin refresh",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 1190, y: 245, dir: "right" },
  },
  {
    badge: "Team List",
    title: "4. Inspect Team Member Status",
    detail:
      "Use the right-hand All Districts Locations panel to search team members, check Online and Inactive counts, and click a member to zoom into their street location.",
    highlights: [
      "View Online & Inactive counts",
      "Click a member to zoom to street view",
      "Shows CURRENT time & street address ✓",
    ],
    mascotMood: "celebrate",
    mascotPos: { x: 1470, y: 420, dir: "right" },
  },
];

const MASCOT_KEYFRAMES: MascotKeyframe[] = [
  // Step 1 (0–10s): Green TA marker -> Fit All
  { timeSec: 0.0, x: 1180, y: 455, dir: "right" },
  { timeSec: 5.5, x: 1180, y: 455, dir: "right" },
  { timeSec: 6.2, x: 1350, y: 310, dir: "right" },
  { timeSec: 9.8, x: 1350, y: 310, dir: "right" },

  // Step 2 (10–20s): Map switcher (Streets -> Satellite -> Dark)
  { timeSec: 10.6, x: 865, y: 310, dir: "right" },
  { timeSec: 19.8, x: 865, y: 310, dir: "right" },

  // Step 3 (20–30s): District -> Date -> Time
  { timeSec: 20.6, x: 1165, y: 245, dir: "right" },
  { timeSec: 24.0, x: 1165, y: 245, dir: "right" },
  { timeSec: 24.5, x: 1365, y: 245, dir: "right" },
  { timeSec: 27.0, x: 1365, y: 245, dir: "right" },
  { timeSec: 27.5, x: 1490, y: 245, dir: "right" },
  { timeSec: 29.8, x: 1490, y: 245, dir: "right" },

  // Step 4 (30–40s): Team list -> Member street detail
  { timeSec: 30.6, x: 1470, y: 420, dir: "right" },
  { timeSec: 40.0, x: 1470, y: 420, dir: "right" },
];

export const LiveTrackingTutorial: React.FC = () => {
  return (
    <TutorialShell
      title="How to Use Live Tracking"
      browserTitle="ZyreMS — Live Tracking"
      browserUrl="app.zyrems.com/live-tracking"
      activeNav="Live Tracking"
      audioFolder="live-tracking"
      steps={STEPS}
      mascotKeyframes={MASCOT_KEYFRAMES}
      renderContent={({ activeStepIdx, stepLocalSec }) => {
        // Step 2 cycles: Streets (0..3s) -> Satellite (3..6.5s) -> Dark (6.5..10s)
        const mapModeIdx =
          activeStepIdx === 1
            ? stepLocalSec >= 6.5
              ? 3
              : stepLocalSec >= 3.0
                ? 1
                : 0
            : activeStepIdx >= 2
              ? activeStepIdx === 3 && stepLocalSec >= 4.5
                ? 3
                : 0
              : 0;

        const isDark = mapModeIdx === 3;
        const isSatellite = mapModeIdx === 1;
        const isZoomedMember = activeStepIdx === 3 && stepLocalSec >= 4.5;

        const tapSat = activeStepIdx === 1 && stepLocalSec >= 2.2 && stepLocalSec < 4.5;
        const tapDark = activeStepIdx === 1 && stepLocalSec >= 5.5 && stepLocalSec < 8.0;
        const tapDistrict = activeStepIdx === 2 && stepLocalSec >= 1.5 && stepLocalSec < 4.2;
        const tapMember = activeStepIdx === 3 && stepLocalSec >= 2.2 && stepLocalSec < 4.6;

        const hlDistrict = activeStepIdx === 2 && stepLocalSec < 4.2;
        const hlDate = activeStepIdx === 2 && stepLocalSec >= 4.2 && stepLocalSec < 7.0;
        const hlTime = activeStepIdx === 2 && stepLocalSec >= 7.0;

        const mapBg = isDark
          ? "#18181B"
          : isSatellite
            ? "linear-gradient(135deg, #07192F 0%, #0D2C4A 50%, #103A2A 100%)"
            : "linear-gradient(135deg, #7CC4FA 0%, #BAE6FD 55%, #D9F99D 100%)";

        return (
          <div style={{ flex: 1, padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
            {/* Header + Filters */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: BRAND.slate900 }}>Live Tracking</div>
              <div style={{ display: "flex", gap: 8, fontSize: 10, alignItems: "center" }}>
                <div
                  style={{
                    position: "relative",
                    padding: "5px 10px",
                    borderRadius: 7,
                    backgroundColor: BRAND.white,
                    border: hlDistrict ? "2px solid #EF4444" : `1px solid ${BRAND.slate200}`,
                    fontWeight: 600,
                    color: BRAND.slate700,
                  }}
                >
                  District: All Zyre Districts ⌄
                  <TapIndicator active={tapDistrict} progress={(stepLocalSec - 1.5) / 2.2} arrowFrom="top" />
                </div>
                <div
                  style={{
                    padding: "5px 10px",
                    borderRadius: 7,
                    backgroundColor: BRAND.white,
                    border: hlDate ? "2px solid #EF4444" : `1px solid ${BRAND.slate200}`,
                    color: BRAND.slate700,
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  <CalendarIcon size={11} color={BRAND.slate500} />
                  <span>12/23/2026</span>
                </div>
                <div
                  style={{
                    padding: "5px 10px",
                    borderRadius: 7,
                    backgroundColor: BRAND.white,
                    border: hlTime ? "2px solid #EF4444" : `1px solid ${BRAND.slate200}`,
                    color: BRAND.slate700,
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  <ClockIcon size={11} color={BRAND.slate500} />
                  <span>From --:-- To --:--</span>
                </div>
              </div>
            </div>

            {/* Map + Right Team Panel */}
            <div style={{ flex: 1, display: "flex", gap: 12 }}>
              {/* Map Canvas */}
              <div
                style={{
                  flex: 1,
                  borderRadius: 12,
                  background: mapBg,
                  border: activeStepIdx === 0 ? "2px solid #EF4444" : `1px solid ${BRAND.slate200}`,
                  position: "relative",
                  padding: 12,
                  overflow: "hidden",
                }}
              >
                {/* Decorative Map Landmass / Street Grid */}
                {!isZoomedMember ? (
                  <>
                    <div
                      style={{
                        position: "absolute",
                        left: "44%",
                        top: "14%",
                        width: 110,
                        height: 360,
                        borderRadius: 48,
                        backgroundColor: isDark ? "#27272A" : isSatellite ? "#1B4332" : "#ECFCCB",
                        opacity: 0.9,
                        transform: "rotate(-12deg)",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        left: "52%",
                        top: "52%",
                        width: 90,
                        height: 150,
                        borderRadius: 32,
                        backgroundColor: isDark ? "#27272A" : isSatellite ? "#1B4332" : "#ECFCCB",
                        opacity: 0.9,
                      }}
                    />
                    <div style={{ position: "absolute", left: "44%", top: "24%", fontSize: 11, fontWeight: 700, color: isDark || isSatellite ? "#D4D4D8" : "#334155" }}>
                      Philippines
                    </div>
                  </>
                ) : (
                  /* Street-Level Zoomed View (Image 4: Rizal Avenue, Cabugao, Legazpi, Albay) */
                  <>
                    <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize: "52px 52px" }} />
                    <div style={{ position: "absolute", left: "10%", top: "48%", width: "80%", height: 3, backgroundColor: "#3F3F46", transform: "rotate(12deg)" }} />
                    <div style={{ position: "absolute", left: "45%", top: "10%", width: 3, height: "80%", backgroundColor: "#3F3F46" }} />
                    <div style={{ position: "absolute", left: "26%", top: "50%", fontSize: 10, color: "#A1A1AA", fontWeight: 600 }}>Rizal Avenue</div>
                    <div style={{ position: "absolute", left: "58%", top: "46%", fontSize: 10, color: "#A1A1AA", fontWeight: 600 }}>Governor Locsin St</div>
                    <div style={{ position: "absolute", left: "42%", top: "74%", fontSize: 10, color: "#A1A1AA", fontWeight: 600 }}>Marquez Street</div>
                  </>
                )}

                {/* Map Mode Pills */}
                <div
                  style={{
                    position: "relative",
                    zIndex: 5,
                    display: "inline-flex",
                    gap: 4,
                    backgroundColor: BRAND.white,
                    padding: 4,
                    borderRadius: 8,
                    fontSize: 10,
                    fontWeight: 700,
                    border: activeStepIdx === 1 ? "2px solid #EF4444" : "none",
                  }}
                >
                  {["Streets", "Satellite", "Hybrid", "Dark"].map((m, idx) => (
                    <span
                      key={m}
                      style={{
                        position: "relative",
                        padding: "4px 8px",
                        borderRadius: 6,
                        backgroundColor: idx === mapModeIdx ? BRAND.blue : "transparent",
                        color: idx === mapModeIdx ? BRAND.white : BRAND.slate700,
                      }}
                    >
                      {m}
                      {idx === 1 && <TapIndicator active={tapSat} progress={(stepLocalSec - 2.2) / 2.0} arrowFrom="top" />}
                      {idx === 3 && <TapIndicator active={tapDark} progress={(stepLocalSec - 5.5) / 2.0} arrowFrom="top" />}
                    </span>
                  ))}
                </div>

                {/* Fit All + Fullscreen */}
                <div style={{ position: "absolute", top: 12, right: 12, zIndex: 5, display: "flex", gap: 6 }}>
                  <div style={{ backgroundColor: BRAND.white, padding: "4px 10px", borderRadius: 7, fontSize: 10, fontWeight: 700, color: BRAND.slate700, display: "flex", alignItems: "center", gap: 5 }}>
                    <MaximizeIcon size={11} color={BRAND.slate700} />
                    <span>Fit All</span>
                  </div>
                </div>

                {/* Green Teardrop Pin with TA Avatar (matches Images 1–4) */}
                <div
                  style={{
                    position: "absolute",
                    left: isZoomedMember ? "46%" : "53%",
                    top: isZoomedMember ? "42%" : "36%",
                    zIndex: 4,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50% 50% 50% 0",
                      transform: "rotate(-45deg)",
                      backgroundColor: "#22C55E",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 6px 14px rgba(34,197,94,0.45)",
                    }}
                  >
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 99,
                        backgroundColor: BRAND.white,
                        transform: "rotate(45deg)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 9,
                        fontWeight: 800,
                        color: BRAND.slate700,
                      }}
                    >
                      TA
                    </div>
                  </div>
                </div>

                {/* Scale Bar & Zoom Controls */}
                <div style={{ position: "absolute", left: 12, bottom: 10, backgroundColor: "rgba(255,255,255,0.85)", padding: "2px 8px", borderRadius: 4, fontSize: 9, fontWeight: 700, color: BRAND.slate700 }}>
                  {isZoomedMember ? "100 m" : "200 km"}
                </div>
                <div style={{ position: "absolute", right: 12, bottom: 10, backgroundColor: BRAND.white, borderRadius: 6, padding: "4px 7px", fontSize: 11, fontWeight: 800, color: BRAND.slate700, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                  <span>+</span>
                  <span>−</span>
                </div>
              </div>

              {/* Right Panel: All Districts Locations OR Selected Team Member (Image 4) */}
              <div
                style={{
                  width: 220,
                  backgroundColor: BRAND.white,
                  border: activeStepIdx === 3 ? "2px solid #EF4444" : `1px solid ${BRAND.slate200}`,
                  borderRadius: 12,
                  padding: 12,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                {!isZoomedMember ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: BRAND.slate900 }}>All Districts Locations</div>
                    <div style={{ padding: "5px 8px", borderRadius: 6, border: `1px solid ${BRAND.slate200}`, fontSize: 10, color: BRAND.slate500 }}>
                      Search team member...
                    </div>
                    {[
                      { initials: "TA", name: "Test Account", sub: "Online • Legazpi, Albay", online: true },
                      { initials: "AM", name: "Archival Mejia Chavez", sub: "No location available", online: false },
                      { initials: "AD", name: "Audubon Obligado Jr.", sub: "No location available", online: false },
                      { initials: "AA", name: "Azaleah Ann Edonga", sub: "No location available", online: false },
                      { initials: "BP", name: "Bryan Pascual Camus", sub: "No location available", online: false },
                    ].map((m, idx) => (
                      <div
                        key={m.name}
                        style={{
                          position: "relative",
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          padding: "5px 4px",
                          borderBottom: `1px solid ${BRAND.surface}`,
                        }}
                      >
                        <div
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: 99,
                            border: `1.5px solid ${m.online ? "#22C55E" : BRAND.blue}`,
                            color: m.online ? "#16A34A" : BRAND.blue,
                            fontSize: 9,
                            fontWeight: 800,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {m.initials}
                        </div>
                        <div>
                          <div style={{ fontSize: 10, fontWeight: 700, color: BRAND.slate900 }}>{m.name}</div>
                          <div style={{ fontSize: 8, color: m.online ? "#16A34A" : BRAND.slate500 }}>{m.sub}</div>
                        </div>
                        {idx === 0 && <TapIndicator active={tapMember} progress={(stepLocalSec - 2.2) / 2.0} arrowFrom="top" />}
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Selected Member Detail (Image 4) */
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: BRAND.slate900 }}>← Test Account</div>
                    <div style={{ padding: 10, borderRadius: 10, border: `1px solid ${BRAND.slate200}`, backgroundColor: BRAND.surface }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                        <span style={{ width: 8, height: 8, borderRadius: 99, backgroundColor: "#22C55E" }} />
                        <span style={{ fontSize: 10, fontWeight: 800, color: "#16A34A" }}>CURRENT</span>
                        <span style={{ fontSize: 10, color: BRAND.slate500, fontWeight: 600 }}>9:25 AM</span>
                      </div>
                      <div style={{ fontSize: 10, color: BRAND.slate700, lineHeight: 1.35 }}>
                        Rizal Avenue, Cabugao, Legazpi, Albay
                      </div>
                    </div>
                  </div>
                )}

                <div style={{ display: "flex", gap: 12, fontSize: 9, fontWeight: 700, paddingTop: 8, borderTop: `1px solid ${BRAND.slate200}` }}>
                  <span style={{ color: "#16A34A", display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: "#22C55E" }} /> Online 1
                  </span>
                  <span style={{ color: BRAND.slate700, display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: "#FACC15" }} /> Inactive 50
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
};
