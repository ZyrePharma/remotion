import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CalendarIcon, CameraIcon } from "../components/Icons";
import { BRAND } from "../theme";
import { MascotKeyframe, StandardStepItem, TapIndicator, TutorialShell } from "./TutorialShell";

const STEPS: StandardStepItem[] = [
  {
    badge: "KPI Overview",
    title: "1. Sales, Effectiveness & Clients KPIs",
    detail:
      "At the top of Dashboard, filter by Period and monitor Sales, Collection, Outstanding AR, Sales Force Effectiveness, and Total Clients.",
    highlights: [
      "Sales, Collection, AR & Rate",
      "Call Reach, Concentration & Volume",
      "Total Doctors & Trade Outlets",
    ],
    mascotMood: "happy",
    mascotPos: { x: 840, y: 315, dir: "right" },
  },
  {
    badge: "Client Breakdown",
    title: "2. Client Analytics Donut Charts",
    detail:
      "Scroll down to inspect Doctor Specialties, Account Type (Private vs Government), Doctor Positions, and Call Frequency.",
    highlights: [
      "Doctor Specialties & Account Type",
      "Resident vs Consultant Positions",
      "Call Frequency (2x, 3x) breakdown",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 840, y: 315, dir: "right" },
  },
  {
    badge: "Appointments & Sales",
    title: "3. Today's Appointments & Top Products",
    detail:
      "Check Today's Appointments or click Create Itinerary to plan your route, and view Top Products Sold for the month.",
    highlights: [
      "Today's Appointments & Search",
      "Click + Create Itinerary anytime",
      "Top Products Sold by qty delivered",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 850, y: 390, dir: "right" },
  },
  {
    badge: "Visit & Financial Charts",
    title: "4. Visits & Financial Overview Charts",
    detail:
      "Below Today's Appointments, view Doctor, Trade Outlets & Incidental Calls, Visit Distribution, Sales, Collection & Receivables, and Financial Mix.",
    highlights: [
      "Daily visits bar chart & Visit Distribution",
      "Sales, Collection & Receivables trend",
      "Financial Mix breakdown",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 840, y: 330, dir: "right" },
  },
  {
    badge: "Activity & Quick Proof",
    title: "5. Recent Activity & Add Proof",
    detail:
      "At the bottom, review your Recent activity timeline of Time In and Client Visits, or click the floating Add Proof button anytime.",
    highlights: [
      "Time In & Client Visit timeline",
      "Locations & relative timestamps",
      "Floating Add Proof button ✓",
    ],
    mascotMood: "celebrate",
    mascotPos: { x: 1460, y: 740, dir: "down-right" },
  },
];

