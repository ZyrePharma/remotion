import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { StickFigure, StickFigureAction } from "../components/StickFigure";
import { BRAND } from "../theme";

const SHOWCASE_POSES: {
  action: StickFigureAction;
  label: string;
  bubble: string;
  color: string;
}[] = [
  { action: "wave", label: "Wave", bubble: "Hi! I'm a PSR", color: BRAND.navy },
  { action: "walk", label: "Walk", bubble: "Visiting clinics...", color: BRAND.blue },
  { action: "phone", label: "Quick Proof", bubble: "GPS + Selfie ✓", color: BRAND.emerald },
  { action: "point", label: "Point", bubble: "Look here!", color: BRAND.amber },
  { action: "type", label: "Admin / DSM", bubble: "Approving PO...", color: BRAND.navyDark },
  { action: "celebrate", label: "Celebrate", bubble: "Synced!", color: BRAND.emerald },
];

export const StickFigureDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // Walking character moving across the bottom track
  const walkX = interpolate(sec, [0, 8], [-160, 1980], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.surface,
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "56px 72px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <div style={{ fontSize: 16, fontWeight: 800, color: BRAND.blue, letterSpacing: 1.5 }}>
          REUSABLE CHARACTER COMPONENT
        </div>
        <h1 style={{ fontSize: 48, fontWeight: 800, color: BRAND.navy, margin: "6px 0 0" }}>
          Animated Stick Figures for ZyreMS Scenes
        </h1>
      </div>

      {/* Grid of all available actions */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: 24,
          alignItems: "end",
        }}
      >
        {SHOWCASE_POSES.map((pose) => (
          <div
            key={pose.action}
            style={{
              backgroundColor: BRAND.white,
              borderRadius: 20,
              border: `1px solid ${BRAND.slate200}`,
              padding: "28px 16px 22px",
              display: "flex",
              justifyContent: "center",
              boxShadow: "0 10px 25px rgba(15, 23, 42, 0.05)",
            }}
          >
            <StickFigure
              action={pose.action}
              size={220}
              accentColor={pose.color}
              label={pose.label}
              speechBubble={pose.bubble}
            />
          </div>
        ))}
      </div>

      {/* Bottom walking track demo */}
      <div
        style={{
          position: "relative",
          height: 200,
          borderRadius: 20,
          backgroundColor: BRAND.white,
          border: `1px solid ${BRAND.slate200}`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            bottom: 22,
            left: 0,
            right: 0,
            height: 3,
            backgroundColor: BRAND.slate200,
          }}
        />
        <div style={{ position: "absolute", bottom: 12, left: walkX }}>
          <StickFigure
            action="walk"
            size={150}
            label="PSR Field Visit"
            speechBubble="On my way to Doctor's Clinic"
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
