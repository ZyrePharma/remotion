import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TabletFrame } from "../components/DeviceFrames";
import {
  BellIcon,
  CalendarIcon,
  CameraIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ClockIcon,
  ImagePlusIcon,
  MapPinIcon,
  MenuIcon,
  MoonIcon,
  PenLineIcon,
  PointerArrowIcon,
  PointerHandIcon,
  RotateCwIcon,
  SearchIcon,
  StethoscopeIcon,
  SwitchCameraIcon,
  Undo2Icon,
  UserIcon,
  XIcon,
} from "../components/Icons";
import { BRAND } from "../theme";

const STEPS = [
  {
    title: "1. Open Quick Proof",
    detail: "Click Add Proof in the top header (desktop) or tap the primary Camera FAB (mobile/tablet).",
  },
  {
    title: "2. Detailing Aids & Signature Mode",
    detail: "Tap Detailing Aids (top-left) to present product slides, or toggle the top-center pill to switch to Signature Mode.",
  },
  {
    title: "3. Pick Proof Type, Capture or Upload",
    detail: "Swipe the mode dial to pick a proof type, tap the Shutter to capture—or tap Upload from Gallery (bottom-right) to pick an existing photo.",
  },
  {
    title: "4. Save Picture for Later (Drafts)",
    detail: "Need to submit later? Tap Save Draft (top-right) to store your watermarked proof safely in Drafts.",
  },
  {
    title: "5. Preview Watermark & Confirm",
    detail: "Verify the GPS, date & time watermark, then tap the blue checkmark to proceed to the form.",
  },
  {
    title: "6. Complete Form & Submit",
    detail: "Check the captured proof preview at the top, fill in the required fields below, and tap Submit.",
  },
];

const PROOF_MODES = ["Attendance", "Visit", "Incidental Call", "Odometer", "Purchase Order", "Collection"];

const TapIndicator: React.FC<{ active: boolean; progress: number; arrowFrom?: "top" | "bottom" }> = ({
  active,
  progress,
  arrowFrom = "top",
}) => {
  if (!active) {
    return null;
  }

  const overallOpacity = interpolate(progress, [0, 0.15, 0.85, 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringScale = interpolate(progress, [0.3, 0.9], [0.6, 1.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const ringOpacity = interpolate(progress, [0.3, 0.9], [0.9, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const handY = interpolate(progress, [0, 0.45, 0.7, 1], [20, 0, 4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });
  const arrowBounce = interpolate(progress, [0, 0.35, 0.65, 1], [-14, 5, -5, 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });
  const arrowScale = interpolate(progress, [0, 0.35, 0.65, 1], [0.95, 1.18, 1.04, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });
  const arrowOffsetY = arrowFrom === "top" ? -56 + arrowBounce : 54 - arrowBounce;
  const arrowRotation = arrowFrom === "top" ? "0deg" : "180deg";

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 40,
        opacity: overallOpacity,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 66,
          height: 66,
          borderRadius: 99,
          border: "4px solid #EF4444",
          scale: ringScale,
          opacity: ringOpacity,
        }}
      />
      <div
        style={{
          position: "absolute",
          translate: `0px ${arrowOffsetY}px`,
          rotate: arrowRotation,
          scale: arrowScale,
          filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.65)) drop-shadow(0 0 8px rgba(239,68,68,0.65))",
        }}
      >
        <PointerArrowIcon size={48} color="#EF4444" />
      </div>
      <div style={{ translate: `14px ${18 + handY}px`, filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.4))" }}>
        <PointerHandIcon size={40} />
      </div>
    </div>
  );
};

const WatermarkOverlay: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const textShadow = "0 1px 4px rgba(0,0,0,0.85), 0 0 2px rgba(0,0,0,0.9)";
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 2,
        padding: compact ? 10 : 14,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: "#FFFFFF",
        pointerEvents: "none",
      }}
    >
      {/* Top-right: Account name + user icon */}
      <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 5, textShadow }}>
        <span style={{ fontSize: compact ? 11 : 13, fontWeight: 700 }}>Test Account</span>
        <UserIcon size={compact ? 12 : 14} color="#FFFFFF" strokeWidth={2.2} />
      </div>

      {/* Bottom-left: Zyre logo + Time + Date + Location (no black box) */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: compact ? 3 : 4, textShadow }}>
        <Img
          src={staticFile("zyre-logo.png")}
          style={{
            width: compact ? 26 : 36,
            height: compact ? 26 : 36,
            objectFit: "contain",
            marginBottom: 2,
            filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.65))",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <ClockIcon size={compact ? 15 : 19} color="#FFFFFF" strokeWidth={2.4} />
          <span style={{ fontSize: compact ? 17 : 23, fontWeight: 900, letterSpacing: -0.3, lineHeight: 1 }}>
            10:17PM
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <CalendarIcon size={compact ? 11 : 13} color="#FFFFFF" strokeWidth={2.2} />
          <span style={{ fontSize: compact ? 11 : 13, fontWeight: 700 }}>December 20, 2026</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <MapPinIcon size={compact ? 11 : 13} color="#FFFFFF" strokeWidth={2.2} />
          <span style={{ fontSize: compact ? 10 : 12, fontWeight: 600 }}>Kimantong, Daraga, Albay</span>
        </div>
      </div>
    </div>
  );
};

