import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame } from "../components/DeviceFrames";
import {
  BellIcon,
  CheckIcon,
  ChevronDownIcon,
  MenuIcon,
  MoonIcon,
  PointerArrowIcon,
  PointerHandIcon,
  SearchIcon,
} from "../components/Icons";
import { PillMascot, PointDirection } from "../components/PillMascot";
import { BRAND } from "../theme";

export interface StandardStepItem {
  badge: string;
  title: string;
  detail: string;
  highlights: string[];
  mascotMood: "teaching" | "happy" | "celebrate";
  mascotPos: { x: number; y: number; dir: PointDirection };
}

export const SIDEBAR_NAV = [
  "Dashboard",
  "Live Tracking",
  "Manager Fieldworks",
  "PSR Fieldworks",
  "Clients",
  "Product Materials",
  "Proof Authentication",
  "Sales & Collections",
  "Action Requests",
  "Attendance",
  "Vehicle Mileage",
  "Nationwide Masterlists",
  "District Management",
  "Admin Management",
  "Video Meetings",
  "Reports",
];

export const TapIndicator: React.FC<{ active: boolean; progress: number; arrowFrom?: "top" | "bottom" }> = ({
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
  const handY = interpolate(progress, [0, 0.45, 0.7, 1], [18, 0, 4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });
  const arrowBounce = interpolate(progress, [0, 0.35, 0.65, 1], [-12, 4, -4, 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });
  const arrowOffsetY = arrowFrom === "top" ? -44 + arrowBounce : 44 - arrowBounce;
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
        zIndex: 50,
        opacity: overallOpacity,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 52,
          height: 52,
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
          filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.55))",
        }}
      >
        <PointerArrowIcon size={36} color="#EF4444" />
      </div>
      <div style={{ translate: `12px ${14 + handY}px`, filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.4))" }}>
        <PointerHandIcon size={32} />
      </div>
    </div>
  );
};

export interface MascotKeyframe {
  timeSec: number;
  x: number;
  y: number;
  dir: PointDirection;
}

interface TutorialShellProps {
  title: string;
  browserTitle: string;
  browserUrl: string;
  activeNav: string;
  subNavItems?: string[];
  activeSubNavIdx?: number;
  audioFolder: string;
  steps: StandardStepItem[];
  mascotKeyframes?: MascotKeyframe[];
  renderContent: (ctx: { activeStepIdx: number; stepLocalSec: number; frame: number; fps: number }) => React.ReactNode;
}

