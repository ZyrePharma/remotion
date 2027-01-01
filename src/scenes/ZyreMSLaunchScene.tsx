import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame, PhoneFrame } from "../components/DeviceFrames";
import {
  AlertTriangleIcon,
  CalendarIcon,
  CameraIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  PillIcon,
  XIcon,
} from "../components/Icons";
import { BRAND } from "../theme";

const TOTAL_DURATION_SEC = 72;
const CROSSFADE_SEC = 0.5;

const ACTS = [
  { id: "act-1", startSec: 0, durationSec: 23.5 },
  { id: "act-2", startSec: 23.5, durationSec: 7.0 },
  { id: "act-3", startSec: 30.5, durationSec: 20.5 },
  { id: "act-4", startSec: 51.0, durationSec: 15.5 },
  { id: "act-5", startSec: 66.5, durationSec: 5.5 },
] as const;

const PRESENTATION_SUBTITLES = [
  // Act 1 (0–23.5s, audio 22.49s)
  { startSec: 0.0, endSec: 2.3, text: "Fieldwork shouldn't feel like guesswork." },
  { startSec: 2.3, endSec: 6.3, text: "With the old Marki tool, low clinic signal meant failed uploads." },
  { startSec: 6.3, endSec: 12.4, text: "For PSRs, photos sat disconnected from itineraries, orders, and detailing aids." },
  { startSec: 12.4, endSec: 16.8, text: "For managers, there was no live tracking or fast onboarding." },
  { startSec: 16.8, endSec: 22.8, text: "And for admins, manual spreadsheets and zero accounting sync slowed everything down." },
  // Act 2 (23.5–30.5s, audio 6.12s)
  { startSec: 23.5, endSec: 25.0, text: "Meet ZyreMS." },
  { startSec: 25.0, endSec: 29.8, text: "One connected platform built for fieldwork, supervision, and accounting." },
  // Act 3 (30.5–51.0s, audio 18.94s)
  { startSec: 30.5, endSec: 35.8, text: "Capture quick proofs once with automatic GPS and timestamp watermarks, even completely offline." },
  { startSec: 35.8, endSec: 40.5, text: "Present detailing aids in-call, track team locations live on the map," },
  { startSec: 40.5, endSec: 43.8, text: "and automatically scan for proof anomalies." },
  { startSec: 43.8, endSec: 49.8, text: "Every order, delivery, receivable, and collection syncs directly with Zyre Accounting." },
  // Act 4 (51.0–66.5s, audio 14.52s)
  { startSec: 51.0, endSec: 54.6, text: "PSRs close calls faster with zero lost proofs." },
  { startSec: 54.6, endSec: 58.6, text: "DSMs get real-time visibility and instant approvals." },
  { startSec: 58.6, endSec: 65.8, text: "And Finance eliminates manual encoding with one-click Form 2021-04 and Excel reports." },
  // Act 5 (66.5–72.0s, audio 3.86s)
  { startSec: 66.5, endSec: 71.0, text: "ZyreMS. Built for the field. Connected to accounting." },
] as const;

const ActCrossfade: React.FC<{
  durationInFrames: number;
  fadeIn?: boolean;
  fadeOut?: boolean;
  children: React.ReactNode;
}> = ({ durationInFrames, fadeIn = true, fadeOut = true, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeFrames = Math.round(CROSSFADE_SEC * fps);

  const inOp = fadeIn
    ? interpolate(frame, [0, fadeFrames], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      })
    : 1;
  const outOp = fadeOut
    ? interpolate(frame, [durationInFrames - fadeFrames, durationInFrames], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      })
    : 1;

  return <AbsoluteFill style={{ opacity: Math.min(inOp, outOp) }}>{children}</AbsoluteFill>;
};

