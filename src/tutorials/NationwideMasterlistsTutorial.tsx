import React from "react";
import { EyeIcon } from "../components/Icons";
import { BRAND } from "../theme";
import { StandardStepItem, TapIndicator, TutorialShell } from "./TutorialShell";

const STEPS: StandardStepItem[] = [
  {
    badge: "Doctors Masterlist",
    title: "1. Browse Doctors Masterlist",
    detail:
      "Open Nationwide Masterlists and select Doctors to search approved physicians nationwide by name, specialty, or hospital affiliation.",
    highlights: [
      "4,500+ nationwide doctors",
      "Filter by specialty & hospital",
      "Helps new PSRs build itineraries",
    ],
    mascotMood: "happy",
    mascotPos: { x: 860, y: 315, dir: "right" },
  },
  {
    badge: "Trade Outlets",
    title: "2. Browse Trade Outlets Masterlist",
    detail:
      "Switch to Trade Outlets in the Nationwide Masterlists accordion to locate pharmacies, drugstores, and clinic accounts.",
    highlights: [
      "Pharmacies & drugstore chains",
      "Filter by region & territory",
      "View account class & address",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 595, y: 560, dir: "right" },
  },
  {
    badge: "Hospitals",
    title: "3. Browse Hospitals Masterlist",
    detail:
      "Select Hospitals to view government and private medical centers—hospital addresses auto-fill when adding new doctor clients.",
    highlights: [
      "Private & Government hospitals",
      "Verified clinic addresses",
      "Powers Add New Client lookups",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 595, y: 590, dir: "right" },
  },
  {
    badge: "Details & Add",
    title: "4. View Details or Add to Territory",
    detail:
      "Click View on any masterlist record to inspect full clinic schedules and details, or use them directly when adding clients.",
    highlights: [
      "Click View for full profile",
      "Speeds up territory onboarding",
      "Always up-to-date database ✓",
    ],
    mascotMood: "celebrate",
    mascotPos: { x: 840, y: 500, dir: "right" },
  },
];

export const NationwideMasterlistsTutorial: React.FC = () => {
  return (
    <TutorialShell
      title="How to Use Nationwide Masterlists"
      browserTitle="ZyreMS — Nationwide Masterlists"
      browserUrl="app.zyrems.com/masterlists"
      activeNav="Nationwide Masterlists"
      subNavItems={["Doctors", "Trade Outlets", "Hospitals"]}
      activeSubNavIdx={0}
      audioFolder="nationwide-masterlists"
      steps={STEPS}
      renderContent={({ activeStepIdx, stepLocalSec }) => {
        const titles = ["Doctors Masterlist", "Trade Outlets Masterlist", "Hospitals Masterlist", "Doctors Masterlist"];
        const tapEye = activeStepIdx === 3 && stepLocalSec >= 2.5 && stepLocalSec < 6.0;

        return (
          <div style={{ flex: 1, padding: "18px 22px", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: BRAND.slate900 }}>{titles[activeStepIdx]}</div>
              <div style={{ padding: "7px 14px", borderRadius: 8, backgroundColor: BRAND.blue, color: BRAND.white, fontSize: 11, fontWeight: 700 }}>
                + Add Masterlist Entry
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[
                { label: "TOTAL DOCTORS", val: "4,545", color: BRAND.navy },
                { label: "TRADE OUTLETS", val: "79", color: BRAND.emerald },
                { label: "HOSPITALS", val: "312", color: BRAND.blue },
              ].map((c) => (
                <div key={c.label} style={{ backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, borderRadius: 12, padding: "12px 14px" }}>
                  <div style={{ fontSize: 9, fontWeight: 800, color: BRAND.navy }}>{c.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: c.color, marginTop: 4 }}>{c.val}</div>
                </div>
              ))}
            </div>

            <div style={{ backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, borderRadius: 12, overflow: "hidden", flex: 1 }}>
              <div style={{ display: "grid", gridTemplateColumns: "54px 1.3fr 1fr 1.2fr 1fr", padding: "9px 12px", backgroundColor: BRAND.surface, borderBottom: `1px solid ${BRAND.slate200}`, fontSize: 9, fontWeight: 800, color: BRAND.slate500 }}>
                <span>ACTION</span>
                <span>NAME</span>
                <span>CATEGORY</span>
                <span>AFFILIATION / ADDRESS</span>
                <span>REGION</span>
              </div>
              {[
                { name: activeStepIdx === 1 ? "Mercury Drug — Legazpi" : activeStepIdx === 2 ? "Bicol Medical Center" : "Dr. Isagani Rodriguez", cat: activeStepIdx === 1 ? "Trade Outlet" : activeStepIdx === 2 ? "Government Hospital" : "Internal Medicine", loc: "Naga / Legazpi", reg: "Bicol" },
                { name: activeStepIdx === 1 ? "Southstar Drug — Daraga" : activeStepIdx === 2 ? "Rizal Medical Center" : "Dr. Arturo Tan", cat: activeStepIdx === 1 ? "Trade Outlet" : activeStepIdx === 2 ? "Government Hospital" : "Cardiology", loc: "Pasig / Mandaluyong", reg: "NCR" },
                { name: activeStepIdx === 1 ? "Watsons — Iloilo" : activeStepIdx === 2 ? "Medical Center Manila" : "Abundio A. Balgos", cat: activeStepIdx === 1 ? "Trade Outlet" : activeStepIdx === 2 ? "Private Hospital" : "Pulmonary Medicine", loc: "Ermita, Manila", reg: "NCR" },
              ].map((r, idx) => (
                <div key={r.name} style={{ display: "grid", gridTemplateColumns: "54px 1.3fr 1fr 1.2fr 1fr", padding: "11px 12px", borderBottom: `1px solid ${BRAND.surface}`, fontSize: 11, alignItems: "center" }}>
                  <div style={{ position: "relative", width: 22, height: 22, borderRadius: 5, backgroundColor: BRAND.blue, color: BRAND.white, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <EyeIcon size={12} color={BRAND.white} />
                    {idx === 0 && <TapIndicator active={tapEye} progress={(stepLocalSec - 2.5) / 2.5} arrowFrom="top" />}
                  </div>
                  <span style={{ fontWeight: 700 }}>{r.name}</span>
                  <span style={{ color: BRAND.slate700 }}>{r.cat}</span>
                  <span style={{ color: BRAND.slate500 }}>{r.loc}</span>
                  <span style={{ color: BRAND.navy, fontWeight: 700 }}>{r.reg}</span>
                </div>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
};
