import React from "react";
import { BRAND } from "../theme";
import { StandardStepItem, TapIndicator, TutorialShell } from "./TutorialShell";

const STEPS: StandardStepItem[] = [
  {
    badge: "Queue Overview",
    title: "1. Open Action Requests",
    detail:
      "Click Action Requests in the left sidebar to see all pending approvals—the red badge shows how many items need your review.",
    highlights: [
      "Red badge shows pending count",
      "Client additions, edits & deletions",
      "Disputes, itineraries & field requests",
    ],
    mascotMood: "happy",
    mascotPos: { x: 860, y: 315, dir: "right" },
  },
  {
    badge: "Filter & Sort",
    title: "2. Filter Pending Requests",
    detail:
      "Use the Request Type tabs and search bar to filter by Client Approvals, Proof Disputes, or Itinerary Requests.",
    highlights: [
      "Filter by request category",
      "Search by PSR name or client",
      "Sort by newest submissions first",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 960, y: 390, dir: "right" },
  },
  {
    badge: "Inspect",
    title: "3. Review Submitted Details",
    detail:
      "Click the View button on any request row to inspect submitted photos, remarks, or PSR changes before deciding.",
    highlights: [
      "Inspect client details & proofs",
      "Check PSR remarks & timestamps",
      "Verify accuracy before approval",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 840, y: 500, dir: "right" },
  },
  {
    badge: "Approve / Reject",
    title: "4. Approve or Reject with Remarks",
    detail:
      "Click Approve to accept the request immediately, or click Reject and enter clear remarks so the PSR can fix and resubmit.",
    highlights: [
      "Approve updates Official records",
      "Reject returns item with remarks",
      "Every action is audit-logged ✓",
    ],
    mascotMood: "celebrate",
    mascotPos: { x: 1320, y: 500, dir: "right" },
  },
];

export const ActionRequestsTutorial: React.FC = () => {
  return (
    <TutorialShell
      title="How to Review Action Requests"
      browserTitle="ZyreMS — Action Requests"
      browserUrl="app.zyrems.com/action-requests"
      activeNav="Action Requests"
      audioFolder="action-requests"
      steps={STEPS}
      renderContent={({ activeStepIdx, stepLocalSec }) => {
        const tapApprove = activeStepIdx === 3 && stepLocalSec >= 2.5 && stepLocalSec < 6.5;

        return (
          <div style={{ flex: 1, padding: "18px 22px", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: BRAND.slate900 }}>Action Requests</div>
              <span style={{ padding: "4px 10px", borderRadius: 99, backgroundColor: "#FEE2E2", color: BRAND.rose, fontSize: 11, fontWeight: 800 }}>
                117 Pending
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[
                { label: "PENDING REQUESTS", val: "117", color: BRAND.amber },
                { label: "APPROVED TODAY", val: "18", color: BRAND.emerald },
                { label: "REJECTED TODAY", val: "2", color: BRAND.rose },
              ].map((c) => (
                <div key={c.label} style={{ backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, borderRadius: 12, padding: "12px 14px" }}>
                  <div style={{ fontSize: 9, fontWeight: 800, color: BRAND.navy }}>{c.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: c.color, marginTop: 4 }}>{c.val}</div>
                </div>
              ))}
            </div>

            <div style={{ backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, borderRadius: 12, overflow: "hidden", flex: 1 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1.2fr 1.2fr 1fr 140px", padding: "9px 12px", backgroundColor: BRAND.surface, borderBottom: `1px solid ${BRAND.slate200}`, fontSize: 9, fontWeight: 800, color: BRAND.slate500 }}>
                <span>REQUEST TYPE</span>
                <span>SUBMITTED BY</span>
                <span>DETAILS</span>
                <span>STATUS</span>
                <span>ACTIONS</span>
              </div>
              {[
                { type: "New Client (Doctor)", psr: "Azaleah Ann Edonga", detail: "Dr. Isagani Rodriguez", status: "Pending" },
                { type: "Edit Client", psr: "Jeff Silverio Lee", detail: "Update Clinic Address", status: "Pending" },
                { type: "Delete Client", psr: "Ricardo Angeles Jr", detail: "Retired Practice", status: "Pending" },
                { type: "Proof Dispute", psr: "Phoebe Marquez", detail: "GPS Signal Drift", status: "Pending" },
              ].map((r, idx) => (
                <div key={r.detail} style={{ display: "grid", gridTemplateColumns: "1.2fr 1.2fr 1.2fr 1fr 140px", padding: "11px 12px", borderBottom: `1px solid ${BRAND.surface}`, fontSize: 11, alignItems: "center" }}>
                  <span style={{ fontWeight: 700 }}>{r.type}</span>
                  <span>{r.psr}</span>
                  <span style={{ color: BRAND.slate500 }}>{r.detail}</span>
                  <span style={{ color: BRAND.amber, fontWeight: 700 }}>{r.status}</span>
                  <div style={{ display: "flex", gap: 6 }}>
                    <span style={{ position: "relative", padding: "4px 8px", borderRadius: 6, backgroundColor: BRAND.emerald, color: BRAND.white, fontSize: 10, fontWeight: 700 }}>
                      Approve
                      {idx === 0 && <TapIndicator active={tapApprove} progress={(stepLocalSec - 2.5) / 2.5} arrowFrom="top" />}
                    </span>
                    <span style={{ padding: "4px 8px", borderRadius: 6, backgroundColor: BRAND.rose, color: BRAND.white, fontSize: 10, fontWeight: 700 }}>
                      Reject
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
};
