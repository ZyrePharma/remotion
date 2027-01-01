import React from "react";
import { EyeIcon } from "../components/Icons";
import { BRAND } from "../theme";
import { StandardStepItem, TapIndicator, TutorialShell } from "./TutorialShell";

const STEPS: StandardStepItem[] = [
  {
    badge: "Inventory",
    title: "1. Monitor Inventory & Expiry Alerts",
    detail:
      "Open Sales and Collections, then Inventory to check Total Products, Total Quantity, Low Stock, Out of Stock, and Near Expiration batch badges.",
    highlights: [
      "5 Inventory KPI summary cards",
      "Yellow badges flag near-expiry batches",
      "Search by brand, generic, or batch",
    ],
    mascotMood: "happy",
    mascotPos: { x: 860, y: 315, dir: "right" },
  },
  {
    badge: "Orders",
    title: "2. Manage Purchase Orders",
    detail:
      "Switch to Orders to track Total, Pending, Verified, and Cancelled orders. Click Add Order at the top-right or use View, Edit, and Delete row actions.",
    highlights: [
      "Click + Add Order to submit POs",
      "View PO proof & line items",
      "Approve pending orders to sync ✓",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 1470, y: 235, dir: "right" },
  },
  {
    badge: "Deliveries",
    title: "3. Track Deliveries",
    detail:
      "Open Deliveries to view Total Deliveries Amount, Total Deliveries Count, Pending Deliveries, and invoice receipt details per PSR.",
    highlights: [
      "Delivery Receipt & Sales Invoice #",
      "Customer, Items, PSR & Terms",
      "Live delivery amount totals",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 595, y: 550, dir: "right" },
  },
  {
    badge: "Accounts Receivable",
    title: "4. Monitor Accounts Receivable (AR)",
    detail:
      "Open AR to track Total Outstanding balance, Total Invoices, and Overdue Accounts with due dates and remaining balances per customer.",
    highlights: [
      "Total Outstanding AR & Invoices",
      "Highlight overdue accounts",
      "Check Paid Amount vs Balance",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 595, y: 580, dir: "right" },
  },
  {
    badge: "Collections",
    title: "5. Record & Review Collections",
    detail:
      "Open Collections to monitor Total Pipeline Amount and Pending Collections, or click Add Collection at the top-right to submit payment proof.",
    highlights: [
      "Click + Add Collection for payments",
      "Verify Proof photo & Amount",
      "Synced with Zyre Accounting ✓",
    ],
    mascotMood: "celebrate",
    mascotPos: { x: 1460, y: 235, dir: "right" },
  },
];

