import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame, FadeSlide } from "../components/DeviceFrames";
import { BRAND } from "../theme";

const INVENTORY_ROWS = [
  { brand: "ZyreMox 500mg", generic: "Amoxicillin", batch: "B-2024-09", status: "Expired", qty: "120", badgeBg: "#FFE4E6", badgeText: "#BE123C" },
  { brand: "ZyreCillin 250mg", generic: "Azithromycin", batch: "B-2026-02", status: "Near Expiry", qty: "340", badgeBg: "#FEF3C7", badgeText: "#B45309" },
  { brand: "ZyrePara 500mg", generic: "Paracetamol", batch: "B-2027-11", status: "Healthy", qty: "2,450", badgeBg: "#D1FAE5", badgeText: "#047857" },
];

export const SalesCollectionsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tabIndex = frame < 15 * fps ? 0 : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.white,
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "56px 90px 120px",
        display: "flex",
        flexDirection: "column",
        gap: 26,
      }}
    >
      <FadeSlide delaySec={0.1}>
        <div>
          <div style={{ fontSize: 19, fontWeight: 800, color: BRAND.blue, letterSpacing: 1.5 }}>
            03 / SALES &amp; COLLECTIONS SYNCED TO ACCOUNTING
          </div>
          <h2 style={{ fontSize: 50, fontWeight: 800, color: BRAND.navy, margin: "8px 0 0" }}>
            Inventory, Orders, Deliveries, AR &amp; Collections
          </h2>
        </div>
      </FadeSlide>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <BrowserFrame
          title={tabIndex === 0 ? "Sales & Collections — Accounting Integration" : "Sales & Collections — Inventory"}
          url={tabIndex === 0 ? "https://zyrems.app/purchase-orders" : "https://zyrems.app/inventory"}
          width={1680}
          height={680}
        >
          {tabIndex === 0 ? (
            <div style={{ padding: 38, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, height: "100%", backgroundColor: BRAND.surface }}>
              <div style={{ backgroundColor: BRAND.white, borderRadius: 20, padding: 30, border: `1px solid ${BRAND.slate200}` }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: BRAND.blue }}>QUICK PROOF TO SALES</div>
                <div style={{ fontSize: 30, fontWeight: 800, color: BRAND.navy, margin: "8px 0 18px" }}>
                  5 Synced Accounting Modules
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {[
                    { name: "Inventory", desc: "Live stock levels & batch expiry tracking" },
                    { name: "Orders (Purchase Orders)", desc: "Submitted via Quick Proof → NSM/FSM approval" },
                    { name: "Deliveries", desc: "Invoice & delivery status per customer" },
                    { name: "AR (Accounts Receivable)", desc: "Open balances & overdue day alerts" },
                    { name: "Collections", desc: "Cash, Check & Bank Transfer with proof" },
                  ].map((m) => (
                    <div key={m.name} style={{ padding: "12px 16px", borderRadius: 12, backgroundColor: BRAND.ice, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 18, fontWeight: 800, color: BRAND.navy }}>{m.name}</span>
                      <span style={{ fontSize: 15, fontWeight: 600, color: BRAND.slate700 }}>{m.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ backgroundColor: BRAND.navy, borderRadius: 20, padding: 32, color: BRAND.white, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#93C5FD" }}>SEAMLESS INTEGRATION</div>
                  <div style={{ fontSize: 32, fontWeight: 800, marginTop: 8 }}>Connected to Zyre Accounting</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  {[
                    { title: "Zero Duplicate Encoding", sub: "Approved orders and collections sync directly with Accounting", color: BRAND.blue },
                    { title: "Super Admin On-Behalf", sub: "Slide-over side modal for urgent field submissions with audit log", color: BRAND.emerald },
                    { title: "Role-Based Access", sub: "PSRs, Managers, and Admins see the exact tabs they are permitted to use", color: BRAND.amber },
                  ].map((box) => (
                    <div key={box.title} style={{ padding: "18px 22px", borderRadius: 16, backgroundColor: "rgba(255,255,255,0.1)", borderLeft: `6px solid ${box.color}` }}>
                      <div style={{ fontSize: 21, fontWeight: 800 }}>{box.title}</div>
                      <div style={{ fontSize: 16, color: "#E2E8F0", marginTop: 4 }}>{box.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div style={{ padding: 36, backgroundColor: BRAND.white, height: "100%" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: BRAND.navy }}>Inventory — Batch &amp; Expiry Monitoring</div>
                <div style={{ display: "flex", gap: 12 }}>
                  <span style={{ padding: "8px 16px", borderRadius: 10, backgroundColor: "#FFE4E6", color: "#BE123C", fontWeight: 700, fontSize: 16 }}>
                    Expired Alert
                  </span>
                  <span style={{ padding: "8px 16px", borderRadius: 10, backgroundColor: "#FEF3C7", color: "#B45309", fontWeight: 700, fontSize: 16 }}>
                    Near Expiry (90d)
                  </span>
                </div>
              </div>

              <div style={{ border: `1px solid ${BRAND.slate200}`, borderRadius: 16, overflow: "hidden" }}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "100px 1.4fr 1.2fr 1.4fr 1fr",
                    backgroundColor: BRAND.ice,
                    padding: "16px 24px",
                    fontSize: 16,
                    fontWeight: 800,
                    color: BRAND.slate700,
                  }}
                >
                  <span>Action</span>
                  <span>Brand</span>
                  <span>Generic</span>
                  <span>Batches</span>
                  <span style={{ textAlign: "right" }}>Total Qty</span>
                </div>

                {INVENTORY_ROWS.map((row, idx) => {
                  const rowOpacity = interpolate(
                    frame,
                    [(15.5 + idx * 0.5) * fps, (16.1 + idx * 0.5) * fps],
                    [0, 1],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                  );
                  return (
                    <div
                      key={row.batch}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "100px 1.4fr 1.2fr 1.4fr 1fr",
                        alignItems: "center",
                        padding: "22px 24px",
                        borderTop: `1px solid ${BRAND.slate200}`,
                        fontSize: 19,
                        opacity: rowOpacity,
                      }}
                    >
                      <div>
                        <span style={{ padding: "8px 12px", borderRadius: 8, backgroundColor: BRAND.blue, color: BRAND.white, fontSize: 14, fontWeight: 700 }}>
                          View
                        </span>
                      </div>
                      <span style={{ fontWeight: 700, color: BRAND.slate900 }}>{row.brand}</span>
                      <span style={{ color: BRAND.slate500 }}>{row.generic}</span>
                      <div>
                        <span style={{ padding: "6px 14px", borderRadius: 8, backgroundColor: row.badgeBg, color: row.badgeText, fontWeight: 700, fontSize: 16 }}>
                          {row.batch} • {row.status}
                        </span>
                      </div>
                      <span style={{ textAlign: "right", fontWeight: 800, color: BRAND.slate900 }}>{row.qty}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </BrowserFrame>
      </div>
    </AbsoluteFill>
  );
};
