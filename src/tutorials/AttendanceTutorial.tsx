import React from "react";
import { EyeIcon } from "../components/Icons";
import { BRAND } from "../theme";
import { StandardStepItem, TapIndicator, TutorialShell } from "./TutorialShell";

const STEPS: StandardStepItem[] = [
  {
    badge: "Overview",
    title: "1. Attendance Summary Cards",
    detail:
      "Open Attendance in the left sidebar to monitor Total Records, Time In Today, Time Out Today, and Late or Missing logs.",
    highlights: [
      "Daily Time In & Time Out counts",
      "Real-time selfie & GPS logs",
      "Feeds monthly attendance reports",
    ],
    mascotMood: "happy",
    mascotPos: { x: 860, y: 315, dir: "right" },
  },
  {
    badge: "Filter",
    title: "2. Filter by District, PSR & Date",
    detail:
      "Use Search and Filters to narrow attendance records by District, Team Member, or Date Range.",
    highlights: [
      "Search by PSR or DSM name",
      "Filter by District & Date",
      "Customize visible Columns",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 950, y: 390, dir: "right" },
  },
  {
    badge: "Verify Proof",
    title: "3. View Selfie & GPS Location",
    detail:
      "Click the blue Eye icon on any row to inspect the watermarked selfie, exact timestamp, and GPS coordinates.",
    highlights: [
      "Watermarked date & time proof",
      "Exact GPS location check",
      "Linked to Proof Authentication",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 840, y: 500, dir: "right" },
  },
  {
    badge: "Log Attendance",
    title: "4. Add Attendance via Quick Proof",
    detail:
      "Need to log Time In or Time Out? Click Add Attendance or use Quick Proof on web or mobile—it auto-detects Time In or Time Out.",
    highlights: [
      "Auto-detects Time In / Time Out",
      "Works offline in mobile app",
      "Syncs automatically ✓",
    ],
    mascotMood: "celebrate",
    mascotPos: { x: 1450, y: 235, dir: "right" },
  },
];

export const AttendanceTutorial: React.FC = () => {
  return (
    <TutorialShell
      title="How to Use Attendance"
      browserTitle="ZyreMS — Attendance"
      browserUrl="app.zyrems.com/attendance"
      activeNav="Attendance"
      audioFolder="attendance"
      steps={STEPS}
      renderContent={({ activeStepIdx, stepLocalSec }) => {
        const tapEye = activeStepIdx === 2 && stepLocalSec >= 2.5 && stepLocalSec < 6.0;
        const tapAdd = activeStepIdx === 3 && stepLocalSec >= 2.5 && stepLocalSec < 6.0;

        return (
          <div style={{ flex: 1, padding: "18px 22px", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: BRAND.slate900 }}>Attendance</div>
              <div style={{ position: "relative", padding: "7px 14px", borderRadius: 8, backgroundColor: BRAND.blue, color: BRAND.white, fontSize: 11, fontWeight: 700 }}>
                + Add Attendance
                <TapIndicator active={tapAdd} progress={(stepLocalSec - 2.5) / 2.5} arrowFrom="bottom" />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[
                { label: "TIME IN TODAY", val: "48", color: BRAND.emerald },
                { label: "TIME OUT TODAY", val: "42", color: BRAND.navy },
                { label: "PENDING / MISSING", val: "3", color: BRAND.amber },
              ].map((c) => (
                <div key={c.label} style={{ backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, borderRadius: 12, padding: "12px 14px" }}>
                  <div style={{ fontSize: 9, fontWeight: 800, color: BRAND.navy }}>{c.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: c.color, marginTop: 4 }}>{c.val}</div>
                </div>
              ))}
            </div>

            <div style={{ backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, borderRadius: 12, overflow: "hidden", flex: 1 }}>
              <div style={{ display: "grid", gridTemplateColumns: "54px 1.2fr 1fr 1fr 1fr 1fr", padding: "9px 12px", backgroundColor: BRAND.surface, borderBottom: `1px solid ${BRAND.slate200}`, fontSize: 9, fontWeight: 800, color: BRAND.slate500 }}>
                <span>ACTION</span>
                <span>TEAM MEMBER</span>
                <span>TYPE</span>
                <span>TIME</span>
                <span>LOCATION</span>
                <span>STATUS</span>
              </div>
              {[
                { name: "Azaleah Ann Edonga", type: "Time In", time: "08:02 AM", loc: "Daraga, Albay", status: "Verified" },
                { name: "Jeff Silverio Lee", type: "Time In", time: "08:15 AM", loc: "Iloilo City", status: "Verified" },
                { name: "Phoebe Marquez", type: "Time Out", time: "05:18 PM", loc: "Davao City", status: "Verified" },
              ].map((r, idx) => (
                <div key={r.name} style={{ display: "grid", gridTemplateColumns: "54px 1.2fr 1fr 1fr 1fr 1fr", padding: "11px 12px", borderBottom: `1px solid ${BRAND.surface}`, fontSize: 11, alignItems: "center" }}>
                  <div style={{ position: "relative", width: 22, height: 22, borderRadius: 5, backgroundColor: BRAND.blue, color: BRAND.white, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <EyeIcon size={12} color={BRAND.white} />
                    {idx === 0 && <TapIndicator active={tapEye} progress={(stepLocalSec - 2.5) / 2.5} arrowFrom="top" />}
                  </div>
                  <span style={{ fontWeight: 700 }}>{r.name}</span>
                  <span style={{ fontWeight: 600, color: BRAND.navy }}>{r.type}</span>
                  <span>{r.time}</span>
                  <span style={{ color: BRAND.slate500 }}>{r.loc}</span>
                  <span style={{ color: BRAND.emerald, fontWeight: 700 }}>{r.status}</span>
                </div>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
};
