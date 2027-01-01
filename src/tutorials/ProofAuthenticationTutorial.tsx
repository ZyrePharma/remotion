import React from "react";
import { EyeIcon, MaximizeIcon } from "../components/Icons";
import { BRAND } from "../theme";
import { StandardStepItem, TapIndicator, TutorialShell } from "./TutorialShell";

const STEPS: StandardStepItem[] = [
  {
    badge: "Selfie Proofs",
    title: "1. Proof Authentication Summary",
    detail:
      "Open Proof Authentication to monitor Potential Anomalies (Unreviewed), Falsified (Reviewed), and Valid (Reviewed) summary cards.",
    highlights: [
      "Potential Anomalies flagged by system",
      "Falsified & Valid reviewed counts",
      "Covers Selfie & Signature Proofs",
    ],
    mascotMood: "happy",
    mascotPos: { x: 860, y: 315, dir: "right" },
  },
  {
    badge: "Scan & Filter",
    title: "2. Scan Anomalies & Filter Records",
    detail:
      "Click Scan Anomalies at the top-right to run detection, or use Applied Filters (Review Status, Date Range) and Search to narrow down proofs.",
    highlights: [
      "Click Scan Anomalies to detect flags",
      "Filter by Review Status & Dates",
      "Sort by Risk (Critical, High, Medium)",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 1450, y: 235, dir: "right" },
  },
  {
    badge: "Review",
    title: "3. Inspect & Resolve Flagged Proofs",
    detail:
      "Click the blue Eye icon under ACTION on any row to inspect the captured selfie, GPS coordinates, and mark it Valid or Falsified.",
    highlights: [
      "Blue Eye icon opens proof details",
      "Compare Risk & Status badges",
      "Approve valid or flag falsified ✓",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 840, y: 500, dir: "right" },
  },
  {
    badge: "Signature Proofs",
    title: "4. Check Signature Proofs",
    detail:
      "Switch to Signature Proofs in the Proof Authentication accordion to verify client signatures against stored signature samples.",
    highlights: [
      "Sidebar: Signature Proofs",
      "Compare against client samples",
      "Prevent forged call signatures ✓",
    ],
    mascotMood: "celebrate",
    mascotPos: { x: 595, y: 500, dir: "right" },
  },
];