export const SalesCollectionsTutorial: React.FC = () => {
  return (
    <TutorialShell
      title="How to Use Sales & Collections"
      browserTitle="ZyreMS — Sales & Collections"
      browserUrl="app.zyrems.com/sales-collections"
      activeNav="Sales & Collections"
      subNavItems={["Inventory", "Orders", "Deliveries", "AR", "Collections"]}
      activeSubNavIdx={0}
      audioFolder="sales-collections"
      steps={STEPS}
      renderContent={({ activeStepIdx, stepLocalSec }) => {
        const titles = ["Inventory", "Purchase Orders", "Deliveries", "Accounts Receivable", "Collections"];
        const tapAction = (activeStepIdx === 1 || activeStepIdx === 4) && stepLocalSec >= 2.5 && stepLocalSec < 6.0;

        const cards =
          activeStepIdx === 0
            ? [
                { label: "TOTAL PRODUCTS", val: "26", color: BRAND.navy },
                { label: "TOTAL QUANTITY", val: "1,042,938", color: BRAND.emerald },
                { label: "LOW STOCK", val: "1", color: BRAND.amber },
                { label: "NEAR EXPIRATION", val: "5", color: BRAND.amber },
              ]
            : activeStepIdx === 1
              ? [
                  { label: "TOTAL ORDERS COUNT", val: "5", color: BRAND.navy },
                  { label: "PENDING ORDERS", val: "4", color: BRAND.amber },
                  { label: "VERIFIED ORDERS", val: "0", color: BRAND.emerald },
                  { label: "CANCELLED ORDERS", val: "1", color: BRAND.rose },
                ]
              : activeStepIdx === 2
                ? [
                    { label: "TOTAL DELIVERIES AMOUNT", val: "₱74,128,817.10", color: BRAND.emerald },
                    { label: "TOTAL DELIVERIES COUNT", val: "2,000", color: BRAND.navy },
                    { label: "PENDING DELIVERIES", val: "0", color: BRAND.amber },
                  ]
                : activeStepIdx === 3
                  ? [
                      { label: "TOTAL OUTSTANDING", val: "₱104,758,691.66", color: BRAND.emerald },
                      { label: "TOTAL INVOICES", val: "2,000", color: BRAND.navy },
                      { label: "OVERDUE ACCOUNTS", val: "0", color: BRAND.rose },
                    ]
                  : [
                      { label: "TOTAL PIPELINE AMOUNT", val: "₱11,972,860.87", color: BRAND.emerald },
                      { label: "PENDING COLLECTIONS", val: "4", color: BRAND.navy },
                      { label: "TOTAL RECORDS", val: "433", color: "#7C3AED" },
                    ];

        return (
          <div style={{ flex: 1, padding: "18px 22px", display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: BRAND.slate900 }}>{titles[activeStepIdx]}</div>
              {(activeStepIdx === 1 || activeStepIdx === 4) && (
                <div
                  style={{
                    position: "relative",
                    padding: "7px 14px",
                    borderRadius: 8,
                    backgroundColor: BRAND.blue,
                    color: BRAND.white,
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  {activeStepIdx === 1 ? "+ Add Order" : "+ Add Collection"}
                  <TapIndicator active={tapAction} progress={(stepLocalSec - 2.5) / 2.5} arrowFrom="bottom" />
                </div>
              )}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: `repeat(${cards.length}, 1fr)`, gap: 10 }}>
              {cards.map((c) => (
                <div key={c.label} style={{ backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, borderRadius: 12, padding: "12px 14px" }}>
                  <div style={{ fontSize: 9, fontWeight: 800, color: BRAND.navy }}>{c.label}</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: c.color, marginTop: 4 }}>{c.val}</div>
                </div>
              ))}
            </div>

            <div style={{ backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, borderRadius: 12, overflow: "hidden", flex: 1 }}>
              <div style={{ display: "grid", gridTemplateColumns: "56px 1.2fr 1.4fr 1fr 1fr", padding: "9px 12px", backgroundColor: BRAND.surface, borderBottom: `1px solid ${BRAND.slate200}`, fontSize: 9, fontWeight: 800, color: BRAND.slate500 }}>
                <span>ACTION</span>
                <span>{activeStepIdx === 0 ? "BRAND" : "REFERENCE"}</span>
                <span>{activeStepIdx === 0 ? "GENERIC / BATCH" : "CUSTOMER"}</span>
                <span>{activeStepIdx === 0 ? "EXPIRY DATE" : "AMOUNT"}</span>
                <span>STATUS</span>
              </div>
              {[
                { col1: activeStepIdx === 0 ? "AMINOZYRE" : "30234", col2: activeStepIdx === 0 ? "G527001E (Near Expiry)" : "AGO GENERAL HOSPITAL", col3: activeStepIdx === 0 ? "Dec 31, 2026" : "₱10,600.00", status: activeStepIdx === 1 ? "PENDING" : "ACTIVE" },
                { col1: activeStepIdx === 0 ? "CEFIGEN" : "30233", col2: activeStepIdx === 0 ? "CEFIXIME • 25K17" : "GENERICS EXPRESS", col3: activeStepIdx === 0 ? "May 31, 2027" : "₱9,500.00", status: "ACTIVE" },
                { col1: activeStepIdx === 0 ? "DROXIEM" : "1361", col2: activeStepIdx === 0 ? "HYDROXYZINE • 9332401" : "SOUTH CITY HOSPITAL", col3: activeStepIdx === 0 ? "Feb 28, 2027" : "₱15,900.00", status: "RECEIVED" },
              ].map((r) => (
                <div key={r.col1} style={{ display: "grid", gridTemplateColumns: "56px 1.2fr 1.4fr 1fr 1fr", padding: "11px 12px", borderBottom: `1px solid ${BRAND.surface}`, fontSize: 11, alignItems: "center" }}>
                  <span style={{ width: 22, height: 22, borderRadius: 5, backgroundColor: BRAND.blue, color: BRAND.white, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <EyeIcon size={12} color={BRAND.white} />
                  </span>
                  <span style={{ fontWeight: 700 }}>{r.col1}</span>
                  <span style={{ color: BRAND.slate700 }}>{r.col2}</span>
                  <span style={{ fontWeight: 700, color: BRAND.emerald }}>{r.col3}</span>
                  <span style={{ fontSize: 10, fontWeight: 700, color: r.status === "PENDING" ? BRAND.amber : BRAND.emerald }}>{r.status}</span>
                </div>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
};
