import React from "react";
import { EyeIcon } from "../components/Icons";
import { BRAND } from "../theme";
import { StandardStepItem, TapIndicator, TutorialShell } from "./TutorialShell";

const STEPS: StandardStepItem[] = [
  {
    badge: "Overview",
    title: "1. Vehicle Mileage Summary",
    detail:
      "Open Vehicle Mileage in the left sidebar to track Total Distance Covered, Odometer Checkpoints, and Form 2021-04 readiness.",
    highlights: [
      "Total kilometers logged",
      "Auto-calculated trip distances",
      "Feeds Vehicle Mileage Form 2021-04",
    ],
    mascotMood: "happy",
    mascotPos: { x: 860, y: 315, dir: "right" },
  },
  {
    badge: "Odometer Proof",
    title: "2. Inspect Odometer Readings",
    detail:
      "Click the blue Eye icon on any mileage entry to verify the dashboard odometer photo, previous reading, current reading, and distance.",
    highlights: [
      "Dashboard photo proof per trip",
      "Previous vs Current km check",
      "GPS & timestamp watermarked",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 840, y: 500, dir: "right" },
  },
  {
    badge: "Filter Logs",
    title: "3. Filter by PSR, Vehicle & Date",
    detail:
      "Use Search and Filters to review mileage logs by District, PSR, or Date Range before monthly reimbursement approval.",
    highlights: [
      "Filter by District & PSR",
      "Select monthly billing period",
      "Spot anomalies quickly",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 960, y: 390, dir: "right" },
  },
  {
    badge: "Export Form",
    title: "4. Export Form 2021-04 Report",
    detail:
      "Add new odometer readings via Quick Proof, then export verified logs directly to Form 2021-04 PDF or Excel in Reports.",
    highlights: [
      "Log odometer in Quick Proof",
      "Export Form 2021-04 PDF / Excel",
      "Accurate fuel & mileage audit ✓",
    ],
    mascotMood: "celebrate",
    mascotPos: { x: 1450, y: 235, dir: "right" },
  },
];

export const VehicleMileageTutorial: React.FC = () => {
  return (
    <TutorialShell
      title="How to Track Vehicle Mileage"
      browserTitle="ZyreMS — Vehicle Mileage"
      browserUrl="app.zyrems.com/vehicle-mileage"
      activeNav="Vehicle Mileage"
      audioFolder="vehicle-mileage"
      steps={STEPS}
      renderContent={({ activeStepIdx, stepLocalSec }) => {
        const tapEye = activeStepIdx === 1 && stepLocalSec >= 2.5 && stepLocalSec < 6.0;

        return (
          <div style={{ flex: 1, padding: "18px 22px", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: BRAND.slate900 }}>Vehicle Mileage</div>
              <div style={{ padding: "7px 14px", borderRadius: 8, backgroundColor: BRAND.navy, color: BRAND.white, fontSize: 11, fontWeight: 700 }}>
                + Log Odometer
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[
                { label: "TOTAL DISTANCE (THIS MONTH)", val: "1,482 km", color: BRAND.navy },
                { label: "TOTAL CHECKPOINTS", val: "64", color: BRAND.emerald },
                { label: "AVG DAILY DISTANCE", val: "58 km", color: BRAND.blue },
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
                <span>PREVIOUS</span>
                <span>CURRENT</span>
                <span>DISTANCE</span>
                <span>DATE</span>
              </div>
              {[
                { name: "Azaleah Ann Edonga", prev: "42,110 km", curr: "42,168 km", dist: "+58 km", date: "Dec 23, 2026" },
                { name: "Jeff Silverio Lee", prev: "18,400 km", curr: "18,445 km", dist: "+45 km", date: "Dec 23, 2026" },
                { name: "Ricardo Angeles Jr", prev: "31,205 km", curr: "31,270 km", dist: "+65 km", date: "Dec 22, 2026" },
              ].map((r, idx) => (
                <div key={r.name} style={{ display: "grid", gridTemplateColumns: "54px 1.2fr 1fr 1fr 1fr 1fr", padding: "11px 12px", borderBottom: `1px solid ${BRAND.surface}`, fontSize: 11, alignItems: "center" }}>
                  <div style={{ position: "relative", width: 22, height: 22, borderRadius: 5, backgroundColor: BRAND.blue, color: BRAND.white, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <EyeIcon size={12} color={BRAND.white} />
                    {idx === 0 && <TapIndicator active={tapEye} progress={(stepLocalSec - 2.5) / 2.5} arrowFrom="top" />}
                  </div>
                  <span style={{ fontWeight: 700 }}>{r.name}</span>
                  <span style={{ color: BRAND.slate500 }}>{r.prev}</span>
                  <span style={{ fontWeight: 600 }}>{r.curr}</span>
                  <span style={{ color: BRAND.emerald, fontWeight: 800 }}>{r.dist}</span>
                  <span style={{ color: BRAND.slate500 }}>{r.date}</span>
                </div>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
};