export const TutorialShell: React.FC<TutorialShellProps> = ({
  title,
  browserTitle,
  browserUrl,
  activeNav,
  subNavItems,
  activeSubNavIdx = 0,
  audioFolder,
  steps,
  mascotKeyframes,
  renderContent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const perStepSec = 10;
  const activeStepIdx = Math.min(steps.length - 1, Math.floor(frame / (perStepSec * fps)));
  const activeStep = steps[activeStepIdx];
  const stepLocalSec = (frame - activeStepIdx * perStepSec * fps) / fps;
  const timeSec = frame / fps;

  const stepCardOpacity = interpolate(stepLocalSec, [0, 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const stepCardY = interpolate(stepLocalSec, [0, 0.5], [16, 0], {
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

  // Build smooth mascot X/Y keyframes across steps (or custom sub-step keyframes)
  const keyTimes: number[] = [];
  const keyXs: number[] = [];
  const keyYs: number[] = [];
  if (mascotKeyframes && mascotKeyframes.length >= 2) {
    mascotKeyframes.forEach((kf) => {
      keyTimes.push(kf.timeSec);
      keyXs.push(kf.x);
      keyYs.push(kf.y);
    });
  } else {
    steps.forEach((s, idx) => {
      const startT = idx * perStepSec;
      const endT = (idx + 1) * perStepSec;
      keyTimes.push(startT + 0.5, endT - 0.4);
      keyXs.push(s.mascotPos.x, s.mascotPos.x);
      keyYs.push(s.mascotPos.y, s.mascotPos.y);
    });
  }

  let activeDir: PointDirection = activeStep.mascotPos.dir;
  if (mascotKeyframes && mascotKeyframes.length > 0) {
    for (let i = mascotKeyframes.length - 1; i >= 0; i--) {
      if (timeSec >= mascotKeyframes[i].timeSec) {
        activeDir = mascotKeyframes[i].dir;
        break;
      }
    }
  }

  const mascotX = interpolate(timeSec, keyTimes, keyXs, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const mascotY = interpolate(timeSec, keyTimes, keyYs, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const isMascotTalking = stepLocalSec >= 0.3 && stepLocalSec <= 9.2;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.white,
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "46px 72px 84px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* PH Male Neutral Voiceover Audio */}
      {steps.map((step, idx) => (
        <Sequence key={step.title} from={idx * perStepSec * fps} durationInFrames={perStepSec * fps}>
          <Audio src={staticFile(`audio/${audioFolder}/step-${idx + 1}.mp3`)} />
        </Sequence>
      ))}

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
            <Img src={staticFile("zyre-logo.png")} style={{ width: 42, height: 42, objectFit: "contain" }} />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, color: BRAND.blue, letterSpacing: 1.2 }}>
              ZYREMS WEB APP TUTORIAL
            </div>
            <h1 style={{ fontSize: 40, fontWeight: 800, color: BRAND.navy, margin: "2px 0 0", lineHeight: 1.1 }}>
              {title}
            </h1>
          </div>
        </div>

        <div style={{ fontSize: 20, fontWeight: 700, color: BRAND.slate500 }}>
          Step {activeStepIdx + 1} of {steps.length}
        </div>
      </div>

      {/* Main Split: Left Step Card, Right BrowserFrame */}
      <div style={{ display: "flex", flexDirection: "row", gap: 44, flex: 1, alignItems: "center", marginTop: 10 }}>
        {/* Left Panel */}
        <div style={{ width: 640, display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {steps.map((step, idx) => {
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
                  {idx < steps.length - 1 && (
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

          <div
            style={{
              padding: "30px 34px",
              borderRadius: 24,
              backgroundColor: BRAND.navy,
              color: BRAND.white,
              border: `2px solid ${BRAND.navy}`,
              boxShadow: "0 20px 44px rgba(24, 77, 121, 0.22)",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              opacity: stepCardOpacity,
              translate: `0px ${stepCardY}px`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: 99,
                  backgroundColor: "rgba(255,255,255,0.16)",
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: 0.6,
                  textTransform: "uppercase",
                }}
              >
                {activeStep.badge}
              </span>
            </div>

            <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.15 }}>{activeStep.title}</div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
              {activeStep.highlights.map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 14px",
                    borderRadius: 12,
                    backgroundColor: "rgba(255,255,255,0.1)",
                    fontSize: 16,
                    fontWeight: 700,
                    color: BRAND.white,
                  }}
                >
                  <CheckIcon size={16} color="#34D399" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel: ZyreMS Web App inside BrowserFrame */}
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <BrowserFrame title={browserTitle} url={browserUrl} width={1080} height={720}>
            <div style={{ display: "flex", width: "100%", height: "100%", backgroundColor: BRAND.surface, position: "relative" }}>
              {/* App Sidebar */}
              <div
                style={{
                  width: 210,
                  backgroundColor: BRAND.white,
                  borderRight: `1px solid ${BRAND.slate200}`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  padding: "10px 10px",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 8px 10px" }}>
                    <Img src={staticFile("zyre-logo.png")} style={{ width: 22, height: 22, objectFit: "contain" }} />
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 800, color: BRAND.navy, lineHeight: 1 }}>ZYRE</div>
                      <div style={{ fontSize: 8, color: BRAND.slate500, fontWeight: 600 }}>Pharmaceuticals</div>
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    {SIDEBAR_NAV.map((item) => {
                      const isActiveItem = item === activeNav;
                      const showSubs = isActiveItem && subNavItems && subNavItems.length > 0;
                      return (
                        <div key={item}>
                          <div
                            style={{
                              padding: "5px 9px",
                              borderRadius: 7,
                              backgroundColor: isActiveItem && !showSubs ? BRAND.navy : "transparent",
                              color: isActiveItem && !showSubs ? BRAND.white : isActiveItem ? BRAND.navy : BRAND.slate700,
                              fontSize: 11,
                              fontWeight: isActiveItem ? 700 : 500,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                            }}
                          >
                            <span>{item}</span>
                            {showSubs && <ChevronDownIcon size={11} color={BRAND.navy} />}
                          </div>

                          {showSubs && (
                            <div style={{ paddingLeft: 12, display: "flex", flexDirection: "column", gap: 2, marginTop: 2, marginBottom: 4 }}>
                              {subNavItems.map((sub, sIdx) => {
                                const isSubActive = sIdx === activeSubNavIdx;
                                return (
                                  <div
                                    key={sub}
                                    style={{
                                      padding: "4px 8px",
                                      borderRadius: 6,
                                      fontSize: 10,
                                      fontWeight: isSubActive ? 700 : 500,
                                      backgroundColor: isSubActive ? BRAND.navy : "transparent",
                                      color: isSubActive ? BRAND.white : BRAND.slate500,
                                    }}
                                  >
                                    {sub}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{
                    padding: "6px 8px",
                    borderRadius: 7,
                    border: `1px solid ${BRAND.slate200}`,
                    fontSize: 10,
                    fontWeight: 700,
                    color: BRAND.navy,
                    textAlign: "center",
                  }}
                >
                  Download App
                </div>
              </div>

              {/* Main Right Area */}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", position: "relative" }}>
                {/* Top App Bar */}
                <div
                  style={{
                    height: 46,
                    backgroundColor: BRAND.white,
                    borderBottom: `1px solid ${BRAND.slate200}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 18px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <MenuIcon size={15} color={BRAND.slate500} />
                    <div
                      style={{
                        width: 240,
                        height: 28,
                        borderRadius: 8,
                        border: `1px solid ${BRAND.slate200}`,
                        backgroundColor: BRAND.surface,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "0 10px",
                        fontSize: 10,
                        color: BRAND.slate500,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <SearchIcon size={11} color={BRAND.slate500} />
                        <span>Search doctors, outlets, visits...</span>
                      </div>
                      <span style={{ fontSize: 9, padding: "1px 4px", borderRadius: 4, border: `1px solid ${BRAND.slate200}` }}>
                        ⌘K
                      </span>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <BellIcon size={15} color={BRAND.slate700} />
                    <MoonIcon size={15} color={BRAND.slate700} />
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 99,
                        border: `2px solid ${BRAND.navy}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 10,
                        fontWeight: 800,
                        color: BRAND.navy,
                      }}
                    >
                      Z
                    </div>
                  </div>
                </div>

                {/* Dynamic Screen Content */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                  {renderContent({ activeStepIdx, stepLocalSec, frame, fps })}
                </div>
              </div>
            </div>
          </BrowserFrame>
        </div>
      </div>

      {/* Bottom Subtitle Bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 24,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
          zIndex: 55,
          opacity: stepCardOpacity,
        }}
      >
        <div
          style={{
            maxWidth: 1380,
            backgroundColor: "rgba(15, 23, 42, 0.9)",
            color: BRAND.white,
            padding: "12px 28px",
            borderRadius: 14,
            fontSize: 22,
            fontWeight: 600,
            lineHeight: 1.35,
            textAlign: "center",
            boxShadow: "0 12px 30px rgba(15, 23, 42, 0.25)",
          }}
        >
          {activeStep.detail}
        </div>
      </div>

      {/* Floating Animated Pill Mascot */}
      <div
        style={{
          position: "absolute",
          left: mascotX,
          top: mascotY,
          zIndex: 60,
          pointerEvents: "none",
          filter: "drop-shadow(0 14px 24px rgba(15, 23, 42, 0.25))",
        }}
      >
        <PillMascot
          pointDirection={activeDir}
          mood={activeStep.mascotMood}
          isTalking={isMascotTalking}
          size={136}
        />
      </div>
    </AbsoluteFill>
  );
};
