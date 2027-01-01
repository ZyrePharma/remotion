import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame, FadeSlide } from "../components/DeviceFrames";
import { BRAND } from "../theme";
import { TutorialConfig } from "./tutorialData";

export const TutorialVideo: React.FC<{ tutorial: TutorialConfig }> = ({ tutorial }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const perStepSec = tutorial.durationSec / tutorial.steps.length;
  const activeStepIdx = Math.min(tutorial.steps.length - 1, Math.floor(frame / (perStepSec * fps)));
  const activeStep = tutorial.steps[activeStepIdx];

  const logoScale = interpolate(frame, [0, 0.6 * fps], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 200 }),
    output: "perceptual-scale",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.white,
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "52px 84px 64px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              scale: logoScale,
              padding: 10,
              borderRadius: 16,
              backgroundColor: BRAND.surface,
              border: `1px solid ${BRAND.slate200}`,
            }}
          >
            <Img src={staticFile("zyre-logo.png")} style={{ width: 44, height: 44, objectFit: "contain" }} />
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 16, fontWeight: 800, color: BRAND.blue, letterSpacing: 1.2 }}>
                TUTORIAL {tutorial.number}
              </span>
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: 99,
                  backgroundColor: BRAND.navy,
                  color: BRAND.white,
                  fontSize: 13,
                  fontWeight: 800,
                }}
              >
                {tutorial.roleBadge}
              </span>
            </div>
            <h1 style={{ fontSize: 44, fontWeight: 800, color: BRAND.navy, margin: "4px 0 0", lineHeight: 1.1 }}>
              {tutorial.title}
            </h1>
          </div>
        </div>

        <div style={{ fontSize: 20, fontWeight: 700, color: BRAND.slate500 }}>
          Step {activeStepIdx + 1} of {tutorial.steps.length}
        </div>
      </div>

      {/* Main Split: Left Step List, Right Interactive Screen Preview */}
      <div style={{ display: "flex", flexDirection: "row", gap: 48, flex: 1, alignItems: "center", marginTop: 22 }}>
        {/* Left: Steps 1-4 */}
        <div style={{ width: 680, display: "flex", flexDirection: "column", gap: 16 }}>
          <FadeSlide delaySec={0.1}>
            <p style={{ fontSize: 22, color: BRAND.slate700, margin: "0 0 8px", lineHeight: 1.4 }}>{tutorial.summary}</p>
          </FadeSlide>

          {tutorial.steps.map((step, idx) => {
            const isActive = idx === activeStepIdx;
            const isDone = idx < activeStepIdx;

            return (
              <div
                key={step.title}
                style={{
                  padding: "20px 24px",
                  borderRadius: 18,
                  backgroundColor: isActive ? BRAND.navy : BRAND.surface,
                  color: isActive ? BRAND.white : BRAND.slate900,
                  border: `2px solid ${isActive ? BRAND.navy : BRAND.slate200}`,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 16,
                  boxShadow: isActive ? "0 16px 32px rgba(24, 77, 121, 0.2)" : "none",
                }}
              >
                <span
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 99,
                    backgroundColor: isActive ? BRAND.blue : isDone ? BRAND.emerald : BRAND.ice,
                    color: isActive || isDone ? BRAND.white : BRAND.navy,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 18,
                    fontWeight: 800,
                    flexShrink: 0,
                  }}
                >
                  {isDone ? "✓" : idx + 1}
                </span>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 800 }}>{step.title}</div>
                  <div
                    style={{
                      fontSize: 17,
                      marginTop: 4,
                      lineHeight: 1.4,
                      color: isActive ? "#E2E8F0" : BRAND.slate500,
                    }}
                  >
                    {step.detail}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Screen Preview Card for Active Step */}
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <BrowserFrame title={`Step ${activeStepIdx + 1}: ${activeStep.title}`} url="https://zyrems.app" width={1000} height={660}>
            <div
              style={{
                height: "100%",
                backgroundColor: BRAND.surface,
                padding: 38,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <span
                  style={{
                    display: "inline-block",
                    padding: "6px 14px",
                    borderRadius: 99,
                    backgroundColor: "#DBEAFE",
                    color: BRAND.blue,
                    fontSize: 14,
                    fontWeight: 800,
                  }}
                >
                  STEP {activeStepIdx + 1} WALKTHROUGH
                </span>
                <div style={{ fontSize: 36, fontWeight: 800, color: BRAND.navy, marginTop: 12 }}>
                  {activeStep.title}
                </div>
                <div style={{ fontSize: 22, color: BRAND.slate700, marginTop: 10, lineHeight: 1.45 }}>
                  {activeStep.detail}
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {activeStep.uiPreview.map((item, i) => (
                  <div
                    key={item}
                    style={{
                      padding: "22px 26px",
                      borderRadius: 16,
                      backgroundColor: BRAND.white,
                      border: `1px solid ${BRAND.slate200}`,
                      borderLeft: `6px solid ${i === activeStep.uiPreview.length - 1 ? BRAND.emerald : BRAND.blue}`,
                      fontSize: 22,
                      fontWeight: 700,
                      color: BRAND.slate900,
                      boxShadow: "0 8px 20px rgba(15, 23, 42, 0.04)",
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </BrowserFrame>
        </div>
      </div>

      {/* Bottom Caption / Step Bar */}
      <div
        style={{
          marginTop: 20,
          padding: "14px 26px",
          borderRadius: 14,
          backgroundColor: BRAND.slate900,
          color: BRAND.white,
          fontSize: 22,
          fontWeight: 600,
          textAlign: "center",
        }}
      >
        Step {activeStepIdx + 1}: {activeStep.detail}
      </div>
    </AbsoluteFill>
  );
};