export const ProofAuthenticationTutorial: React.FC = () => {
  return (
    <TutorialShell
      title="How to Use Proof Authentication"
      browserTitle="ZyreMS — Proof Authentication"
      browserUrl="app.zyrems.com/proof-authentication"
      activeNav="Proof Authentication"
      subNavItems={["Selfie Proofs", "Signature Proofs"]}
      activeSubNavIdx={0}
      audioFolder="proof-authentication"
      steps={STEPS}
      renderContent={({ activeStepIdx, stepLocalSec }) => {
        const isSig = activeStepIdx === 3;
        const tapScan = activeStepIdx === 1 && stepLocalSec >= 2.5 && stepLocalSec < 6.0;
        const tapEye = activeStepIdx === 2 && stepLocalSec >= 2.5 && stepLocalSec < 6.0;

        return (
          <div style={{ flex: 1, padding: "18px 22px", display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 19, fontWeight: 800, color: BRAND.slate900 }}>
                {isSig ? "Signature Proofs Authentication" : "Selfie Proofs Authentication"}
              </div>
              <div
                style={{
                  position: "relative",
                  padding: "7px 14px",
                  borderRadius: 8,
                  backgroundColor: BRAND.navy,
                  color: BRAND.white,
                  fontSize: 11,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <MaximizeIcon size={12} color={BRAND.white} />
                <span>Scan Anomalies</span>
                <TapIndicator active={tapScan} progress={(stepLocalSec - 2.5) / 2.5} arrowFrom="bottom" />
              </div>
            </div>

            {/* 3 Summary Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[
                { label: "POTENTIAL ANOMALIES (UNREVIEWED)", val: isSig ? "2" : "7", color: BRAND.amber },
                { label: "FALSIFIED (REVIEWED)", val: "0", color: BRAND.rose },
                { label: "VALID (REVIEWED)", val: isSig ? "16" : "10", color: BRAND.emerald },
              ].map((c) => (
                <div
                  key={c.label}
                  style={{
                    backgroundColor: BRAND.white,
                    border: activeStepIdx === 0 ? `2px solid ${c.color}` : `1px solid ${BRAND.slate200}`,
                    borderRadius: 12,
                    padding: "12px 14px",
                  }}
                >
                  <div style={{ fontSize: 9, fontWeight: 800, color: BRAND.navy }}>{c.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: c.color, marginTop: 4 }}>{c.val}</div>
                </div>
              ))}
            </div>

            {/* Applied Filters */}
            <div style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 10 }}>
              <span style={{ color: BRAND.slate500, fontWeight: 600 }}>Applied Filters:</span>
              <span style={{ padding: "3px 8px", borderRadius: 99, backgroundColor: BRAND.ice, color: BRAND.blue, fontWeight: 700 }}>
                Review Status: All ×
              </span>
              <span style={{ padding: "3px 8px", borderRadius: 99, backgroundColor: BRAND.ice, color: BRAND.blue, fontWeight: 700 }}>
                Visits From: 01 Dec 2026 ×
              </span>
            </div>

            {/* Table */}
            <div style={{ backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, borderRadius: 12, overflow: "hidden", flex: 1 }}>
              <div style={{ display: "grid", gridTemplateColumns: "54px 70px 70px 64px 1.2fr 1fr 1fr", padding: "9px 12px", backgroundColor: BRAND.surface, borderBottom: `1px solid ${BRAND.slate200}`, fontSize: 9, fontWeight: 800, color: BRAND.slate500 }}>
                <span>ACTION</span>
                <span>STATUS</span>
                <span>RISK</span>
                <span>NO.</span>
                <span>PSR</span>
                <span>DISTRICT</span>
                <span>CLIENT</span>
              </div>
              {[
                { status: "Valid", risk: "Medium", no: isSig ? "105178" : "123813", psr: "Jeff Silverio Lee", dist: "WESTERN VISAYAS", client: "Lishia Pearl Guirnela" },
                { status: "Valid", risk: "Critical", no: isSig ? "105177" : "123690", psr: "Noreen Sabio Chico", dist: "WESTERN VISAYAS", client: "Demi Oto" },
                { status: "Pending", risk: "High", no: isSig ? "105176" : "123552", psr: "Ricardo Angeles Jr", dist: "CENTRAL VISAYAS", client: "Jean Balangquit" },
                { status: "Pending", risk: "Critical", no: isSig ? "105173" : "123294", psr: "Phoebe Marquez", dist: "MINDANAO", client: "Jessa Aude" },
              ].map((r, idx) => (
                <div key={r.no} style={{ display: "grid", gridTemplateColumns: "54px 70px 70px 64px 1.2fr 1fr 1fr", padding: "10px 12px", borderBottom: `1px solid ${BRAND.surface}`, fontSize: 10, alignItems: "center" }}>
                  <div style={{ position: "relative", width: 24, height: 24, borderRadius: 6, backgroundColor: BRAND.blue, color: BRAND.white, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <EyeIcon size={13} color={BRAND.white} />
                    {idx === 0 && <TapIndicator active={tapEye} progress={(stepLocalSec - 2.5) / 2.5} arrowFrom="top" />}
                  </div>
                  <span style={{ color: r.status === "Valid" ? BRAND.emerald : BRAND.amber, fontWeight: 700 }}>{r.status}</span>
                  <span style={{ color: r.risk === "Critical" ? BRAND.rose : BRAND.amber, fontWeight: 700 }}>{r.risk}</span>
                  <span style={{ fontWeight: 700 }}>{r.no}</span>
                  <span style={{ fontWeight: 600 }}>{r.psr}</span>
                  <span style={{ color: BRAND.slate500 }}>{r.dist}</span>
                  <span style={{ fontWeight: 600 }}>{r.client}</span>
                </div>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
};
