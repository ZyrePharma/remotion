import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../theme";

export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const devicesOpacity = interpolate(frame, [0.2 * fps, 1.0 * fps], [0, 0.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const laptopX = interpolate(frame, [0.2 * fps, 1.2 * fps], [-60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const tabletX = interpolate(frame, [0.3 * fps, 1.3 * fps], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const phoneY = interpolate(frame, [0.4 * fps, 1.4 * fps], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const logoScale = interpolate(frame, [0, 0.9 * fps], [0.78, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 200 }),
    output: "perceptual-scale",
  });

  const logoOpacity = interpolate(frame, [0, 0.6 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [0.4 * fps, 1.1 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const titleY = interpolate(frame, [0.4 * fps, 1.1 * fps], [28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const subOpacity = interpolate(frame, [0.9 * fps, 1.6 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.white,
        fontFamily: "system-ui, -apple-system, sans-serif",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Background Laptop (Web App) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 120,
          opacity: devicesOpacity,
          translate: `${laptopX}px 0px`,
          rotate: "-4deg",
        }}
      >
        <div
          style={{
            width: 680,
            height: 430,
            borderRadius: "20px 20px 6px 6px",
            backgroundColor: "#0F172A",
            padding: 14,
            border: "2px solid #334155",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ flex: 1, borderRadius: 10, backgroundColor: BRAND.surface, overflow: "hidden", display: "flex" }}>
            <div style={{ width: 120, backgroundColor: BRAND.ice, padding: 14, borderRight: `1px solid ${BRAND.slate200}` }}>
              <div style={{ fontWeight: 800, color: BRAND.navy, fontSize: 14, marginBottom: 14 }}>ZYREMS WEB</div>
              {["Dashboard", "Live Tracking", "Fieldworks", "Sales & AR", "Reports"].map((m, i) => (
                <div
                  key={m}
                  style={{
                    padding: "6px 8px",
                    borderRadius: 6,
                    marginBottom: 5,
                    fontSize: 11,
                    fontWeight: 700,
                    backgroundColor: i === 0 ? BRAND.navy : "transparent",
                    color: i === 0 ? BRAND.white : BRAND.slate700,
                  }}
                >
                  {m}
                </div>
              ))}
            </div>
            <div style={{ flex: 1, padding: 18 }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: BRAND.navy, marginBottom: 12 }}>Real-Time Dashboard</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                {["Visits: 312", "Orders: ₱2.4M", "Collections: ₱1.9M"].map((stat) => (
                  <div key={stat} style={{ backgroundColor: BRAND.white, borderRadius: 10, padding: 12, border: `1px solid ${BRAND.slate200}`, fontSize: 12, fontWeight: 700, color: BRAND.slate900 }}>
                    {stat}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div style={{ width: 760, height: 18, marginLeft: -40, borderRadius: "0 0 14px 14px", backgroundColor: "#CBD5E1" }} />
      </div>

      {/* Background Tablet (Web App / Masterlist & Reports) */}
      <div
        style={{
          position: "absolute",
          right: 110,
          top: 90,
          opacity: devicesOpacity,
          translate: `${tabletX}px 0px`,
          rotate: "5deg",
        }}
      >
        <div
          style={{
            width: 520,
            height: 380,
            borderRadius: 28,
            backgroundColor: "#0F172A",
            padding: 16,
            border: "2px solid #334155",
            display: "flex",
          }}
        >
          <div style={{ flex: 1, borderRadius: 16, backgroundColor: BRAND.white, padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: BRAND.navy }}>Masterlists &amp; Inventory</span>
              <span style={{ padding: "4px 10px", borderRadius: 99, backgroundColor: BRAND.ice, color: BRAND.blue, fontSize: 11, fontWeight: 700 }}>
                TABLET VIEW
              </span>
            </div>
            {["Doctors & Trade Outlets", "Purchase Orders & Deliveries", "Supervisor PDF / Excel Reports"].map((row) => (
              <div key={row} style={{ padding: "12px 14px", borderRadius: 10, backgroundColor: BRAND.surface, border: `1px solid ${BRAND.slate200}`, fontSize: 13, fontWeight: 700, color: BRAND.slate700 }}>
                {row}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Background Phone (Offline Mobile App) */}
      <div
        style={{
          position: "absolute",
          right: 130,
          bottom: 70,
          opacity: devicesOpacity + 0.04,
          translate: `0px ${phoneY}px`,
          rotate: "-6deg",
        }}
      >
        <div
          style={{
            width: 220,
            height: 430,
            borderRadius: 34,
            backgroundColor: "#090D16",
            padding: 10,
            border: "2px solid #334155",
            display: "flex",
          }}
        >
          <div
            style={{
              flex: 1,
              borderRadius: 24,
              background: `linear-gradient(180deg, ${BRAND.navy} 0%, #0F172A 100%)`,
              padding: "24px 14px",
              color: BRAND.white,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontSize: 10, color: "#6EE7B7", fontWeight: 700 }}>● OFFLINE APP</div>
              <div style={{ fontSize: 17, fontWeight: 800, marginTop: 4 }}>Quick Proof</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["Attendance", "Call Coverage", "Mileage", "Orders"].map((item) => (
                <div key={item} style={{ padding: "8px 10px", borderRadius: 8, backgroundColor: "rgba(255,255,255,0.14)", fontSize: 12, fontWeight: 700 }}>
                  {item}
                </div>
              ))}
            </div>
            <div style={{ padding: 9, borderRadius: 10, backgroundColor: BRAND.blue, textAlign: "center", fontSize: 12, fontWeight: 700 }}>
              Capture Proof
            </div>
          </div>
        </div>
      </div>

      {/* Foreground Center Title Card */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          padding: "54px 72px",
          borderRadius: 36,
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          border: `1px solid ${BRAND.slate200}`,
          boxShadow: "0 24px 70px rgba(15, 23, 42, 0.08)",
        }}
      >
        <div
          style={{
            scale: logoScale,
            opacity: logoOpacity,
            marginBottom: 26,
            padding: 22,
            borderRadius: 28,
            backgroundColor: BRAND.surface,
            border: `1px solid ${BRAND.slate200}`,
          }}
        >
          <Img src={staticFile("zyre-logo.png")} style={{ width: 120, height: 120, objectFit: "contain" }} />
        </div>

        <h1
          style={{
            fontSize: 74,
            fontWeight: 800,
            color: BRAND.navy,
            margin: 0,
            letterSpacing: -1,
            opacity: titleOpacity,
            translate: `0px ${titleY}px`,
          }}
        >
          Zyre Marketing System
        </h1>

        <div
          style={{
            marginTop: 16,
            fontSize: 26,
            fontWeight: 600,
            color: BRAND.slate500,
            opacity: subOpacity,
          }}
        >
          Zyre Pharmaceuticals Corporation • Web App &amp; Offline Mobile App
        </div>
      </div>
    </AbsoluteFill>
  );
};