// Sub-step mascot keyframes synced to exact section coordinates & voiceover phrases
const MASCOT_KEYFRAMES: MascotKeyframe[] = [
  // Step 1 (0–10s, scrollY=0): Period -> Sales & Collection -> Effectiveness -> Clients
  { timeSec: 0.0, x: 1560, y: 258, dir: "right" },
  { timeSec: 2.2, x: 1560, y: 258, dir: "right" },
  { timeSec: 2.7, x: 844, y: 343, dir: "right" },
  { timeSec: 5.2, x: 844, y: 343, dir: "right" },
  { timeSec: 5.7, x: 844, y: 460, dir: "right" },
  { timeSec: 7.7, x: 844, y: 460, dir: "right" },
  { timeSec: 8.2, x: 844, y: 578, dir: "right" },
  { timeSec: 9.8, x: 844, y: 578, dir: "right" },

  // Step 2 (10–20s, scrollY=-402): 4 Client Donut Charts left-to-right
  { timeSec: 10.6, x: 844, y: 323, dir: "right" },
  { timeSec: 12.8, x: 844, y: 323, dir: "right" },
  { timeSec: 13.3, x: 1053, y: 323, dir: "right" },
  { timeSec: 15.2, x: 1053, y: 323, dir: "right" },
  { timeSec: 15.7, x: 1262, y: 323, dir: "right" },
  { timeSec: 17.5, x: 1262, y: 323, dir: "right" },
  { timeSec: 18.0, x: 1471, y: 323, dir: "right" },
  { timeSec: 19.8, x: 1471, y: 323, dir: "right" },

  // Step 3 (20–30s, scrollY=-582): Today's Appointments -> Top Products Sold
  { timeSec: 20.6, x: 844, y: 337, dir: "right" },
  { timeSec: 25.8, x: 844, y: 337, dir: "right" },
  { timeSec: 26.4, x: 1263, y: 337, dir: "right" },
  { timeSec: 29.8, x: 1263, y: 337, dir: "right" },

  // Step 4 (30–40s, scrollY=-790): Visits & Visit Distribution -> Sales, Collection & Receivables
  { timeSec: 30.6, x: 844, y: 337, dir: "right" },
  { timeSec: 34.4, x: 844, y: 337, dir: "right" },
  { timeSec: 35.0, x: 844, y: 520, dir: "right" },
  { timeSec: 39.8, x: 844, y: 520, dir: "right" },

  // Step 5 (40–50s, scrollY=-1156): Recent activity -> Floating Add Proof
  { timeSec: 40.6, x: 844, y: 352, dir: "right" },
  { timeSec: 45.2, x: 844, y: 352, dir: "right" },
  { timeSec: 45.8, x: 1580, y: 760, dir: "down-right" },
  { timeSec: 50.0, x: 1580, y: 760, dir: "down-right" },
];

const redHighlightStyle = (active: boolean): React.CSSProperties =>
  active
    ? {
        border: "2.5px solid #EF4444",
        boxShadow: "0 0 0 4px rgba(239, 68, 68, 0.18)",
        borderRadius: 12,
      }
    : {};