const PresentationSubtitleBar: React.FC<{ sec: number }> = ({ sec }) => {
  const active = PRESENTATION_SUBTITLES.find((s) => sec >= s.startSec && sec < s.endSec);
  if (!active) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 24,
        left: "50%",
        transform: "translateX(-50%)",
        maxWidth: 1280,
        padding: "12px 26px",
        borderRadius: 14,
        backgroundColor: "rgba(9, 13, 22, 0.86)",
        border: "1px solid rgba(148, 163, 184, 0.28)",
        color: "#F8FAFC",
        fontSize: 24,
        fontWeight: 600,
        lineHeight: 1.35,
        textAlign: "center",
        boxShadow: "0 12px 32px rgba(0, 0, 0, 0.45)",
        zIndex: 95,
      }}
    >
      {active.text}
    </div>
  );
};

export const ZyreMSPresentationVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const crossfadeFrames = Math.round(CROSSFADE_SEC * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#090D16", fontFamily: "system-ui, -apple-system, sans-serif", overflow: "hidden" }}>
      {/* Non-overlapping Voiceover Audio per Act */}
      {ACTS.map((act) => (
        <Sequence
          key={act.id}
          from={Math.round(act.startSec * fps)}
          durationInFrames={Math.round(act.durationSec * fps)}
        >
          <Audio src={staticFile(`audio/presentation/${act.id}.mp3`)} />
        </Sequence>
      ))}

      {/* ACT 1 (0–23.5s): Marki Tool Bottlenecks */}
      <Sequence durationInFrames={Math.round(ACTS[0].durationSec * fps)}>
        <ActCrossfade durationInFrames={Math.round(ACTS[0].durationSec * fps)} fadeIn={false}>
          <Act1MarkiPainPoints />
        </ActCrossfade>
      </Sequence>

      {/* ACT 2 (23.5–30.5s): The Launch Reveal */}
      <Sequence
        from={Math.round(ACTS[1].startSec * fps) - crossfadeFrames}
        durationInFrames={Math.round(ACTS[1].durationSec * fps) + crossfadeFrames}
      >
        <ActCrossfade durationInFrames={Math.round(ACTS[1].durationSec * fps) + crossfadeFrames}>
          <Act2LaunchReveal />
        </ActCrossfade>
      </Sequence>

      {/* ACT 3 (30.5–51.0s): Core Features in Motion */}
      <Sequence
        from={Math.round(ACTS[2].startSec * fps) - crossfadeFrames}
        durationInFrames={Math.round(ACTS[2].durationSec * fps) + crossfadeFrames}
      >
        <ActCrossfade durationInFrames={Math.round(ACTS[2].durationSec * fps) + crossfadeFrames}>
          <Act3FeaturesInMotion />
        </ActCrossfade>
      </Sequence>

      {/* ACT 4 (51.0–66.5s): Benefits by Role */}
      <Sequence
        from={Math.round(ACTS[3].startSec * fps) - crossfadeFrames}
        durationInFrames={Math.round(ACTS[3].durationSec * fps) + crossfadeFrames}
      >
        <ActCrossfade durationInFrames={Math.round(ACTS[3].durationSec * fps) + crossfadeFrames}>
          <Act4RoleBenefits />
        </ActCrossfade>
      </Sequence>

      {/* ACT 5 (66.5–72.0s): Outro CTA */}
      <Sequence
        from={Math.round(ACTS[4].startSec * fps) - crossfadeFrames}
        durationInFrames={Math.round(ACTS[4].durationSec * fps) + crossfadeFrames}
      >
        <ActCrossfade durationInFrames={Math.round(ACTS[4].durationSec * fps) + crossfadeFrames} fadeOut={false}>
          <Act5Outro />
        </ActCrossfade>
      </Sequence>

      {/* Synced Subtitles */}
      <PresentationSubtitleBar sec={sec} />

      {/* Subtle Progress Bar */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 5, backgroundColor: "rgba(148,163,184,0.2)", zIndex: 100 }}>
        <div
          style={{
            width: `${Math.min(100, (sec / TOTAL_DURATION_SEC) * 100)}%`,
            height: "100%",
            backgroundColor: sec < ACTS[1].startSec ? BRAND.rose : BRAND.blue,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

const ROLE_SPOTLIGHTS = [
  {
    role: "PSR",
    subtitle: "Pharmaceutical Sales Representative",
    video: "psr.mp4",
    img: "roles/psr.jpg",
    startSec: 8.3,
    endSec: 13.5,
    items: [
      "Photos not linked to Itineraries or Purchase Orders",
      "Manual upload retries with no offline proof queue",
      "No built-in Detailing Aids or Client Masterlist",
    ],
  },
  {
    role: "Managers",
    subtitle: "DSM / FSM / NSM",
    video: "dsm.mp4",
    img: "roles/dsm.jpg",
    startSec: 13.2,
    endSec: 18.4,
    items: [
      "No real-time PSR location tracking during working hours",
      "Delayed call coverage and attendance visibility",
      "Harder onboarding for new PSRs without a database",
    ],
  },
  {
    role: "Admins",
    subtitle: "Operations & Finance",
    video: null as string | null,
    img: "roles/admin.jpg",
    startSec: 18.1,
    endSec: 23.5,
    items: [
      "Manual spreadsheet re-encoding causes delays & errors",
      "No automated selfie or signature anomaly detection",
      "Zero sync with Zyre Accounting (Orders, AR, Collections)",
    ],
  },
];

/* ========================================================================== */
/* ACT 1: MARKI TOOL BOTTLENECKS (0–22s)                                      */
/* ========================================================================== */
const Act1MarkiPainPoints: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const hookOpacity = interpolate(sec, [0, 0.5, 3.0, 3.5], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const hookScale = interpolate(sec, [0, 0.6], [0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  const beat2Opacity = interpolate(sec, [3.4, 4.0, 8.0, 8.5], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const phoneTilt = interpolate(sec, [3.4, 4.4], [-8, -2], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const shakeX = sec >= 5.0 && sec < 8.2 ? Math.sin(sec * 34) * 3 : 0;

  const activeSpotlight = ROLE_SPOTLIGHTS.find((r) => sec >= r.startSec && sec < r.endSec);

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 35%, #1E1B2E 0%, #090D16 100%)",
        color: BRAND.white,
        padding: "64px 96px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Beat 1A (0–3.5s): Kinetic Hook */}
      {sec < 3.6 && (
        <div style={{ textAlign: "center", opacity: hookOpacity, scale: hookScale, maxWidth: 1200 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 20px",
              borderRadius: 99,
              backgroundColor: "rgba(225, 29, 72, 0.16)",
              border: "1px solid rgba(225, 29, 72, 0.45)",
              color: "#FB7185",
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 1.5,
              marginBottom: 28,
            }}
          >
            <AlertTriangleIcon size={18} color="#FB7185" />
            <span>THE OLD WAY • MARKI TOOL</span>
          </div>
          <h1 style={{ fontSize: 84, fontWeight: 900, lineHeight: 1.06, margin: 0, letterSpacing: -2 }}>
            Fieldwork shouldn&apos;t feel like <span style={{ color: "#FB7185" }}>guesswork.</span>
          </h1>
        </div>
      )}

      {/* Beat 1B (3.4–8.5s): Signal Drop & Failed Marki Uploads */}
      {sec >= 3.4 && sec < 8.5 && (
        <div style={{ display: "flex", alignItems: "center", gap: 72, opacity: beat2Opacity }}>
          <div style={{ width: 640 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#FB7185", letterSpacing: 1.4, marginBottom: 14 }}>
              BOTTLENECK 01 • NO OFFLINE QUEUE
            </div>
            <h2 style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.1, margin: "0 0 22px" }}>
              Low clinic signal? <span style={{ color: "#F87171" }}>Upload failed.</span>
            </h2>
            <p style={{ fontSize: 26, color: "#94A3B8", lineHeight: 1.45, margin: 0 }}>
              With the Marki tool, PSRs just send photos manually—forcing endless retries whenever hospital signal drops.
            </p>
          </div>

          <div style={{ transform: `rotate(${phoneTilt}deg) translateX(${shakeX}px)` }}>
            <PhoneFrame width={350} height={680}>
              {/* Accurate Marki App UI (matches reference screenshot) */}
              <div style={{ flex: 1, backgroundColor: BRAND.white, display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative" }}>
                {/* Camera Viewfinder */}
                <div
                  style={{
                    flex: 1,
                    background: "linear-gradient(160deg, #CBD5E1 0%, #94A3B8 55%, #475569 100%)",
                    position: "relative",
                    padding: 16,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  {/* Top Bar: Grid + Camera Flip */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: BRAND.white, fontSize: 14, fontWeight: 800 }}>
                    <span>⊞</span>
                    <span style={{ color: sec >= 4.8 ? "#FCA5A5" : BRAND.white, fontSize: 11, backgroundColor: sec >= 4.8 ? "rgba(220,38,38,0.85)" : "rgba(0,0,0,0.35)", padding: "3px 8px", borderRadius: 99 }}>
                      {sec >= 4.8 ? "✕ No Signal" : "Marki Camera"}
                    </span>
                  </div>

                  {/* Center Subject Placeholder */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: 0.7 }}>
                    <CameraIcon size={44} color="#FFFFFF" />
                    <span style={{ fontSize: 12, color: "#FFFFFF", fontWeight: 700 }}>Field Visit Photo</span>
                  </div>

                  {/* Marki Watermark Overlay: Blue "✓ Clock in" + 08:30 | Date + Location */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 4, color: BRAND.white }}>
                    <div style={{ padding: "4px 10px", borderRadius: 5, backgroundColor: "#2563EB", fontSize: 12, fontWeight: 800 }}>
                      ✓ Clock in
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 30, fontWeight: 900, lineHeight: 1 }}>08:30</span>
                      <div style={{ borderLeft: "2px solid rgba(255,255,255,0.8)", paddingLeft: 8, fontSize: 10, fontWeight: 700, lineHeight: 1.2 }}>
                        <div>Tuesday</div>
                        <div>04-07-2026</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, fontWeight: 700 }}>
                      <MapPinIcon size={11} color="#FFFFFF" />
                      <span>Marina One West Tower</span>
                    </div>
                  </div>
                </div>

                {/* Marki Bottom Controls (White) */}
                <div style={{ backgroundColor: BRAND.white, padding: "12px 16px 14px", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      padding: "4px 12px",
                      borderRadius: 99,
                      backgroundColor: sec >= 5.2 ? "#FEE2E2" : "#F1F5F9",
                      color: sec >= 5.2 ? "#DC2626" : BRAND.slate700,
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  >
                    {sec >= 5.2 ? "✕ Sync to 1 team failed — Retry" : "Sync to 1 team ›"}
                  </div>

                  {/* Preview, Watermark, Blue Shutter, Team */}
                  <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 8px" }}>
                    <div style={{ display: "flex", gap: 14, fontSize: 9, fontWeight: 600, color: BRAND.slate500, textAlign: "center" }}>
                      <div>
                        <div style={{ width: 26, height: 26, borderRadius: 6, backgroundColor: BRAND.slate200, margin: "0 auto 3px" }} />
                        <span>Preview</span>
                      </div>
                      <div>
                        <div style={{ width: 26, height: 26, borderRadius: 6, border: `1.5px solid ${BRAND.slate500}`, margin: "0 auto 3px" }} />
                        <span>Watermark</span>
                      </div>
                    </div>

                    {/* Big Blue Shutter Button */}
                    <div style={{ width: 54, height: 54, borderRadius: 99, border: "3px solid #2563EB", padding: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <div style={{ width: "100%", height: "100%", borderRadius: 99, backgroundColor: "#2563EB" }} />
                    </div>

                    <div style={{ fontSize: 9, fontWeight: 600, color: BRAND.slate500, textAlign: "center", width: 54 }}>
                      <div style={{ width: 26, height: 26, borderRadius: 99, background: "conic-gradient(#EF4444, #F59E0B, #10B981, #3B82F6, #EF4444)", margin: "0 auto 3px" }} />
                      <span>Team</span>
                    </div>
                  </div>

                  {/* Bottom Mode Tabs */}
                  <div style={{ display: "flex", gap: 20, fontSize: 10, color: BRAND.slate500, fontWeight: 600 }}>
                    <span>Album</span>
                    <span style={{ color: BRAND.slate900, fontWeight: 800 }}>Photo</span>
                    <span>Video</span>
                    <span>Scan</span>
                  </div>
                </div>

                {/* Floating Error Overlay when signal drops */}
                {sec >= 5.6 && (
                  <div
                    style={{
                      position: "absolute",
                      left: 14,
                      right: 14,
                      top: 90,
                      padding: "10px 12px",
                      borderRadius: 12,
                      backgroundColor: "rgba(127, 29, 29, 0.94)",
                      border: "1.5px solid #EF4444",
                      color: "#FECACA",
                      fontSize: 11,
                      fontWeight: 700,
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                      boxShadow: "0 12px 24px rgba(0,0,0,0.45)",
                    }}
                  >
                    <div>✕ Upload Failed (No Offline Queue)</div>
                    <div>✕ Not linked to Itinerary, PO, or Collection</div>
                  </div>
                )}
              </div>
            </PhoneFrame>
          </div>
        </div>
      )}

      {/* Beat 1C–1E (8.5–22.0s): PSR, Managers, Admins — 1 role at a time */}
      {activeSpotlight && (
        <div
          style={{
            width: "100%",
            maxWidth: 1480,
            opacity: interpolate(
              sec,
              [activeSpotlight.startSec, activeSpotlight.startSec + 0.4, activeSpotlight.endSec - 0.35, activeSpotlight.endSec],
              [0, 1, 1, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            ),
            display: "flex",
            alignItems: "center",
            gap: 64,
          }}
        >
          {/* Left Role Photo Card */}
          <div
            style={{
              width: 440,
              backgroundColor: "rgba(30, 41, 59, 0.85)",
              border: "1.5px solid rgba(244, 63, 94, 0.45)",
              borderRadius: 28,
              padding: 22,
              boxShadow: "0 24px 54px rgba(0,0,0,0.45)",
            }}
          >
            <div style={{ height: 390, borderRadius: 20, overflow: "hidden", backgroundColor: "#0F172A" }}>
              {activeSpotlight.video ? (
                <Sequence from={Math.round(activeSpotlight.startSec * fps)} durationInFrames={Math.round((activeSpotlight.endSec - activeSpotlight.startSec) * fps)} layout="none">
                  <OffthreadVideo
                    src={staticFile(activeSpotlight.video)}
                    muted
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </Sequence>
              ) : (
                <Img
                  src={staticFile(activeSpotlight.img)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    scale: interpolate(
                      sec,
                      [activeSpotlight.startSec, activeSpotlight.endSec],
                      [1, 1.07],
                      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                    ),
                  }}
                />
              )}
            </div>
            <div style={{ paddingTop: 16 }}>
              <div style={{ fontSize: 30, fontWeight: 900, color: "#FDA4AF" }}>{activeSpotlight.role}</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: "#94A3B8" }}>{activeSpotlight.subtitle}</div>
            </div>
          </div>

          {/* Right: 1-by-1 Highlighted Bottlenecks */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
            <div>
              <div style={{ fontSize: 17, fontWeight: 800, color: "#FB7185", letterSpacing: 1.4, marginBottom: 8 }}>
                MARKI BOTTLENECKS • {activeSpotlight.role.toUpperCase()}
              </div>
              <h2 style={{ fontSize: 52, fontWeight: 900, margin: 0, lineHeight: 1.1 }}>
                Pain points for <span style={{ color: "#FB7185" }}>{activeSpotlight.role}</span>
              </h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {activeSpotlight.items.map((item, idx) => {
                const localSec = sec - activeSpotlight.startSec;
                const itemDelay = 0.3 + idx * 1.15;
                const isHighlighted = localSec >= itemDelay && localSec < itemDelay + 1.25;
                const itemOp = interpolate(localSec, [itemDelay, itemDelay + 0.35], [0.22, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                const itemX = interpolate(localSec, [itemDelay, itemDelay + 0.35], [22, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                });

                return (
                  <div
                    key={item}
                    style={{
                      opacity: itemOp,
                      translate: `${itemX}px 0px`,
                      padding: "20px 24px",
                      borderRadius: 18,
                      backgroundColor: isHighlighted ? "rgba(225, 29, 72, 0.2)" : "rgba(30, 41, 59, 0.72)",
                      border: isHighlighted ? "2.5px solid #FB7185" : "1px solid rgba(244, 63, 94, 0.3)",
                      boxShadow: isHighlighted ? "0 0 0 4px rgba(251, 113, 133, 0.18)" : "none",
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      fontSize: 23,
                      fontWeight: 700,
                      color: BRAND.white,
                    }}
                  >
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 99,
                        backgroundColor: "rgba(239, 68, 68, 0.22)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <XIcon size={18} color="#FB7185" />
                    </div>
                    <span>{item}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ========================================================================== */
/* ACT 2: THE LAUNCH REVEAL (16–21s)                                          */
/* ========================================================================== */
const Act2LaunchReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const scale = interpolate(sec, [0, 0.8], [0.82, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.2)) });
  const opacity = interpolate(sec, [0, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.white,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
        opacity,
      }}
    >
      <div
        style={{
          scale,
          padding: 24,
          borderRadius: 32,
          backgroundColor: BRAND.surface,
          border: `2px solid ${BRAND.slate200}`,
          boxShadow: "0 28px 60px rgba(24, 77, 121, 0.16)",
        }}
      >
        <Img src={staticFile("zyre-logo.png")} style={{ width: 110, height: 110, objectFit: "contain" }} />
      </div>

      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: BRAND.blue, letterSpacing: 2.2, marginBottom: 10 }}>
          INTRODUCING
        </div>
        <h1 style={{ fontSize: 82, fontWeight: 900, color: BRAND.navy, margin: 0, letterSpacing: -2 }}>
          Zyre<span style={{ color: BRAND.blue }}>MS</span>
        </h1>
        <p style={{ fontSize: 32, fontWeight: 600, color: BRAND.slate700, margin: "14px 0 0" }}>
          One Connected Platform for Fieldwork, Supervision &amp; Accounting.
        </p>
      </div>
    </AbsoluteFill>
  );
};

/* ========================================================================== */
/* ACT 3: CORE FEATURES IN MOTION (21–45s)                                    */
/* ========================================================================== */
const Act3FeaturesInMotion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  // 3 beats across 20.5s: 0..7.0s, 6.6..13.8s, 13.4..21.0s with smooth 0.4s crossfades
  const beatIdx = sec < 6.8 ? 0 : sec < 13.6 ? 1 : 2;
  const beatStarts = [0, 6.8, 13.6];
  const beatEnds = [7.1, 13.9, 21.2];
  const localSec = sec - beatStarts[beatIdx];
  const beatFadeIn = interpolate(localSec, [0, 0.45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const beatFadeOut =
    beatIdx < 2
      ? interpolate(sec, [beatEnds[beatIdx] - 0.45, beatEnds[beatIdx]], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const beatOpacity = Math.min(beatFadeIn, beatFadeOut);
  const slideY = interpolate(localSec, [0, 0.5], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.surface,
        padding: "56px 90px",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 60,
        opacity: beatOpacity,
      }}
    >
      {/* Left Feature Story */}
      <div style={{ width: 640, translate: `0px ${slideY}px` }}>
        <div
          style={{
            display: "inline-flex",
            padding: "6px 16px",
            borderRadius: 99,
            backgroundColor: BRAND.ice,
            color: BRAND.navy,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: 1,
            marginBottom: 16,
          }}
        >
          {beatIdx === 0 ? "FEATURE 01 • QUICK PROOF & OFFLINE" : beatIdx === 1 ? "FEATURE 02 • ENABLEMENT & TRACKING" : "FEATURE 03 • ACCOUNTING SYNC"}
        </div>
        <h2 style={{ fontSize: 54, fontWeight: 900, color: BRAND.navy, lineHeight: 1.08, margin: "0 0 18px" }}>
          {beatIdx === 0
            ? "Capture once. Sync everywhere."
            : beatIdx === 1
              ? "Live visibility. Smart field tools."
              : "From field order to Accounting."}
        </h2>
        <p style={{ fontSize: 24, color: BRAND.slate700, lineHeight: 1.45, margin: "0 0 26px" }}>
          {beatIdx === 0
            ? "Submit Attendance, Visits, Odometer, POs, and Collections with automatic GPS & timestamp watermarks—even with zero signal."
            : beatIdx === 1
              ? "Present Detailing Aids in-call, browse the Nationwide Masterlist, track PSRs live on the map, and flag proof anomalies automatically."
              : "Track Inventory expiry badges, approve Orders, monitor Deliveries and AR, and sync Collections straight to Zyre Accounting."}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {(beatIdx === 0
            ? ["Works Offline (Auto-Sync Queue)", "Linked to Itineraries, POs & Collections", "Drafts & Signature Mode built-in"]
            : beatIdx === 1
              ? ["Detailing Aids & Product Knowledge", "Live Tracking Map (Streets / Satellite / Dark)", "Automated Selfie & Signature Auth"]
              : ["Inventory Near-Expiry Alerts", "Live Orders, Deliveries & AR", "Zero Manual Spreadsheet Encoding"]
          ).map((item) => (
            <div key={item} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 20, fontWeight: 700, color: BRAND.slate900 }}>
              <div style={{ width: 28, height: 28, borderRadius: 99, backgroundColor: BRAND.emerald, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <CheckIcon size={16} color={BRAND.white} />
              </div>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Animated Device Preview */}
      <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
        {beatIdx === 0 ? (
          <PhoneFrame width={370} height={700}>
            <div style={{ flex: 1, backgroundColor: "#0F172A", padding: 20, display: "flex", flexDirection: "column", justifyContent: "space-between", color: BRAND.white }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 700 }}>
                <span>ZyreMS Quick Proof</span>
                <span style={{ color: "#34D399" }}>● Offline Queue Ready</span>
              </div>
              <div style={{ height: 290, borderRadius: 18, backgroundColor: "#1E293B", border: "2px solid #3B82F6", padding: 16, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 18, fontWeight: 800 }}>
                  <ClockIcon size={16} color="#FFFFFF" /> 09:25 AM
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                  <CalendarIcon size={12} color="#FFFFFF" /> December 23, 2026
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#93C5FD" }}>
                  <MapPinIcon size={12} color="#93C5FD" /> Kimantong, Daraga, Albay
                </div>
              </div>
              <div style={{ padding: "14px 16px", borderRadius: 14, backgroundColor: BRAND.emerald, textAlign: "center", fontSize: 15, fontWeight: 800 }}>
                ✓ Watermarked &amp; Synced
              </div>
            </div>
          </PhoneFrame>
        ) : beatIdx === 1 ? (
          <BrowserFrame title="ZyreMS — Live Tracking & Enablement" url="app.zyrems.com/live-tracking" width={980} height={620}>
            <div style={{ flex: 1, padding: 24, backgroundColor: BRAND.white, display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 18 }}>
              <div style={{ borderRadius: 14, background: "linear-gradient(135deg, #7CC4FA 0%, #BAE6FD 55%, #D9F99D 100%)", padding: 16, position: "relative" }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: BRAND.navy, backgroundColor: BRAND.white, display: "inline-block", padding: "5px 10px", borderRadius: 8 }}>
                  Live Tracking • Working Hours
                </div>
                <div style={{ position: "absolute", left: "50%", top: "48%", width: 34, height: 34, borderRadius: 99, backgroundColor: "#22C55E", color: BRAND.white, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, border: "2px solid #FFF" }}>
                  TA
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ padding: 16, borderRadius: 12, backgroundColor: BRAND.surface, border: `1px solid ${BRAND.slate200}`, display: "flex", alignItems: "center", gap: 12 }}>
                  <PillIcon size={24} color={BRAND.navy} />
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: BRAND.navy }}>Detailing Aids (22)</div>
                    <div style={{ fontSize: 11, color: BRAND.slate500 }}>In-call product slides</div>
                  </div>
                </div>
                <div style={{ padding: 16, borderRadius: 12, backgroundColor: "#ECFDF5", border: `1px solid ${BRAND.emerald}` }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: BRAND.emerald }}>Proof Authentication</div>
                  <div style={{ fontSize: 11, color: BRAND.slate700, marginTop: 4 }}>Selfie &amp; Signature anomaly scan active</div>
                </div>
              </div>
            </div>
          </BrowserFrame>
        ) : (
          <BrowserFrame title="ZyreMS — Sales & Collections" url="app.zyrems.com/sales-collections" width={980} height={620}>
            <div style={{ flex: 1, padding: 24, backgroundColor: BRAND.white, display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                {[
                  { label: "SALES", val: "₱1,579,190.00", color: BRAND.navy },
                  { label: "DELIVERIES", val: "₱74,128,817.10", color: BRAND.emerald },
                  { label: "COLLECTIONS", val: "₱11,972,860.87", color: BRAND.blue },
                ].map((c) => (
                  <div key={c.label} style={{ padding: 16, borderRadius: 12, border: `1px solid ${BRAND.slate200}`, backgroundColor: BRAND.surface }}>
                    <div style={{ fontSize: 10, fontWeight: 800, color: BRAND.navy }}>{c.label}</div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: c.color, marginTop: 6 }}>{c.val}</div>
                  </div>
                ))}
              </div>
              <div style={{ flex: 1, borderRadius: 14, backgroundColor: BRAND.ice, border: `2px solid ${BRAND.navy}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 800, color: BRAND.navy }}>
                Inventory • Orders • Deliveries • AR • Collections → Synced to Zyre Accounting ✓
              </div>
            </div>
          </BrowserFrame>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ========================================================================== */
/* ACT 4: BENEFITS BY ROLE (45–55s)                                           */
/* ========================================================================== */
const Act4RoleBenefits: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.navy,
        color: BRAND.white,
        padding: "64px 96px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 40,
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 18, fontWeight: 800, color: "#93C5FD", letterSpacing: 1.8, marginBottom: 10 }}>
          WHY ZYREMS WINS
        </div>
        <h2 style={{ fontSize: 60, fontWeight: 900, margin: 0 }}>Built for every role on your team.</h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 28 }}>
        {[
          {
            role: "For PSRs",
            color: "#34D399",
            benefits: ["Faster clinic calls with Detailing Aids", "Offline Quick Proof with auto-sync", "Itineraries, POs & Collections in one app"],
            delay: 0.4,
          },
          {
            role: "For DSMs",
            color: "#60A5FA",
            benefits: ["Real-time working-hour Live Tracking", "Instant approvals & Action Requests", "Faster onboarding via Masterlists"],
            delay: 1.4,
          },
          {
            role: "For Admins & Finance",
            color: "#FBBF24",
            benefits: ["Zero manual spreadsheet re-encoding", "Automated Proof Authentication", "One-click Form 2021-04 & Excel/PDF"],
            delay: 2.4,
          },
        ].map((card) => {
          const op = interpolate(sec, [card.delay, card.delay + 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const y = interpolate(sec, [card.delay, card.delay + 0.5], [24, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
          return (
            <div
              key={card.role}
              style={{
                opacity: op,
                translate: `0px ${y}px`,
                backgroundColor: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.18)",
                borderRadius: 24,
                padding: 32,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 800, color: card.color }}>{card.role}</div>
              {card.benefits.map((b) => (
                <div key={b} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 19, fontWeight: 600, color: "#F1F5F9" }}>
                  <CheckIcon size={18} color={card.color} />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ========================================================================== */
/* ACT 5: OUTRO CTA (55–60s)                                                  */
/* ========================================================================== */
const Act5Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = interpolate(frame, [0, 0.6 * fps], [0.9, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.white,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        scale,
      }}
    >
      <Img src={staticFile("zyre-with-text.png")} style={{ height: 110, objectFit: "contain" }} />
      <h2 style={{ fontSize: 54, fontWeight: 900, color: BRAND.navy, margin: "10px 0 0" }}>
        Built for the Field. Connected to Accounting.
      </h2>
      <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.blue }}>ZyreMS Web App &amp; Offline Mobile App</div>
    </AbsoluteFill>
  );
};
