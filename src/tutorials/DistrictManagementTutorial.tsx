import React from "react";
import { BRAND } from "../theme";
import { StandardStepItem, TapIndicator, TutorialShell } from "./TutorialShell";

const STEPS: StandardStepItem[] = [
  {
    badge: "Districts",
    title: "1. View & Manage Districts",
    detail:
      "Open District Management in the left sidebar to view all Zyre regional districts, assigned DSMs, and active PSR headcounts.",
    highlights: [
      "Regional district overview cards",
      "Assigned DSM per district",
      "Active territory & PSR counts",
    ],
    mascotMood: "happy",
    mascotPos: { x: 860, y: 315, dir: "right" },
  },
  {
    badge: "Territories",
    title: "2. Configure Territories",
    detail:
      "Switch to Territories inside District Management to create or update territory codes and assign provinces or cities.",
    highlights: [
      "Create & edit territory codes",
      "Assign municipalities & areas",
      "Maps cleanly to client masterlists",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 595, y: 580, dir: "right" },
  },
  {
    badge: "Assignments",
    title: "3. Assign PSRs & Managers",
    detail:
      "Open Team Assignments to link PSRs to their territories and District Sales Managers for accurate approvals and reporting.",
    highlights: [
      "Assign PSRs to territories",
      "Link DSM approval chains",
      "Powers Live Tracking & Reports",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 595, y: 610, dir: "right" },
  },
  {
    badge: "Create / Edit",
    title: "4. Add or Update District Setup",
    detail:
      "Click Add District or Edit on any row to keep your sales organization structure up to date.",
    highlights: [
      "Click + Add District or Edit",
      "Instant sync across ZyreMS",
      "Clean territory coverage ✓",
    ],
    mascotMood: "celebrate",
    mascotPos: { x: 1450, y: 235, dir: "right" },
  },
];

export const DistrictManagementTutorial: React.FC = () => {
  return (
    <TutorialShell
      title="How to Use District Management"
      browserTitle="ZyreMS — District Management"
      browserUrl="app.zyrems.com/district-management"
      activeNav="District Management"
      subNavItems={["Districts", "Territories", "Team Assignments"]}
      activeSubNavIdx={0}
      audioFolder="district-management"
      steps={STEPS}
      renderContent={({ activeStepIdx, stepLocalSec }) => {
        const titles = ["Districts", "Territories", "Team Assignments", "Districts"];
        const tapAdd = activeStepIdx === 3 && stepLocalSec >= 2.5 && stepLocalSec < 6.0;

        return (
          <div style={{ flex: 1, padding: "18px 22px", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: BRAND.slate900 }}>{titles[activeStepIdx]}</div>
              <div style={{ position: "relative", padding: "7px 14px", borderRadius: 8, backgroundColor: BRAND.blue, color: BRAND.white, fontSize: 11, fontWeight: 700 }}>
                + Add {activeStepIdx === 1 ? "Territory" : "District"}
                <TapIndicator active={tapAdd} progress={(stepLocalSec - 2.5) / 2.5} arrowFrom="bottom" />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[
                { label: "TOTAL DISTRICTS", val: "12", color: BRAND.navy },
                { label: "ACTIVE TERRITORIES", val: "54", color: BRAND.emerald },
                { label: "ASSIGNED PSRS", val: "74", color: BRAND.blue },
              ].map((c) => (
                <div key={c.label} style={{ backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, borderRadius: 12, padding: "12px 14px" }}>
                  <div style={{ fontSize: 9, fontWeight: 800, color: BRAND.navy }}>{c.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: c.color, marginTop: 4 }}>{c.val}</div>
                </div>
              ))}
            </div>

            <div style={{ backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, borderRadius: 12, overflow: "hidden", flex: 1 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1.2fr 1fr 1fr", padding: "9px 12px", backgroundColor: BRAND.surface, borderBottom: `1px solid ${BRAND.slate200}`, fontSize: 9, fontWeight: 800, color: BRAND.slate500 }}>
                <span>DISTRICT</span>
                <span>ASSIGNED DSM</span>
                <span>TERRITORIES</span>
                <span>PSRS</span>
              </div>
              {[
                { dist: "BICOL", dsm: "Archival Mejia Chavez", terr: "6 Territories", psr: "8 PSRs" },
                { dist: "WESTERN VISAYAS", dsm: "Charlie Engig Pansoy", terr: "8 Territories", psr: "10 PSRs" },
                { dist: "CENTRAL GMA", dsm: "Audubon Obligado Jr.", terr: "10 Territories", psr: "12 PSRs" },
              ].map((r) => (
                <div key={r.dist} style={{ display: "grid", gridTemplateColumns: "1.2fr 1.2fr 1fr 1fr", padding: "11px 12px", borderBottom: `1px solid ${BRAND.surface}`, fontSize: 11, alignItems: "center" }}>
                  <span style={{ fontWeight: 700 }}>{r.dist}</span>
                  <span>{r.dsm}</span>
                  <span style={{ color: BRAND.slate500 }}>{r.terr}</span>
                  <span style={{ color: BRAND.emerald, fontWeight: 700 }}>{r.psr}</span>
                </div>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
};
