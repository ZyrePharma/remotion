import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FadeSlide } from "../components/DeviceFrames";
import { BRAND } from "../theme";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeScale = interpolate(frame, [0, 0.8 * fps], [0.85, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 200 }),
    output: "perceptual-scale",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${BRAND.navyDark} 0%, ${BRAND.navy} 60%, #1e6091 100%)`,
        fontFamily: "system-ui, -apple-system, sans-serif",
        color: BRAND.white,
        padding: "70px 100px 130px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <div style={{ scale: badgeScale, marginBottom: 22 }}>
        <Img src={staticFile("zyre-with-text.png")} style={{ height: 90, objectFit: "contain" }} />
      </div>

      <FadeSlide delaySec={0.4}>
        <h2 style={{ fontSize: 58, fontWeight: 800, margin: "0 0 22px", lineHeight: 1.12 }}>
          From Marki Photo Uploads
          <br />
          <span style={{ color: "#93C5FD" }}>to Complete ZyreMS Operations.</span>
        </h2>
      </FadeSlide>

      <FadeSlide delaySec={0.9}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, marginTop: 24, width: 1320, textAlign: "left" }}>
          <div
            style={{
              padding: "28px 30px",
              borderRadius: 20,
              backgroundColor: "rgba(225, 29, 72, 0.14)",
              border: "1px solid rgba(253, 164, 175, 0.35)",
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 800, color: "#FCA5A5", marginBottom: 12 }}>
              BEFORE (Marki Tool)
            </div>
            <div style={{ fontSize: 20, color: "#F1F5F9", lineHeight: 1.6 }}>
              • Standalone pictures with manual follow-up
              <br />
              • Separate spreadsheets for orders &amp; collections
              <br />• Delayed visibility for DSM, FSM, NSM &amp; Accounting
            </div>
          </div>

          <div
            style={{
              padding: "28px 30px",
              borderRadius: 20,
              backgroundColor: "rgba(5, 150, 105, 0.2)",
              border: "1px solid rgba(110, 231, 183, 0.45)",
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 800, color: "#6EE7B7", marginBottom: 12 }}>
              NOW (ZyreMS Web &amp; App)
            </div>
            <div style={{ fontSize: 20, color: "#F1F5F9", lineHeight: 1.6 }}>
              • Verified Quick Proof tied to Attendance, Visits, POs &amp; Collections
              <br />
              • Real-time Inventory expiry alerts &amp; Zyre Accounting sync
              <br />• Live Tracking, Approvals &amp; Super Admin Audit Control
            </div>
          </div>
        </div>
      </FadeSlide>

      <FadeSlide delaySec={1.4}>
        <div
          style={{
            marginTop: 38,
            padding: "16px 36px",
            borderRadius: 16,
            backgroundColor: BRAND.white,
            color: BRAND.navy,
            fontSize: 24,
            fontWeight: 800,
          }}
        >
          Zyre Pharmaceuticals Corporation • ZyreMS Web &amp; Android App
        </div>
      </FadeSlide>
    </AbsoluteFill>
  );
};