export const DashboardTutorial: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  // Smoothly scroll the dashboard down at each step transition
  const scrollY = interpolate(
    timeSec,
    [0, 9.2, 10.6, 19.2, 20.6, 29.2, 30.6, 39.2, 40.6, 50],
    [0, 0, -402, -402, -582, -582, -790, -790, -1156, -1156],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  // Synced red highlight flags matching exact voiceover phrases
  const hlPeriod = timeSec >= 0.0 && timeSec < 2.5;
  const hlSalesKpi = timeSec >= 2.5 && timeSec < 5.5;
  const hlEffectiveness = timeSec >= 5.5 && timeSec < 8.0;
  const hlClientsKpi = timeSec >= 8.0 && timeSec < 10.0;

  const hlDonut0 = timeSec >= 10.3 && timeSec < 13.0;
  const hlDonut1 = timeSec >= 13.0 && timeSec < 15.5;
  const hlDonut2 = timeSec >= 15.5 && timeSec < 17.8;
  const hlDonut3 = timeSec >= 17.8 && timeSec < 20.0;

  const hlAppointments = timeSec >= 20.3 && timeSec < 26.0;
  const hlTopProducts = timeSec >= 26.0 && timeSec < 30.0;

  const hlVisitsChart = timeSec >= 30.3 && timeSec < 34.7;
  const hlFinancialChart = timeSec >= 34.7 && timeSec < 40.0;

  const hlRecentActivity = timeSec >= 40.3 && timeSec < 45.5;
  const hlAddProof = timeSec >= 45.5 && timeSec <= 50.0;

  return (
    <TutorialShell
      title="How to Use the Dashboard"
      browserTitle="ZyreMS — Dashboard"
      browserUrl="app.zyrems.com/dashboard"
      activeNav="Dashboard"
      audioFolder="dashboard"
      steps={STEPS}
      mascotKeyframes={MASCOT_KEYFRAMES}
      renderContent={({ activeStepIdx, stepLocalSec }) => {
        const tapItinerary = activeStepIdx === 2 && stepLocalSec >= 3.0 && stepLocalSec < 5.8;
        const tapProof = activeStepIdx === 4 && stepLocalSec >= 6.0 && stepLocalSec < 9.2;

        return (
          <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
            {/* Scrollable Dashboard Canvas */}
            <div
              style={{
                padding: "18px 22px 80px",
                display: "flex",
                flexDirection: "column",
                gap: 18,
                translate: `0px ${scrollY}px`,
              }}
            >
              {/* Section 1: Greeting + Period Filter + KPIs */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: BRAND.slate900 }}>
                    Good morning, <span style={{ color: BRAND.blue }}>Test Account</span>
                  </div>
                  <div style={{ fontSize: 10, color: BRAND.slate500 }}>Wednesday, December 23, 2026 • Territory: BICOL1</div>
                </div>
                <div
                  style={{
                    padding: "5px 10px",
                    borderRadius: 7,
                    backgroundColor: BRAND.white,
                    border: hlPeriod ? "2.5px solid #EF4444" : `1px solid ${BRAND.slate200}`,
                    boxShadow: hlPeriod ? "0 0 0 4px rgba(239, 68, 68, 0.18)" : "none",
                    fontSize: 10,
                    fontWeight: 600,
                    color: BRAND.slate700,
                  }}
                >
                  Period: This Month ⌄
                </div>
              </div>

              <div style={{ padding: 6, ...redHighlightStyle(hlSalesKpi) }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: hlSalesKpi ? "#DC2626" : BRAND.slate500, marginBottom: 6 }}>
                  SALES &amp; COLLECTION
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10 }}>
                  {[
                    { label: "SALES", val: "₱0.00", color: BRAND.navy },
                    { label: "COLLECTION", val: "₱0.00", color: BRAND.emerald },
                    { label: "OUTSTANDING AR", val: "₱0.00", color: BRAND.amber },
                    { label: "COLLECTION RATE", val: "0%", color: BRAND.blue },
                  ].map((c) => (
                    <div key={c.label} style={{ backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, borderRadius: 10, padding: "10px 12px" }}>
                      <div style={{ fontSize: 9, fontWeight: 800, color: BRAND.navy }}>{c.label}</div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: c.color, marginTop: 4 }}>{c.val}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ padding: 6, ...redHighlightStyle(hlEffectiveness) }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: hlEffectiveness ? "#DC2626" : BRAND.slate500, marginBottom: 6 }}>
                  SALES FORCE EFFECTIVENESS
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10 }}>
                  {[
                    { label: "CALL REACH", val: "8.7%", color: "#0284C7", pct: "12%" },
                    { label: "CALL CONCENTRATION", val: "0.0%", color: "#9333EA", pct: "0%" },
                    { label: "CALL VOLUME", val: "5.9%", color: BRAND.rose, pct: "8%" },
                    { label: "ACTUAL VS TARGET", val: "2 / 34 calls", color: "#7C3AED", pct: "6%" },
                  ].map((c) => (
                    <div key={c.label} style={{ backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, borderRadius: 10, padding: "10px 12px" }}>
                      <div style={{ fontSize: 9, fontWeight: 800, color: BRAND.navy }}>{c.label}</div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: c.color, marginTop: 4 }}>{c.val}</div>
                      <div style={{ height: 4, borderRadius: 99, backgroundColor: BRAND.surface, marginTop: 6 }}>
                        <div style={{ width: c.pct, height: "100%", borderRadius: 99, backgroundColor: c.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ padding: 6, ...redHighlightStyle(hlClientsKpi) }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: hlClientsKpi ? "#DC2626" : BRAND.slate500, marginBottom: 6 }}>
                  CLIENTS
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                  {[
                    { label: "TOTAL CLIENTS", val: "23", color: BRAND.navy },
                    { label: "DOCTOR CLIENTS", val: "23", color: BRAND.emerald },
                    { label: "TRADE OUTLETS", val: "0", color: BRAND.amber },
                  ].map((c) => (
                    <div key={c.label} style={{ backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, borderRadius: 10, padding: "10px 12px" }}>
                      <div style={{ fontSize: 9, fontWeight: 800, color: BRAND.navy }}>{c.label}</div>
                      <div style={{ fontSize: 18, fontWeight: 800, color: c.color, marginTop: 4 }}>{c.val}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 2: 4 Client Analytics Donut Cards */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10 }}>
                {[
                  { title: "Doctor Specialties", sub: "Unspecified 91% • Pulmonary 5%", hl: hlDonut0 },
                  { title: "Account Type", sub: "Private 65% • Gov 30%", hl: hlDonut1 },
                  { title: "Doctor Positions", sub: "Resident 61% • Consultant 39%", hl: hlDonut2 },
                  { title: "Call Frequency", sub: "2x 48% • 3x 17%", hl: hlDonut3 },
                ].map((d) => (
                  <div
                    key={d.title}
                    style={{
                      backgroundColor: BRAND.white,
                      border: d.hl ? "2.5px solid #EF4444" : `1px solid ${BRAND.slate200}`,
                      boxShadow: d.hl ? "0 0 0 4px rgba(239, 68, 68, 0.18)" : "none",
                      borderRadius: 12,
                      padding: 12,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <div style={{ fontSize: 10, fontWeight: 800, color: d.hl ? "#DC2626" : BRAND.slate900, alignSelf: "flex-start" }}>{d.title}</div>
                    <div style={{ width: 68, height: 68, borderRadius: 99, border: "10px solid #0F766E", borderLeftColor: "#D97706", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontSize: 12, fontWeight: 800, color: BRAND.slate900 }}>23</span>
                      <span style={{ fontSize: 8, color: BRAND.slate500 }}>Clients</span>
                    </div>
                    <div style={{ fontSize: 8, color: BRAND.slate500, textAlign: "center" }}>{d.sub}</div>
                  </div>
                ))}
              </div>

              {/* Section 3: Today's Appointments & Top Products Sold */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div
                  style={{
                    backgroundColor: BRAND.white,
                    border: hlAppointments ? "2.5px solid #EF4444" : `1px solid ${BRAND.slate200}`,
                    boxShadow: hlAppointments ? "0 0 0 4px rgba(239, 68, 68, 0.18)" : "none",
                    borderRadius: 12,
                    padding: 14,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 12, fontWeight: 800, color: hlAppointments ? "#DC2626" : BRAND.slate900, display: "flex", alignItems: "center", gap: 6 }}>
                      <CalendarIcon size={13} color={BRAND.blue} />
                      <span>Today&apos;s Appointments</span>
                    </span>
                    <span style={{ padding: "4px 8px", borderRadius: 6, backgroundColor: BRAND.navy, color: BRAND.white, fontSize: 9, fontWeight: 700 }}>
                      CREATE ITINERARY
                    </span>
                  </div>
                  <div style={{ border: `1px dashed ${BRAND.slate200}`, borderRadius: 10, padding: 18, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: BRAND.slate900 }}>No Appointments for December 23</div>
                    <div style={{ fontSize: 9, color: BRAND.slate500 }}>Plan your route by adding appointments.</div>
                    <div style={{ position: "relative", padding: "6px 12px", borderRadius: 7, backgroundColor: BRAND.blue, color: BRAND.white, fontSize: 10, fontWeight: 700, marginTop: 4 }}>
                      + Create Itinerary
                      <TapIndicator active={tapItinerary} progress={(stepLocalSec - 3.0) / 2.5} arrowFrom="top" />
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: BRAND.white,
                    border: hlTopProducts ? "2.5px solid #EF4444" : `1px solid ${BRAND.slate200}`,
                    boxShadow: hlTopProducts ? "0 0 0 4px rgba(239, 68, 68, 0.18)" : "none",
                    borderRadius: 12,
                    padding: 14,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: hlTopProducts ? "#DC2626" : BRAND.slate900 }}>Top Products Sold</div>
                    <div style={{ fontSize: 9, color: BRAND.slate500 }}>By qty delivered • This Month</div>
                  </div>
                  <div style={{ textAlign: "center", fontSize: 10, color: BRAND.slate500, padding: "28px 0" }}>No product sales</div>
                </div>
              </div>

              {/* Section 4: Visits Bar Chart + Visit Distribution Donut + Sales/Collection/Receivables */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.8fr 1fr",
                  gap: 12,
                  backgroundColor: BRAND.white,
                  border: hlVisitsChart ? "2.5px solid #EF4444" : `1px solid ${BRAND.slate200}`,
                  boxShadow: hlVisitsChart ? "0 0 0 4px rgba(239, 68, 68, 0.18)" : "none",
                  borderRadius: 12,
                  padding: 14,
                }}
              >
                <div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: hlVisitsChart ? "#DC2626" : BRAND.slate900 }}>
                    Doctor, Trade Outlets &amp; Incidental Calls
                  </div>
                  <div style={{ fontSize: 9, color: BRAND.slate500, marginBottom: 10 }}>Aggregate team visits for This Month</div>
                  <div style={{ height: 110, borderBottom: `1px solid ${BRAND.slate200}`, display: "flex", alignItems: "flex-end", gap: 12, paddingLeft: 16 }}>
                    <div style={{ width: 6, height: 92, backgroundColor: BRAND.emerald, borderRadius: 3 }} />
                    <div style={{ width: 6, height: 48, backgroundColor: BRAND.blue, borderRadius: 3 }} />
                    <div style={{ width: 6, height: 48, backgroundColor: BRAND.blue, borderRadius: 3 }} />
                  </div>
                  <div style={{ display: "flex", gap: 12, fontSize: 9, marginTop: 8, color: BRAND.slate700 }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <span style={{ width: 7, height: 7, borderRadius: 99, backgroundColor: BRAND.emerald }} /> Doctors
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <span style={{ width: 7, height: 7, borderRadius: 99, backgroundColor: BRAND.amber }} /> Trade Outlets
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <span style={{ width: 7, height: 7, borderRadius: 99, backgroundColor: BRAND.blue }} /> Incidental Calls
                    </span>
                  </div>
                </div>
                <div style={{ borderLeft: `1px solid ${BRAND.surface}`, paddingLeft: 12, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: hlVisitsChart ? "#DC2626" : BRAND.slate900, alignSelf: "flex-start" }}>
                    Visit Distribution
                  </div>
                  <div style={{ width: 88, height: 88, borderRadius: 99, border: "12px solid #2563EB", borderRightColor: "#10B981", borderBottomColor: "#10B981", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", margin: "8px 0" }}>
                    <span style={{ fontSize: 9, color: BRAND.slate500 }}>Visits</span>
                    <span style={{ fontSize: 14, fontWeight: 800, color: BRAND.slate900 }}>4</span>
                  </div>
                  <div style={{ fontSize: 9, color: BRAND.slate700 }}>Doctors: 2 • Incidental: 2</div>
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.8fr 1fr",
                  gap: 12,
                  backgroundColor: BRAND.white,
                  border: hlFinancialChart ? "2.5px solid #EF4444" : `1px solid ${BRAND.slate200}`,
                  boxShadow: hlFinancialChart ? "0 0 0 4px rgba(239, 68, 68, 0.18)" : "none",
                  borderRadius: 12,
                  padding: 14,
                }}
              >
                <div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: hlFinancialChart ? "#DC2626" : BRAND.slate900 }}>
                    Sales, Collection &amp; Receivables
                  </div>
                  <div style={{ fontSize: 9, color: BRAND.slate500, marginBottom: 14 }}>Financial overview for This Month</div>
                  <div style={{ height: 70, borderBottom: `2px solid ${BRAND.amber}`, display: "flex", alignItems: "flex-end", fontSize: 9, color: BRAND.slate500 }}>
                    Dec 01 — Dec 31
                  </div>
                </div>
                <div style={{ borderLeft: `1px solid ${BRAND.surface}`, paddingLeft: 12, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 800, color: hlFinancialChart ? "#DC2626" : BRAND.slate900 }}>Financial Mix</div>
                    <div style={{ fontSize: 9, color: BRAND.slate500 }}>Sales vs. Collection vs. AR</div>
                  </div>
                  <div style={{ fontSize: 10, color: BRAND.slate700, display: "flex", flexDirection: "column", gap: 4 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <span style={{ width: 7, height: 7, borderRadius: 99, backgroundColor: BRAND.blue }} /> Sales: ₱0.00
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <span style={{ width: 7, height: 7, borderRadius: 99, backgroundColor: BRAND.emerald }} /> Collections: ₱0.00
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <span style={{ width: 7, height: 7, borderRadius: 99, backgroundColor: BRAND.amber }} /> Receivables: ₱0.00
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 5: Recent Activity Timeline */}
              <div
                style={{
                  backgroundColor: BRAND.white,
                  border: hlRecentActivity ? "2.5px solid #EF4444" : `1px solid ${BRAND.slate200}`,
                  boxShadow: hlRecentActivity ? "0 0 0 4px rgba(239, 68, 68, 0.18)" : "none",
                  borderRadius: 12,
                  padding: 14,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: hlRecentActivity ? "#DC2626" : BRAND.slate900 }}>Recent activity</div>
                  <div style={{ fontSize: 9, color: BRAND.slate500 }}>Visits, fieldworks, calls and attendance</div>
                </div>
                {[
                  { title: "Time In", sub: "Rizal Avenue, Estanza, Legazpi, Albay", ago: "2mos ago", color: "#CCFBF1" },
                  { title: "Client Visit", sub: "Dr. Albert Cruz - Kimantong, Daraga, Albay", ago: "2mos ago", color: "#FEF3C7" },
                  { title: "Client Visit", sub: "Dr. Abbygale Lumanglas - Kimantong, Daraga, Albay", ago: "2mos ago", color: "#FEF3C7" },
                  { title: "Client Visit", sub: "Dr. Gerardo Pe - Kimantong, Daraga, Albay", ago: "3mos ago", color: "#FEF3C7" },
                ].map((a) => (
                  <div key={a.sub} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 10px", borderRadius: 8, border: `1px solid ${BRAND.surface}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 22, height: 22, borderRadius: 99, backgroundColor: a.color }} />
                      <div>
                        <div style={{ fontSize: 10, fontWeight: 700, color: BRAND.slate900 }}>{a.title}</div>
                        <div style={{ fontSize: 9, color: BRAND.slate500 }}>{a.sub}</div>
                      </div>
                    </div>
                    <span style={{ fontSize: 9, color: BRAND.slate500 }}>{a.ago}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Add Proof Button (stays pinned bottom-right while scrolling) */}
            <div
              style={{
                position: "absolute",
                right: 22,
                bottom: 18,
                padding: "9px 14px",
                borderRadius: 10,
                backgroundColor: BRAND.navy,
                color: BRAND.white,
                fontSize: 11,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 6,
                border: hlAddProof ? "2.5px solid #EF4444" : "none",
                boxShadow: hlAddProof ? "0 0 0 4px rgba(239, 68, 68, 0.28), 0 8px 20px rgba(24,77,121,0.3)" : "0 8px 20px rgba(24,77,121,0.3)",
              }}
            >
              <CameraIcon size={14} color={BRAND.white} />
              <span>Add Proof</span>
              <TapIndicator active={tapProof} progress={(stepLocalSec - 6.0) / 2.6} arrowFrom="top" />
            </div>
          </div>
        );
      }}
    />
  );
};
