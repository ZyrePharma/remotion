import React from "react";
import { DownloadIcon } from "../components/Icons";
import { BRAND } from "../theme";
import { StandardStepItem, TapIndicator, TutorialShell } from "./TutorialShell";

const STEPS: StandardStepItem[] = [
  {
    badge: "Select Report",
    title: "1. Open Reports & Pick Report Type",
    detail:
      "Click Reports in the left sidebar and choose the report you need, such as Call Coverage, Attendance, Sales & Collections, or Vehicle Mileage Form 2021-04.",
    highlights: [
      "Call Coverage & Fieldwork Reports",
      "Attendance & Vehicle Mileage 2021-04",
      "Sales, Orders & Collections",
    ],
    mascotMood: "happy",
    mascotPos: { x: 860, y: 310, dir: "right" },
  },
  {
    badge: "Filter Data",
    title: "2. Apply District, PSR & Date Filters",
    detail:
      "Filter the report by District, PSR or Team Member, and Date Range to generate exact figures for your review period.",
    highlights: [
      "Filter by District & PSR",
      "Set From / To Date Range",
      "Updates preview automatically",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 1120, y: 310, dir: "right" },
  },
  {
    badge: "Live Preview",
    title: "3. Preview Report in Browser",
    detail:
      "Review the live in-browser preview table and totals before exporting to verify every entry and calculation.",
    highlights: [
      "Live browser table preview",
      "Check totals & signatures",
      "No manual spreadsheet encoding",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 960, y: 500, dir: "right" },
  },
  {
    badge: "Export",
    title: "4. Download PDF or Excel (.xlsx)",
    detail:
      "Click Download PDF for formatted printable reports like Form 2021-04, or Download Excel for spreadsheet analysis.",
    highlights: [
      "Export formatted PDF",
      "Export Excel (.xlsx)",
      "Ready for management submission ✓",
    ],
    mascotMood: "celebrate",
    mascotPos: { x: 1420, y: 235, dir: "right" },
  },
];

export const ReportsTutorial: React.FC = () => {
  return (
    <TutorialShell
      title="How to Export Reports"
      browserTitle="ZyreMS — Reports"
      browserUrl="app.zyrems.com/reports"
      activeNav="Reports"
      audioFolder="reports"
      steps={STEPS}
      renderContent={({ activeStepIdx, stepLocalSec }) => {
        const tapExport = activeStepIdx === 3 && stepLocalSec >= 2.5 && stepLocalSec < 6.0;

        return (
          <div style={{ flex: 1, padding: "18px 22px", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: BRAND.slate900 }}>Reports</div>
              <div style={{ display: "flex", gap: 8 }}>
                <div style={{ position: "relative", padding: "7px 14px", borderRadius: 8, backgroundColor: BRAND.rose, color: BRAND.white, fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
                  <DownloadIcon size={12} color={BRAND.white} />
                  <span>Download PDF</span>
                  <TapIndicator active={tapExport} progress={(stepLocalSec - 2.5) / 2.5} arrowFrom="bottom" />
                </div>
                <div style={{ padding: "7px 14px", borderRadius: 8, backgroundColor: BRAND.emerald, color: BRAND.white, fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
                  <DownloadIcon size={12} color={BRAND.white} />
                  <span>Download Excel</span>
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, backgroundColor: BRAND.white, padding: 12, borderRadius: 12, border: `1px solid ${BRAND.slate200}`, fontSize: 11 }}>
              <div>
                <div style={{ fontSize: 9, fontWeight: 700, color: BRAND.slate500, marginBottom: 4 }}>REPORT TYPE</div>
                <div style={{ padding: "6px 10px", borderRadius: 7, border: `1px solid ${BRAND.slate200}`, fontWeight: 700, color: BRAND.navy }}>
                  Vehicle Mileage (Form 2021-04) ⌄
                </div>
              </div>
              <div>
                <div style={{ fontSize: 9, fontWeight: 700, color: BRAND.slate500, marginBottom: 4 }}>DISTRICT / PSR</div>
                <div style={{ padding: "6px 10px", borderRadius: 7, border: `1px solid ${BRAND.slate200}`, fontWeight: 600 }}>
                  All Districts • All PSRs ⌄
                </div>
              </div>
              <div>
                <div style={{ fontSize: 9, fontWeight: 700, color: BRAND.slate500, marginBottom: 4 }}>DATE RANGE</div>
                <div style={{ padding: "6px 10px", borderRadius: 7, border: `1px solid ${BRAND.slate200}`, fontWeight: 600 }}>
                  Dec 01 – Dec 31, 2026
                </div>
              </div>
            </div>

            <div style={{ backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, borderRadius: 12, padding: 16, flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: `1px solid ${BRAND.slate200}`, paddingBottom: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 800, color: BRAND.navy }}>Live Report Preview — Form 2021-04</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: BRAND.emerald }}>Ready to Export ✓</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr 1fr", fontSize: 10, fontWeight: 800, color: BRAND.slate500, padding: "6px 0" }}>
                <span>PSR NAME</span>
                <span>TOTAL TRIPS</span>
                <span>DISTANCE (KM)</span>
                <span>STATUS</span>
              </div>
              {[
                { psr: "Azaleah Ann Edonga", trips: "22 Trips", km: "640 km", status: "Verified" },
                { psr: "Jeff Silverio Lee", trips: "19 Trips", km: "512 km", status: "Verified" },
                { psr: "Ricardo Angeles Jr", trips: "18 Trips", km: "330 km", status: "Verified" },
              ].map((r) => (
                <div key={r.psr} style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr 1fr", fontSize: 11, padding: "8px 0", borderTop: `1px solid ${BRAND.surface}` }}>
                  <span style={{ fontWeight: 700 }}>{r.psr}</span>
                  <span>{r.trips}</span>
                  <span style={{ fontWeight: 700, color: BRAND.navy }}>{r.km}</span>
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