export const QuickProofTutorial: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const perStepSec = 10; // 6 steps * 10s = 60s
  const activeStepIdx = Math.min(STEPS.length - 1, Math.floor(frame / (perStepSec * fps)));
  const activeStep = STEPS[activeStepIdx];

  const stepLocalSec = (frame - activeStepIdx * perStepSec * fps) / fps;
  const isTapping = stepLocalSec >= 6.8;
  const tapProgress = Math.max(0, Math.min(1, (stepLocalSec - 6.8) / 2.4));
  const buttonTapScale = isTapping
    ? interpolate(tapProgress, [0.3, 0.55, 0.85], [1, 0.9, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 1;

  const isSignatureMode = activeStepIdx === 1 && stepLocalSec >= 4.8;
  const signatureDrawProgress = isSignatureMode
    ? interpolate(stepLocalSec, [5.0, 6.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) })
    : 0;
  const isGalleryTap = activeStepIdx === 2 && stepLocalSec >= 3.6 && stepLocalSec < 6.4;
  const galleryTapProgress = Math.max(0, Math.min(1, (stepLocalSec - 3.6) / 2.4));

  const stepCardOpacity = interpolate(stepLocalSec, [0, 0.55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const stepCardY = interpolate(stepLocalSec, [0, 0.55], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const screenOpacity = interpolate(stepLocalSec, [0, 0.45], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const logoScale = interpolate(frame, [0, 0.6 * fps], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 200 }),
    output: "perceptual-scale",
  });

  const activeModeIdx = activeStepIdx === 2 ? Math.min(PROOF_MODES.length - 1, Math.floor(stepLocalSec / 0.65)) : 1;

  const isCameraOrPreviewScreen = activeStepIdx >= 1 && activeStepIdx <= 4;
  const isPreviewScreen = activeStepIdx === 3 || activeStepIdx === 4;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.white,
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "46px 84px 54px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Step Voiceover Audio (PH English) */}
      {STEPS.map((step, idx) => (
        <Sequence key={step.title} from={idx * perStepSec * fps} durationInFrames={perStepSec * fps}>
          <Audio src={staticFile(`audio/quick-proof/step-${idx + 1}.mp3`)} />
        </Sequence>
      ))}

      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ scale: logoScale, padding: 10, borderRadius: 16, backgroundColor: BRAND.surface, border: `1px solid ${BRAND.slate200}` }}>
            <Img src={staticFile("zyre-logo.png")} style={{ width: 44, height: 44, objectFit: "contain" }} />
          </div>
          <h1 style={{ fontSize: 42, fontWeight: 800, color: BRAND.navy, margin: 0, lineHeight: 1.1 }}>
            How to Submit Quick Proof
          </h1>
        </div>

        <div style={{ fontSize: 20, fontWeight: 700, color: BRAND.slate500 }}>
          Step {activeStepIdx + 1} of {STEPS.length}
        </div>
      </div>

      {/* Main Split: Left Active Step (one at a time), Right Actual Quick Proof UI inside Portrait Tablet */}
      <div style={{ display: "flex", flexDirection: "row", gap: 56, flex: 1, alignItems: "center", marginTop: 14 }}>
        <div style={{ width: 740, display: "flex", flexDirection: "column", gap: 28 }}>
          {/* Compact Step Progress Indicator */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {STEPS.map((step, idx) => {
              const isActive = idx === activeStepIdx;
              const isDone = idx < activeStepIdx;
              return (
                <React.Fragment key={step.title}>
                  <div
                    style={{
                      width: isActive ? 44 : 36,
                      height: isActive ? 44 : 36,
                      borderRadius: 99,
                      backgroundColor: isActive ? BRAND.navy : isDone ? BRAND.emerald : BRAND.surface,
                      color: isActive || isDone ? BRAND.white : BRAND.slate500,
                      border: `2px solid ${isActive ? BRAND.blue : isDone ? BRAND.emerald : BRAND.slate200}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 16,
                      fontWeight: 800,
                      boxShadow: isActive ? "0 8px 18px rgba(24, 77, 121, 0.22)" : "none",
                    }}
                  >
                    {isDone ? <CheckIcon size={16} color={BRAND.white} /> : idx + 1}
                  </div>
                  {idx < STEPS.length - 1 && (
                    <div
                      style={{
                        flex: 1,
                        height: 4,
                        borderRadius: 99,
                        backgroundColor: isDone ? BRAND.emerald : BRAND.slate200,
                      }}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Single Focused Active Step Card */}
          <div
            style={{
              padding: "38px 40px",
              borderRadius: 24,
              backgroundColor: BRAND.navy,
              color: BRAND.white,
              border: `2px solid ${BRAND.navy}`,
              boxShadow: "0 20px 44px rgba(24, 77, 121, 0.22)",
              display: "flex",
              flexDirection: "column",
              gap: 20,
              opacity: stepCardOpacity,
              translate: `0px ${stepCardY}px`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span
                style={{
                  padding: "6px 14px",
                  borderRadius: 99,
                  backgroundColor: BRAND.blue,
                  color: BRAND.white,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: 0.6,
                }}
              >
                STEP {activeStepIdx + 1} OF {STEPS.length}
              </span>
              <span style={{ fontSize: 15, fontWeight: 600, color: "#93C5FD" }}>
                Look at the tablet screen →
              </span>
            </div>

            <div style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.15 }}>
              {activeStep.title.replace(/^\d+\.\s*/, "")}
            </div>

            <div style={{ fontSize: 23, lineHeight: 1.45, color: "#E2E8F0", fontWeight: 500 }}>
              {activeStep.detail}
            </div>
          </div>
        </div>

        {/* Right: Portrait TabletFrame */}
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <TabletFrame width={520} height={740}>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", opacity: screenOpacity }}>
            {activeStepIdx === 0 && (
              <div style={{ flex: 1, backgroundColor: "#F1F5F9", display: "flex", flexDirection: "column", position: "relative" }}>
                <div style={{ backgroundColor: BRAND.ice, borderBottom: `1px solid ${BRAND.slate200}`, padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
                    <div style={{ width: 30, height: 30, borderRadius: 8, backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, display: "flex", alignItems: "center", justifyContent: "center", color: BRAND.slate700 }}>
                      <MenuIcon size={15} />
                    </div>
                    <div style={{ flex: 1, height: 32, borderRadius: 16, backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, padding: "0 10px", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 11, color: BRAND.slate500 }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", overflow: "hidden" }}>
                        <SearchIcon size={13} color={BRAND.slate500} />
                        <span>Search doctors, outlets, visits...</span>
                      </span>
                      <span style={{ padding: "2px 6px", borderRadius: 6, backgroundColor: "#F1F5F9", border: `1px solid ${BRAND.slate200}`, fontSize: 10, fontWeight: 700 }}>⌘K</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, color: BRAND.slate700 }}>
                    <BellIcon size={16} />
                    <MoonIcon size={16} />
                    <span style={{ width: 28, height: 28, borderRadius: 99, backgroundColor: "#E2E8F0", color: BRAND.slate900, fontSize: 10, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      TA
                    </span>
                  </div>
                </div>

                <div style={{ flex: 1, padding: "18px 18px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontSize: 18, fontWeight: 800, color: BRAND.slate900 }}>
                        Good evening, <span style={{ color: BRAND.blue }}>Test Account</span>
                      </div>
                      <div style={{ fontSize: 11, color: BRAND.slate500, marginTop: 3, display: "flex", alignItems: "center", gap: 6 }}>
                        <span>Sunday, December 20, 2026 •</span>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
                          <MapPinIcon size={12} color={BRAND.slate500} />
                          Territory: CGMA4
                        </span>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: BRAND.slate700 }}>
                      <span>Period:</span>
                      <span style={{ padding: "5px 10px", borderRadius: 10, backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, fontWeight: 700 }}>
                        This Month ▾
                      </span>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    {[
                      { label: "CALL REACH", value: "21.7%", color: "#0284C7", pct: "22%" },
                      { label: "CALL CONCENTRATION", value: "0.0%", color: "#C026D3", pct: "0%" },
                      { label: "CALL VOLUME", value: "14.7%", color: "#E11D48", pct: "15%" },
                      { label: "ACTUAL VS TARGET", value: "5 / 34", sub: "calls", color: "#7C3AED", pct: null },
                    ].map((kpi) => (
                      <div key={kpi.label} style={{ backgroundColor: BRAND.white, borderRadius: 14, padding: "14px 16px", border: `1px solid ${BRAND.slate200}`, boxShadow: "0 2px 6px rgba(15,23,42,0.04)" }}>
                        <div style={{ fontSize: 10, fontWeight: 800, color: BRAND.navy, letterSpacing: 0.4 }}>{kpi.label}</div>
                        <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 8 }}>
                          <span style={{ fontSize: 28, fontWeight: 800, color: kpi.color }}>{kpi.value}</span>
                          {kpi.sub && <span style={{ fontSize: 11, color: BRAND.slate500, fontWeight: 600 }}>{kpi.sub}</span>}
                        </div>
                        {kpi.pct !== null && (
                          <div style={{ marginTop: 10, height: 5, borderRadius: 99, backgroundColor: "#F1F5F9", overflow: "hidden" }}>
                            <div style={{ width: kpi.pct, height: "100%", borderRadius: 99, backgroundColor: kpi.color }} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                    {[
                      { label: "TOTAL CLIENTS", value: "23", color: "#0284C7" },
                      { label: "DOCTOR CLIENTS", value: "23", color: "#10B981" },
                      { label: "TRADE OUTLETS", value: "0", color: "#F59E0B" },
                    ].map((c) => (
                      <div key={c.label} style={{ backgroundColor: BRAND.white, borderRadius: 14, padding: "14px 14px", border: `1px solid ${BRAND.slate200}`, boxShadow: "0 2px 6px rgba(15,23,42,0.04)" }}>
                        <div style={{ fontSize: 9.5, fontWeight: 800, color: BRAND.navy }}>{c.label}</div>
                        <div style={{ fontSize: 26, fontWeight: 800, color: c.color, marginTop: 8 }}>{c.value}</div>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, flex: 1 }}>
                    {["Doctor Specialties", "Account Type"].map((title) => (
                      <div key={title} style={{ backgroundColor: BRAND.white, borderRadius: 14, padding: 14, border: `1px solid ${BRAND.slate200}`, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: BRAND.slate900 }}>{title}</div>
                        <div style={{ alignSelf: "center", width: 72, height: 72, borderRadius: 99, border: "14px solid #0F766E", borderTopColor: "#F59E0B", borderRightColor: "#10B981" }} />
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    position: "absolute",
                    right: 18,
                    bottom: 18,
                    width: 56,
                    height: 56,
                    borderRadius: 99,
                    backgroundColor: BRAND.navy,
                    color: BRAND.white,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: isTapping ? "3px solid #FBBF24" : "2px solid rgba(255,255,255,0.2)",
                    boxShadow: isTapping ? "0 0 0 6px rgba(251, 191, 36, 0.35)" : "0 10px 24px rgba(24, 77, 121, 0.45)",
                    scale: buttonTapScale,
                  }}
                >
                  <CameraIcon size={24} color={BRAND.white} />
                  <TapIndicator active={isTapping} progress={tapProgress} />
                </div>
              </div>
            )}

            {isCameraOrPreviewScreen && (
              <div style={{ flex: 1, backgroundColor: "#000000", color: BRAND.white, padding: "24px 16px 20px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                {/* Top Bar matching create.blade.php */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                  <span
                    style={{
                      position: "relative",
                      padding: "6px 12px",
                      borderRadius: 99,
                      backgroundColor: BRAND.blue,
                      fontSize: 11,
                      fontWeight: 700,
                      border: activeStepIdx === 1 && !isSignatureMode ? "2px solid #FBBF24" : "2px solid transparent",
                      boxShadow: activeStepIdx === 1 && !isSignatureMode ? "0 0 0 4px rgba(251, 191, 36, 0.3)" : "none",
                    }}
                  >
                    Detailing Aids
                    {activeStepIdx === 1 && !isSignatureMode && (
                      <TapIndicator
                        active={stepLocalSec >= 1.2 && stepLocalSec < 4.5}
                        progress={Math.max(0, Math.min(1, (stepLocalSec - 1.2) / 2.8))}
                        arrowFrom="bottom"
                      />
                    )}
                  </span>

                  <div
                    style={{
                      position: "relative",
                      display: "flex",
                      padding: 3,
                      borderRadius: 99,
                      backgroundColor: "rgba(255,255,255,0.12)",
                      gap: 4,
                      border: activeStepIdx === 1 && isSignatureMode ? "2px solid #FBBF24" : "2px solid transparent",
                      boxShadow: activeStepIdx === 1 && isSignatureMode ? "0 0 0 4px rgba(251, 191, 36, 0.3)" : "none",
                    }}
                  >
                    <span style={{ padding: "5px 9px", borderRadius: 99, backgroundColor: isSignatureMode ? "transparent" : BRAND.blue, display: "inline-flex", alignItems: "center" }}>
                      <CameraIcon size={13} color={BRAND.white} />
                    </span>
                    <span style={{ padding: "5px 9px", borderRadius: 99, backgroundColor: isSignatureMode ? BRAND.blue : "transparent", opacity: isSignatureMode ? 1 : 0.8, display: "inline-flex", alignItems: "center" }}>
                      <PenLineIcon size={13} color={BRAND.white} />
                    </span>
                    {activeStepIdx === 1 && <TapIndicator active={isTapping} progress={tapProgress} arrowFrom="bottom" />}
                  </div>

                  <span
                    style={{
                      position: "relative",
                      padding: "6px 12px",
                      borderRadius: 99,
                      backgroundColor: "rgba(245, 158, 11, 0.22)",
                      border: activeStepIdx === 3 && isTapping ? "2px solid #FBBF24" : "1px solid rgba(251, 191, 36, 0.4)",
                      boxShadow: activeStepIdx === 3 && isTapping ? "0 0 0 5px rgba(251, 191, 36, 0.35)" : "none",
                      color: "#FDE68A",
                      fontSize: 11,
                      fontWeight: 700,
                      scale: activeStepIdx === 3 ? buttonTapScale : 1,
                    }}
                  >
                    {isPreviewScreen ? "Save Draft" : "Drafts"}
                    {activeStepIdx === 3 && <TapIndicator active={isTapping} progress={tapProgress} arrowFrom="bottom" />}
                  </span>
                </div>

                {/* Center Stage: Signature Pad (Step 2 part 2) OR Camera / Captured Selfie */}
                {isSignatureMode ? (
                  <div style={{ flex: 1, margin: "14px 0", borderRadius: 20, backgroundColor: BRAND.white, overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "space-between", border: `1px solid ${BRAND.slate200}` }}>
                    <div style={{ padding: "10px 14px", backgroundColor: "#F1F5F9", borderBottom: `1px solid ${BRAND.slate200}`, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12 }}>
                      <span style={{ fontWeight: 700, color: BRAND.slate700 }}>Sign inside the box below</span>
                      <span style={{ fontWeight: 700, color: BRAND.rose }}>Clear</span>
                    </div>
                    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="260" height="110" viewBox="0 0 260 110" fill="none">
                        <path
                          d="M20 75 C45 20, 70 95, 95 45 C115 15, 130 85, 165 40 C185 20, 200 70, 240 50"
                          stroke="#0F172A"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeDasharray={360}
                          strokeDashoffset={360 * (1 - signatureDrawProgress)}
                        />
                      </svg>
                    </div>
                    <div style={{ margin: 12, padding: 10, borderRadius: 10, backgroundColor: "rgba(15, 23, 42, 0.85)", fontSize: 11, color: BRAND.white }}>
                      <strong>Signature Mode</strong> • GPS &amp; Timestamp Watermarked
                    </div>
                  </div>
                ) : (
                  <div style={{ flex: 1, margin: "14px 0", borderRadius: 20, backgroundColor: "#0F172A", border: "1px solid rgba(255,255,255,0.16)", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <Img
                      src={staticFile("samples/visit-selfie.jpg")}
                      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                    />

                    {isPreviewScreen ? (
                      <WatermarkOverlay />
                    ) : (
                      <>
                        <div style={{ position: "relative", zIndex: 2, padding: 14, display: "flex", justifyContent: "space-between", fontSize: 11, fontWeight: 700, color: "#FFFFFF" }}>
                          <span style={{ padding: "4px 10px", borderRadius: 99, backgroundColor: "rgba(0,0,0,0.55)" }}>
                            LIVE CAMERA
                          </span>
                          <span style={{ padding: "4px 10px", borderRadius: 99, backgroundColor: "rgba(0,0,0,0.55)", display: "inline-flex", alignItems: "center", gap: 5 }}>
                            <SwitchCameraIcon size={14} color={BRAND.white} />
                          </span>
                        </div>
                        <div style={{ position: "relative", zIndex: 2, margin: 12, padding: "8px 12px", borderRadius: 10, backgroundColor: "rgba(0,0,0,0.55)", fontSize: 12, fontWeight: 600, color: "#E2E8F0", textAlign: "center" }}>
                          {activeStepIdx === 1
                            ? "Open Detailing Aids or switch to Signature"
                            : isGalleryTap
                              ? "Tap Gallery icon to upload an existing photo"
                              : "Or tap the Shutter button to capture proof"}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Mode Strip + Action Row */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      gap: 14,
                      marginBottom: 12,
                      overflow: "hidden",
                      padding: "6px 12px",
                      borderRadius: 12,
                      border: activeStepIdx === 2 ? "2px solid #EF4444" : "2px solid transparent",
                      backgroundColor: activeStepIdx === 2 ? "rgba(239, 68, 68, 0.14)" : "transparent",
                      boxShadow: activeStepIdx === 2 ? "0 0 0 4px rgba(239, 68, 68, 0.25)" : "none",
                    }}
                  >
                    {PROOF_MODES.slice(Math.max(0, activeModeIdx - 1), activeModeIdx + 2).map((label) => {
                      const selected = label === PROOF_MODES[activeModeIdx];
                      return (
                        <div key={label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                          <span style={{ width: 16, height: 2.5, borderRadius: 99, backgroundColor: selected ? BRAND.blue : "transparent" }} />
                          <span style={{ fontSize: 12, fontWeight: selected ? 800 : 500, color: selected ? "#3B82F6" : "rgba(255,255,255,0.7)", whiteSpace: "nowrap" }}>
                            {label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 16px" }}>
                    <div style={{ width: 40, height: 40, borderRadius: 99, backgroundColor: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <XIcon size={18} color={BRAND.white} />
                    </div>

                    {isPreviewScreen ? (
                      <div
                        style={{
                          position: "relative",
                          width: 64,
                          height: 64,
                          borderRadius: 99,
                          border: activeStepIdx === 4 && isTapping ? "3px solid #FBBF24" : "3px solid #3B82F6",
                          padding: 4,
                          display: "flex",
                          boxShadow: activeStepIdx === 4 && isTapping ? "0 0 0 6px rgba(251, 191, 36, 0.35)" : "none",
                          scale: activeStepIdx === 4 ? buttonTapScale : 1,
                        }}
                      >
                        <div style={{ flex: 1, borderRadius: 99, backgroundColor: "#3B82F6", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <CheckIcon size={26} color={BRAND.white} />
                        </div>
                        {activeStepIdx === 4 && <TapIndicator active={isTapping} progress={tapProgress} />}
                      </div>
                    ) : (
                      <div
                        style={{
                          position: "relative",
                          width: 64,
                          height: 64,
                          borderRadius: 99,
                          border: activeStepIdx === 2 && isTapping ? "3px solid #FBBF24" : "3px solid #FFFFFF",
                          padding: 4,
                          display: "flex",
                          boxShadow: activeStepIdx === 2 && isTapping ? "0 0 0 6px rgba(251, 191, 36, 0.35)" : "none",
                          scale: activeStepIdx === 2 ? buttonTapScale : 1,
                        }}
                      >
                        <div style={{ flex: 1, borderRadius: 99, backgroundColor: isSignatureMode ? "#3B82F6" : "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          {isSignatureMode && <CheckIcon size={24} color={BRAND.white} />}
                        </div>
                        {activeStepIdx === 2 && <TapIndicator active={isTapping} progress={tapProgress} />}
                      </div>
                    )}

                    <div
                      style={{
                        position: "relative",
                        width: 40,
                        height: 40,
                        borderRadius: 12,
                        backgroundColor: "rgba(255,255,255,0.12)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: isGalleryTap ? "2px solid #FBBF24" : "2px solid transparent",
                        boxShadow: isGalleryTap ? "0 0 0 5px rgba(251, 191, 36, 0.35)" : "none",
                      }}
                    >
                      {isPreviewScreen ? <RotateCwIcon size={18} color={BRAND.white} /> : <ImagePlusIcon size={18} color={BRAND.white} />}
                      {activeStepIdx === 2 && (
                        <TapIndicator
                          active={isGalleryTap}
                          progress={galleryTapProgress}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeStepIdx === 5 && (
              <div style={{ flex: 1, backgroundColor: BRAND.surface, padding: "20px 18px 16px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 18, fontWeight: 800, color: BRAND.slate900 }}>Add Visit</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: BRAND.slate700, display: "inline-flex", alignItems: "center", gap: 5 }}>
                      <Undo2Icon size={13} color={BRAND.slate700} />
                      <span>Go Back</span>
                    </span>
                  </div>

                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: BRAND.slate700, marginBottom: 6 }}>
                      Proof <span style={{ color: "#EF4444" }}>*</span>
                    </div>
                    <div style={{ position: "relative", height: 225, borderRadius: 14, backgroundColor: "#0F172A", overflow: "hidden" }}>
                      <Img
                        src={staticFile("samples/visit-selfie.jpg")}
                        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                      />
                      <WatermarkOverlay compact />
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: BRAND.slate700, marginBottom: 5 }}>
                      Client Name<span style={{ color: "#EF4444" }}>*</span>
                    </div>
                    <div style={{ backgroundColor: BRAND.white, borderRadius: 10, padding: "10px 12px", border: `1px solid ${BRAND.slate200}`, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, color: BRAND.slate500 }}>
                      <span>Search client by name...</span>
                      <ChevronDownIcon size={14} color={BRAND.slate500} />
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: BRAND.slate700, marginBottom: 5 }}>
                      Product/s Sample Given
                    </div>
                    <div style={{ backgroundColor: BRAND.white, borderRadius: 10, padding: "10px 12px", border: `1px solid ${BRAND.slate200}`, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, color: BRAND.slate700 }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                        <StethoscopeIcon size={15} color={BRAND.slate500} />
                        <span>Select Product/Sample</span>
                      </span>
                      <ChevronRightIcon size={14} color={BRAND.slate500} />
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: BRAND.slate700, marginBottom: 5 }}>
                      Remarks
                    </div>
                    <div style={{ backgroundColor: BRAND.white, borderRadius: 10, padding: "10px 12px", minHeight: 54, border: `1px solid ${BRAND.slate200}`, fontSize: 12, color: BRAND.slate500 }}>
                      Write your remarks for this visit here.
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    position: "relative",
                    padding: "12px 14px",
                    borderRadius: 10,
                    backgroundColor: "#2563EB",
                    color: BRAND.white,
                    textAlign: "center",
                    fontSize: 14,
                    fontWeight: 700,
                    border: isTapping ? "2px solid #FBBF24" : "none",
                    boxShadow: isTapping ? "0 0 0 6px rgba(251, 191, 36, 0.35)" : "none",
                    scale: buttonTapScale,
                  }}
                >
                  Submit
                  <TapIndicator active={isTapping} progress={tapProgress} />
                </div>
              </div>
            )}
            </div>
          </TabletFrame>
        </div>
      </div>

      {/* Bottom Caption */}
      <div
        style={{
          marginTop: 14,
          padding: "14px 26px",
          borderRadius: 14,
          backgroundColor: BRAND.slate900,
          color: BRAND.white,
          fontSize: 21,
          fontWeight: 600,
          textAlign: "center",
        }}
      >
        {activeStep.detail}
      </div>
    </AbsoluteFill>
  );
};
