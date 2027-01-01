import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame, LaptopFrame, PhoneFrame, TabletFrame } from "../components/DeviceFrames";
import { CameraIcon, CheckIcon, MapPinIcon, UploadCloudIcon } from "../components/Icons";
import { BRAND } from "../theme";

const CROSSFADE_SEC = 0.45;

const OPENING_SEC = 3;

const ACTS = [
  { id: "act-1", startSec: 3, durationSec: 26 },
  { id: "act-2", startSec: 29, durationSec: 18 },
  { id: "act-3", startSec: 47, durationSec: 31 },
  { id: "act-4", startSec: 78, durationSec: 19 },
  { id: "act-5", startSec: 97, durationSec: 20 },
  { id: "act-6", startSec: 117, durationSec: 22 },
  { id: "act-7", startSec: 139, durationSec: 18 },
  { id: "act-8", startSec: 157, durationSec: 31 },
] as const;

const SUBTITLES = [
  // Act 1 (3 - 29s, audio 24.89s)
  { startSec: 3.0, endSec: 8.5, text: "Sa Marki era, kahit nakakapag-capture ng photo offline, simula pa lang 'yan ng trabaho!" },
  { startSec: 8.5, endSec: 14.5, text: "Kailangan pang i-send ang mga proofs sa Messenger—sa iba't ibang group chats!" },
  { startSec: 14.5, endSec: 19.5, text: "Hiwa-hiwalay ang mga photos—walang link sa clients, itineraries, o orders." },
  { startSec: 19.5, endSec: 28.5, text: "Ang mga supervisors, mano-manong nagche-check ng bawat proof, at mano-mano pang gumagawa ng Visit, Attendance, at Mileage reports!" },
  // Act 2 (29 - 47s, audio 16.37s)
  { startSec: 29.0, endSec: 34.5, text: "Ngayon, kilalanin ang ZyreMS! Dalawang connected platforms na ginawa para magtulungan!" },
  { startSec: 34.5, endSec: 46.0, text: "Ang ZyreMS Mobile App ay para sa offline at low-signal areas—at pagbalik ng internet, automatic itong magsi-sync sa ZyreMS Web App!" },
  // Act 3 (47 - 78s, audio 29.13s)
  { startSec: 47.0, endSec: 61.5, text: "Sa field, pwedeng mag-submit ng Quick Proofs para sa Visit, Incidental Calls, Attendance, Field Activities, Purchase Orders, at Collections!" },
  { startSec: 61.5, endSec: 67.5, text: "Pwede ring i-manage ang Official, Submitted, at Rejected Clients," },
  { startSec: 67.5, endSec: 71.5, text: "hanapin sa Masterlist Data ang Doctors, Trade Outlets, at Hospitals," },
  { startSec: 71.5, endSec: 77.5, text: "at gamitin ang Product Materials tulad ng Detailing Aids at Learning Materials!" },
  // Act 4 (78 - 97s, audio 16.61s)
  { startSec: 78.0, endSec: 86.0, text: "Para sa DSMs at Admins, tapos na ang mano-manong pag-check ng photos gamit ang Proof Authentication!" },
  { startSec: 86.0, endSec: 95.5, text: "Automatic nitong ini-scan ang selfie, photo, at signature—at nagfa-flag ng anomalies para maayos sa ilang segundo!" },
  // Act 5 (97 - 117s, audio 18.05s)
  { startSec: 97.0, endSec: 104.0, text: "Kailangan ng team alignment? May built-in Video Meetings na mismo sa loob ng ZyreMS Web App!" },
  { startSec: 104.0, endSec: 115.5, text: "Mag-start ng instant call o mag-schedule, mag-filter by district o role, mag-assign ng co-hosts—at automatic nang may email invites!" },
  // Act 6 (117 - 139s, audio 19.93s)
  { startSec: 117.0, endSec: 124.5, text: "Sa Sales at Collections, direkta nang naka-sync ang ZyreMS sa Zyre Accounting!" },
  { startSec: 124.5, endSec: 131.0, text: "I-monitor ang real-time Inventory na may Expired at Near-Expiry alerts." },
  { startSec: 131.0, endSec: 137.5, text: "Mag-submit ng Purchase Orders, i-track ang Deliveries at AR, at i-record ang Cash, Check, o Bank Transfer Collections!" },
  // Act 7 (139 - 157s, audio 15.97s)
  { startSec: 139.0, endSec: 147.0, text: "Lahat ng field activity, sales, at collections ay pumapasok sa isang Real-Time Dashboard!" },
  { startSec: 147.0, endSec: 156.0, text: "Kita agad ang Sales, Collection Rate, Sales Force Effectiveness, Sample Products, at total Clients!" },
  // Act 8 (157 - 188s, audio 28.89s)
  { startSec: 157.0, endSec: 166.5, text: "Sa Reports section, isang click lang may PDF at Excel reports na—tulad ng Doctor Clients Summary, Trade Outlet Summary, Call Tracker, at Daily Call Plan," },
  { startSec: 166.5, endSec: 175.5, text: "pati SFE Report, Liquidation Summary, Attendance Report, at Vehicle Mileage!" },
  { startSec: 175.5, endSec: 182.5, text: "Mas mabilis sa field, mas malinaw ang reports, at konektado mula PSR hanggang Accounting!" },
  { startSec: 182.5, endSec: 187.5, text: "Ito ang bagong standard ng Zyre. Tara, simulan na natin ang live demo!" },
] as const;

/* Animated Google-style transitions between Acts */
type TransitionMode = "zoom-up" | "slide-left" | "slide-up" | "pop";

const CleanTransition: React.FC<{
  durationInFrames: number;
  mode?: TransitionMode;
  fadeIn?: boolean;
  fadeOut?: boolean;
  children: React.ReactNode;
}> = ({ durationInFrames, mode = "zoom-up", fadeIn = true, fadeOut = true, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const transFrames = Math.round(CROSSFADE_SEC * fps);

  const inSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const inOpacity = fadeIn
    ? interpolate(frame, [0, transFrames * 0.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 1;

  const outOpacity = fadeOut
    ? interpolate(frame, [durationInFrames - transFrames, durationInFrames], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    })
    : 1;

  let transform = "none";
  if (fadeIn) {
    if (mode === "zoom-up") {
      const s = interpolate(inSpring, [0, 1], [0.92, 1]);
      const y = interpolate(inSpring, [0, 1], [36, 0]);
      transform = `translateY(${y}px) scale(${s})`;
    } else if (mode === "slide-left") {
      const x = interpolate(inSpring, [0, 1], [90, 0]);
      const s = interpolate(inSpring, [0, 1], [0.97, 1]);
      transform = `translateX(${x}px) scale(${s})`;
    } else if (mode === "slide-up") {
      const y = interpolate(inSpring, [0, 1], [70, 0]);
      transform = `translateY(${y}px)`;
    } else if (mode === "pop") {
      const s = interpolate(inSpring, [0, 1], [0.88, 1]);
      transform = `scale(${s})`;
    }
  }

  return (
    <AbsoluteFill style={{ opacity: Math.min(inOpacity, outOpacity), transform }}>
      {children}
    </AbsoluteFill>
  );
};

/* Interactive cursor with click ripple */
const AnimatedCursor: React.FC<{
  x: number;
  y: number;
  clickAtSec?: number;
  localSec: number;
}> = ({ x, y, clickAtSec, localSec }) => {
  const isClicking = clickAtSec !== undefined && localSec >= clickAtSec && localSec < clickAtSec + 0.45;
  const clickProgress = clickAtSec !== undefined ? Math.max(0, Math.min(1, (localSec - clickAtSec) / 0.45)) : 0;
  const rippleScale = interpolate(clickProgress, [0, 1], [0.4, 2.1]);
  const rippleOpacity = interpolate(clickProgress, [0, 0.3, 1], [0.85, 0.6, 0]);
  const cursorScale = isClicking ? 0.86 : 1;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 60,
        pointerEvents: "none",
        transform: `scale(${cursorScale})`,
      }}
    >
      {isClicking && (
        <div
          style={{
            position: "absolute",
            left: -14,
            top: -14,
            width: 32,
            height: 32,
            borderRadius: 99,
            border: `3px solid ${BRAND.blue}`,
            transform: `scale(${rippleScale})`,
            opacity: rippleOpacity,
          }}
        />
      )}
      <svg width="28" height="28" viewBox="0 0 24 24" style={{ filter: "drop-shadow(0 4px 8px rgba(15, 23, 42, 0.28))" }}>
        <path
          d="M5 3L19 12L12 14L9 21L5 3Z"
          fill="#0F172A"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/* Minimalist white/off-white canvas with soft pastel ambient glow */
const CleanCanvas: React.FC<{
  glowLeft?: string;
  glowRight?: string;
  dark?: boolean;
}> = ({ glowLeft = "rgba(59, 130, 246, 0.08)", glowRight = "rgba(16, 185, 129, 0.07)", dark = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shift = Math.sin(t * 0.6) * 28;

  return (
    <AbsoluteFill style={{ backgroundColor: dark ? "#0B192C" : "#FFFFFF", overflow: "hidden", zIndex: 0 }}>
      <div
        style={{
          position: "absolute",
          top: -220 + shift,
          left: -180,
          width: 780,
          height: 780,
          borderRadius: 999,
          background: `radial-gradient(circle, ${glowLeft} 0%, transparent 70%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -240 - shift,
          right: -160,
          width: 820,
          height: 820,
          borderRadius: 999,
          background: `radial-gradient(circle, ${glowRight} 0%, transparent 70%)`,
        }}
      />
    </AbsoluteFill>
  );
};

/* Smooth kinetic header / swapping label */
const CleanHeading: React.FC<{
  eyebrow?: string;
  title: string;
  accentWord?: string;
  dark?: boolean;
  align?: "left" | "center";
}> = ({ eyebrow, title, accentWord, dark = false, align = "left" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 18, stiffness: 130 } });
  const y = interpolate(pop, [0, 1], [16, 0]);
  const opacity = interpolate(pop, [0, 0.5], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div style={{ transform: `translateY(${y}px)`, opacity, textAlign: align }}>
      {eyebrow && (
        <div
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: dark ? "#60A5FA" : BRAND.blue,
            letterSpacing: 1.4,
            textTransform: "uppercase",
            marginBottom: 6,
          }}
        >
          {eyebrow}
        </div>
      )}
      <h1
        style={{
          fontSize: 52,
          fontWeight: 800,
          color: dark ? BRAND.white : BRAND.slate900,
          margin: 0,
          letterSpacing: "-0.02em",
          lineHeight: 1.12,
        }}
      >
        {title}
        {accentWord && (
          <span style={{ color: dark ? "#60A5FA" : BRAND.blue }}> {accentWord}</span>
        )}
      </h1>
    </div>
  );
};

/* Floating screenshot card with multi-layered soft shadow, camera zoom/pan & optional cursor */
const ShowcaseFrame: React.FC<{
  title: string;
  url: string;
  img: string;
  width?: number;
  height?: number;
  zoom?: { from: number; to: number; panX: number; panY: number; origin: string; startSec?: number; endSec?: number };
  cursor?: { x: number; y: number; clickAtSec?: number; localSec: number };
}> = ({ title, url, img, width = 1600, height = 690, zoom, cursor }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 120 } });
  const scale = interpolate(enter, [0, 1], [0.94, 1]);
  const y = interpolate(enter, [0, 1], [24, 0]);

  const zoomStartFrame = fps * (zoom?.startSec ?? 0.6);
  const zoomEndFrame = zoom?.endSec !== undefined
    ? fps * zoom.endSec
    : Math.max(fps * 1.2, durationInFrames - fps * 0.5);

  const zoomProgress = zoom
    ? interpolate(frame, [zoomStartFrame, Math.max(zoomStartFrame + 1, zoomEndFrame)], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    })
    : 0;
  const imgScale = zoom ? interpolate(zoomProgress, [0, 1], [zoom.from, zoom.to]) : 1;
  const imgPanX = zoom ? interpolate(zoomProgress, [0, 1], [0, zoom.panX]) : 0;
  const imgPanY = zoom ? interpolate(zoomProgress, [0, 1], [0, zoom.panY]) : 0;

  return (
    <div
      style={{
        position: "relative",
        transform: `translateY(${y}px) scale(${scale})`,
        borderRadius: 24,
        boxShadow: "0 32px 80px rgba(15, 23, 42, 0.12), 0 8px 24px rgba(15, 23, 42, 0.06)",
      }}
    >
      <BrowserFrame title={title} url={url} width={width} height={height}>
        <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              transformOrigin: zoom?.origin ?? "50% 50%",
              transform: `translate(${imgPanX}px, ${imgPanY}px) scale(${imgScale})`,
            }}
          >
            <Img
              key={img}
              src={staticFile(img)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top left",
              }}
            />
            {cursor && (
              <AnimatedCursor
                x={cursor.x}
                y={cursor.y}
                clickAtSec={cursor.clickAtSec}
                localSec={cursor.localSec}
              />
            )}
          </div>
        </div>
      </BrowserFrame>
    </div>
  );
};

const ConventionSubtitleBar: React.FC<{ sec: number }> = ({ sec }) => {
  const active = SUBTITLES.find((s) => sec >= s.startSec && sec < s.endSec);
  if (!active) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 22,
        left: "50%",
        transform: "translateX(-50%)",
        maxWidth: 1280,
        padding: "11px 24px",
        borderRadius: 99,
        backgroundColor: "rgba(15, 23, 42, 0.86)",
        backdropFilter: "blur(8px)",
        color: "#F8FAFC",
        fontSize: 21,
        fontWeight: 600,
        lineHeight: 1.35,
        textAlign: "center",
        boxShadow: "0 12px 30px rgba(15, 23, 42, 0.22)",
        zIndex: 95,
      }}
    >
      {active.text}
    </div>
  );
};

/* ---------------- ACT 0: ANIMATED LOGO & SYSTEM NAME OPENING (0 - 3s) ---------------- */
const Act0Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const titleSpring = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 16, stiffness: 120 } });
  const badgeSpring = spring({ frame: Math.max(0, frame - 16), fps, config: { damping: 18, stiffness: 120 } });

  const logoScale = interpolate(logoSpring, [0, 1], [0.78, 1]);
  const titleY = interpolate(titleSpring, [0, 1], [24, 0]);
  const titleOp = interpolate(titleSpring, [0, 0.5], [0, 1], { extrapolateRight: "clamp" });
  const badgeOp = interpolate(badgeSpring, [0, 0.6], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <CleanCanvas glowLeft="rgba(37, 99, 235, 0.12)" glowRight="rgba(16, 185, 129, 0.10)" />
      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22, zIndex: 2 }}>
        <div style={{ transform: `scale(${logoScale})` }}>
          <Img src={staticFile("zyre-with-text.png")} style={{ height: 112, objectFit: "contain" }} />
        </div>
        <h1
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: BRAND.slate900,
            margin: 0,
            letterSpacing: "-0.02em",
            textAlign: "center",
            transform: `translateY(${titleY}px)`,
            opacity: titleOp,
          }}
        >
          Zyre Marketing System <span style={{ color: BRAND.blue }}>(ZyreMS)</span>
        </h1>
        <p
          style={{
            opacity: badgeOp,
            margin: 0,
            color: BRAND.slate500,
            fontSize: 26,
            fontWeight: 600,
            textAlign: "center",
          }}
        >
          Built for the Field. Connected to Accounting.
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- ACT 1: MARKI ERA — CLEAN MINIMALIST (3 - 29s) ---------------- */
const Act1MarkiEra: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const beat = sec < 5.5 ? 0 : sec < 13.0 ? 1 : 2;
  const active =
    beat === 0
      ? {
        eyebrow: "Before ZyreMS",
        title: "Offline photos only —",
        accent: "no connected workflow.",
        img: "sprites/marki-scenes/psr-doctor.png",
        caption: "PSR + Doctor (Marki Tool)",
      }
      : beat === 1
        ? {
          eyebrow: "Before ZyreMS",
          title: "Sent via Messenger —",
          accent: "in multiple group chats.",
          img: "sprites/marki-scenes/psr-doctor.png",
          caption: "Manual sending across Messenger group chats",
        }
        : {
          eyebrow: "The Bottleneck",
          title: "Manual checking —",
          accent: "and zero reports.",
          img: "sprites/marki-scenes/dsm-admin-hassled.png",
          caption: "DSM & Admin reviewing manually",
        };

  const enter = spring({
    frame: beat === 2 ? Math.max(0, frame - Math.round(13.0 * fps)) : frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });
  const imgScale = interpolate(enter, [0, 1], [0.94, 1]);
  const bobY = Math.sin(sec * 2.4) * 4;

  return (
    <AbsoluteFill>
      <CleanCanvas glowLeft="rgba(239, 68, 68, 0.06)" glowRight="rgba(59, 130, 246, 0.07)" />
      <AbsoluteFill style={{ padding: "72px 110px 110px", display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 64, alignItems: "center", zIndex: 2 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <div style={{ transform: `scale(${imgScale}) translateY(${bobY}px)` }}>
            <Img src={staticFile(active.img)} style={{ height: 480, width: "auto", objectFit: "contain" }} />
          </div>
          <span style={{ fontSize: 17, fontWeight: 700, color: BRAND.slate500 }}>{active.caption}</span>
        </div>

        <div key={`${active.eyebrow}-${beat}`} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <CleanHeading eyebrow={active.eyebrow} title={active.title} accentWord={active.accent} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- ACT 2: TITLE PAGE (TABLET + LAPTOP) + PLATFORM SPLIT (23 - 41s) ---------------- */
const Act2PlatformSplit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const showTitlePage = sec < 5.5;
  const packetOffset = ((sec * 0.65) % 1) * 180;

  if (showTitlePage) {
    return (
      <AbsoluteFill>
        <CleanCanvas glowLeft="rgba(37, 99, 235, 0.10)" glowRight="rgba(16, 185, 129, 0.09)" />
        <AbsoluteFill style={{ padding: "52px 84px 104px", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center", zIndex: 2 }}>
          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <Img src={staticFile("zyre-with-text.png")} style={{ height: 48, objectFit: "contain" }} />
            <CleanHeading title="Meet ZyreMS:" accentWord="App & Web" align="center" />
          </div>

          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 52, width: "100%" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <TabletFrame width={470} height={370}>
                <div style={{ flex: 1, backgroundColor: BRAND.surface, padding: 22, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 16, fontWeight: 800, color: BRAND.navy }}>ZyreMS App</span>
                    <span style={{ padding: "4px 10px", borderRadius: 99, backgroundColor: "#DCFCE7", color: BRAND.emerald, fontSize: 12, fontWeight: 800 }}>
                      Offline Ready ✓
                    </span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    {["Quick Proof", "Detailing Aids", "Daily Call Plan", "Auto-Sync"].map((item) => (
                      <div key={item} style={{ backgroundColor: BRAND.white, borderRadius: 12, border: `1px solid ${BRAND.slate200}`, padding: 16, fontSize: 15, fontWeight: 700, color: BRAND.slate900 }}>
                        {item}
                      </div>
                    ))}
                  </div>
                  <div style={{ padding: "10px 14px", borderRadius: 10, backgroundColor: BRAND.navy, color: BRAND.white, fontSize: 13, fontWeight: 700, textAlign: "center" }}>
                    Tablet &amp; Mobile App
                  </div>
                </div>
              </TabletFrame>
              <span style={{ fontSize: 17, fontWeight: 700, color: BRAND.slate700 }}>Field App (Tablet &amp; Mobile)</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <LaptopFrame title="ZyreMS Web" url="zyre-ms.com" width={650} height={390}>
                <Img
                  src={staticFile("screenshots/dashboard-reports/dashboard.png")}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top left" }}
                />
              </LaptopFrame>
              <span style={{ fontSize: 17, fontWeight: 700, color: BRAND.slate700 }}>Web App (Laptop &amp; Desktop)</span>
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill>
      <CleanCanvas glowLeft="rgba(16, 185, 129, 0.08)" glowRight="rgba(37, 99, 235, 0.08)" />
      <AbsoluteFill style={{ padding: "56px 96px 110px", display: "flex", flexDirection: "column", justifyContent: "space-between", zIndex: 2 }}>
        <CleanHeading eyebrow="Connected Platforms" title="Capture offline," accentWord="sync to web." />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 36 }}>
          <div style={{ flex: 1, backgroundColor: BRAND.white, borderRadius: 28, border: `1px solid ${BRAND.slate200}`, padding: 32, display: "flex", alignItems: "center", gap: 28, boxShadow: "0 20px 50px rgba(15, 23, 42, 0.06)" }}>
            <PhoneFrame width={215} height={410}>
              <div style={{ flex: 1, backgroundColor: BRAND.surface, padding: "34px 14px 16px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: BRAND.navy, textAlign: "center" }}>ZyreMS App</div>
                <div style={{ padding: 14, borderRadius: 14, backgroundColor: BRAND.navy, color: BRAND.white, textAlign: "center" }}>
                  <CameraIcon size={26} color={BRAND.white} />
                  <div style={{ fontSize: 13, fontWeight: 800, marginTop: 8 }}>Offline Proof</div>
                </div>
                <div style={{ padding: "8px 10px", borderRadius: 10, backgroundColor: "#DCFCE7", color: BRAND.emerald, fontSize: 12, fontWeight: 800, textAlign: "center" }}>
                  Auto-Syncs ✓
                </div>
              </div>
            </PhoneFrame>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: BRAND.slate900 }}>Low-Signal Ready</div>
              {["Capture Offline", "GPS + Timestamp", "Queued Safely"].map((item) => (
                <div key={item} style={{ fontSize: 19, fontWeight: 600, color: BRAND.slate700, display: "flex", alignItems: "center", gap: 10 }}>
                  <CheckIcon size={18} color={BRAND.emerald} />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div style={{ width: 160, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <UploadCloudIcon size={34} color={BRAND.blue} />
            <div style={{ width: 150, height: 6, borderRadius: 99, backgroundColor: BRAND.slate200, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: packetOffset - 36, top: 0, width: 44, height: 6, borderRadius: 99, backgroundColor: BRAND.blue }} />
            </div>
            <span style={{ fontSize: 14, fontWeight: 700, color: BRAND.blue }}>Auto-Sync</span>
          </div>

          <div style={{ flex: 1, backgroundColor: BRAND.white, borderRadius: 28, border: `1px solid ${BRAND.slate200}`, padding: 36, display: "flex", flexDirection: "column", gap: 18, boxShadow: "0 20px 50px rgba(15, 23, 42, 0.06)" }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: BRAND.slate900 }}>ZyreMS Web</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {["Verification", "Clients", "Accounting", "Reports"].map((item) => (
                <div key={item} style={{ padding: "14px 16px", borderRadius: 14, backgroundColor: BRAND.surface, fontSize: 18, fontWeight: 700, color: BRAND.slate700, display: "flex", alignItems: "center", gap: 8 }}>
                  <CheckIcon size={18} color={BRAND.blue} />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- ACT 3: QUICK PROOFS, CLIENTS, MASTERLISTS & PRODUCT MATERIALS ---------------- */
const Act3FieldAndMasterlists: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const phase = sec < 14.5 ? 0 : sec < 20.5 ? 1 : sec < 24.5 ? 2 : 3;

  return (
    <AbsoluteFill>
      <CleanCanvas glowLeft="rgba(59, 130, 246, 0.08)" glowRight="rgba(16, 185, 129, 0.07)" />
      <AbsoluteFill style={{ padding: "36px 56px 92px", display: "flex", flexDirection: "column", justifyContent: "space-between", zIndex: 2 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20 }}>
          {phase === 0 && <CleanHeading eyebrow="Field Capture" title="Submit" accentWord="Quick Proofs" />}
          {phase === 1 && (
            <CleanHeading
              eyebrow="Client Management"
              title="Clients:"
              accentWord={sec < 16.8 ? "Official" : sec < 18.6 ? "Submitted" : "Rejected"}
            />
          )}
          {phase === 2 && (
            <CleanHeading
              eyebrow="Nationwide Masterlists"
              title="Masterlist:"
              accentWord={sec < 22.0 ? "Doctors" : sec < 23.2 ? "Trade Outlets" : "Hospitals"}
            />
          )}
          {phase === 3 && (
            <CleanHeading
              eyebrow="Product Materials"
              title={sec < 28.0 ? "Detailing" : "Product"}
              accentWord={sec < 28.0 ? "Aids" : "Knowledge"}
            />
          )}
        </div>

        {phase === 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ display: "flex", gap: 14 }}>
              <span style={{ padding: "8px 18px", borderRadius: 99, backgroundColor: BRAND.surface, border: `1px solid ${BRAND.slate200}`, color: BRAND.slate700, fontSize: 16, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 8 }}>
                <MapPinIcon size={18} color={BRAND.blue} /> GPS + Timestamp
              </span>
              <span style={{ padding: "8px 18px", borderRadius: 99, backgroundColor: "#ECFDF5", color: BRAND.emerald, fontSize: 16, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 8 }}>
                <CheckIcon size={18} color={BRAND.emerald} /> Offline Ready → Synced
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22 }}>
              {[
                { title: "Visit", desc: "Doctors & Outlets", start: 2.2 },
                { title: "Incidental Calls", desc: "Unplanned Visits", start: 3.4 },
                { title: "Attendance", desc: "Time In & Out", start: 4.5 },
                { title: "Field Activities", desc: "Events & Clinics", start: 5.7 },
                { title: "Purchase Orders", desc: "PO + Proof", start: 7.0 },
                { title: "Collections", desc: "Cash • Check • Bank", start: 8.3 },
              ].map((card, idx) => {
                const cardPop = spring({
                  frame: Math.max(0, frame - Math.round(idx * 0.12 * fps)),
                  fps,
                  config: { damping: 14, stiffness: 150 },
                });
                const isHighlighted = sec >= card.start && sec < card.start + 1.3;
                return (
                  <div
                    key={card.title}
                    style={{
                      backgroundColor: BRAND.white,
                      borderRadius: 22,
                      border: `2px solid ${isHighlighted ? BRAND.blue : BRAND.slate200}`,
                      padding: 30,
                      boxShadow: isHighlighted
                        ? "0 20px 44px rgba(37, 99, 235, 0.16)"
                        : "0 16px 36px rgba(15, 23, 42, 0.05)",
                      transform: `scale(${interpolate(cardPop, [0, 1], [0.88, isHighlighted ? 1.03 : 1])})`,
                      opacity: interpolate(cardPop, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
                    }}
                  >
                    <div style={{ fontSize: 28, fontWeight: 800, color: isHighlighted ? BRAND.blue : BRAND.slate900 }}>{card.title}</div>
                    <div style={{ fontSize: 18, color: BRAND.slate500, fontWeight: 600, marginTop: 6 }}>{card.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {phase === 1 && (
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <ShowcaseFrame
              title={sec < 16.8 ? "Official Clients" : sec < 18.6 ? "Submitted Clients" : "Rejected Clients"}
              url={sec < 16.8 ? "zyre-ms.com/clients/official" : sec < 18.6 ? "zyre-ms.com/clients/submitted" : "zyre-ms.com/clients/rejected"}
              img={sec < 16.8 ? "screenshots/clients/official.png" : sec < 18.6 ? "screenshots/clients/submitted.png" : "screenshots/clients/rejected.png"}
              cursor={{
                x: 92,
                y: interpolate(sec, [14.5, 16.8, 18.6], [190, 212, 234], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                clickAtSec: sec < 16.8 ? 16.4 : sec < 18.6 ? 18.2 : undefined,
                localSec: sec,
              }}
            />
          </div>
        )}

        {phase === 2 && (
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <ShowcaseFrame
              title={sec < 22.0 ? "Doctors Masterlist" : sec < 23.2 ? "Trade Outlets Masterlist" : "Hospitals Masterlist"}
              url={sec < 22.0 ? "zyre-ms.com/masterlists/doctors" : sec < 23.2 ? "zyre-ms.com/masterlists/trade-outlets" : "zyre-ms.com/masterlists/hospitals"}
              img={sec < 22.0 ? "screenshots/masterlists/doctors.png" : sec < 23.2 ? "screenshots/masterlists/trade-outlets.png" : "screenshots/masterlists/hospitals.png"}
              cursor={{
                x: 92,
                y: interpolate(sec, [20.5, 22.0, 23.2], [365, 388, 412], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                clickAtSec: sec < 22.0 ? 21.6 : sec < 23.2 ? 22.8 : undefined,
                localSec: sec,
              }}
            />
          </div>
        )}

        {phase === 3 && (
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <ShowcaseFrame
              title={sec < 28.0 ? "Detailing Aids" : "Product Knowledge"}
              url={sec < 28.0 ? "zyre-ms.com/detailing-aids" : "zyre-ms.com/product-knowledge"}
              img={
                sec < 26.8
                  ? "screenshots/product-materials/detailing-products.jpg"
                  : sec < 28.0
                    ? "screenshots/product-materials/detailing-albums.png"
                    : sec < 29.5
                      ? "screenshots/product-materials/product-knowledge.png"
                      : "screenshots/product-materials/product-training-pdf.png"
              }
            />
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- ACT 4: PROOF AUTHENTICATION (72 - 91s) ---------------- */
const Act4ProofAuthentication: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const showSignature = sec >= 9.5;

  return (
    <AbsoluteFill>
      <CleanCanvas glowLeft="rgba(245, 158, 11, 0.08)" glowRight="rgba(59, 130, 246, 0.07)" />
      <AbsoluteFill style={{ padding: "36px 56px 92px", display: "flex", flexDirection: "column", justifyContent: "space-between", zIndex: 2 }}>
        <CleanHeading
          eyebrow="Proof Authentication"
          title="Automated"
          accentWord={showSignature ? "Signature Check" : "Selfie Scan"}
        />

        <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
          <ShowcaseFrame
            title={showSignature ? "Signature Proofs Authentication" : "Selfie Proofs Authentication"}
            url={showSignature ? "zyre-ms.com/proof-authentication/signatures" : "zyre-ms.com/proof-authentication/selfies"}
            img={showSignature ? "screenshots/proof-authentication/signature-proofs.png" : "screenshots/proof-authentication/selfie-proofs.png"}
            cursor={{
              x: 92,
              y: interpolate(sec, [7.5, 9.5], [240, 266], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              clickAtSec: 9.1,
              localSec: sec,
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- ACT 5: VIDEO MEETINGS (91 - 111s) ---------------- */
const Act5VideoMeetings: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const activeStep = sec < 5.5 ? 0 : sec < 12.0 ? 1 : 2;

  return (
    <AbsoluteFill>
      <CleanCanvas glowLeft="rgba(59, 130, 246, 0.09)" glowRight="rgba(99, 102, 241, 0.07)" />
      <AbsoluteFill style={{ padding: "36px 56px 92px", display: "flex", flexDirection: "column", justifyContent: "space-between", zIndex: 2 }}>
        <CleanHeading
          eyebrow="Video Meetings"
          title="Built-in calls,"
          accentWord={activeStep === 0 ? "instant or scheduled." : activeStep === 1 ? "start anytime." : "auto email invites."}
        />

        <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ borderRadius: 24, boxShadow: "0 32px 80px rgba(15, 23, 42, 0.12), 0 8px 24px rgba(15, 23, 42, 0.06)" }}>
            <BrowserFrame title="Video Meetings" url="zyre-ms.com/video-meetings" width={1600} height={690}>
              <div style={{ position: "relative", width: "100%", height: "100%", backgroundColor: BRAND.white }}>
                <Img
                  src={staticFile("screenshots/video-meetings/meetings-home.png")}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "top left",
                    opacity: activeStep === 0 ? 1 : 0.4,
                  }}
                />
                {activeStep > 0 && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      right: 0,
                      bottom: 0,
                      width: 500,
                      backgroundColor: BRAND.white,
                      boxShadow: "-16px 0 40px rgba(15, 23, 42, 0.18)",
                    }}
                  >
                    <Img
                      src={staticFile(
                        activeStep === 1
                          ? "screenshots/video-meetings/start-meeting.png"
                          : "screenshots/video-meetings/schedule-meeting.png"
                      )}
                      style={{ width: "100%", height: "100%", objectFit: "contain", backgroundColor: BRAND.white }}
                    />
                  </div>
                )}
              </div>
            </BrowserFrame>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- ACT 6: SALES & COLLECTIONS (111 - 133s) ---------------- */
const Act6SalesAndCollections: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const activeIdx = sec < 9.5 ? 0 : sec < 11.8 ? 1 : sec < 13.2 ? 2 : sec < 16.5 ? 3 : 4;
  const TABS = [
    { label: "Inventory", url: "zyre-ms.com/inventory", img: "screenshots/sales-collections/inventory.png" },
    { label: "Purchase Orders", url: "zyre-ms.com/orders", img: "screenshots/sales-collections/orders.png" },
    { label: "Deliveries", url: "zyre-ms.com/deliveries", img: "screenshots/sales-collections/deliveries.png" },
    { label: "Accounts Receivable", url: "zyre-ms.com/ar", img: "screenshots/sales-collections/ar.png" },
    { label: "Collections", url: "zyre-ms.com/collections", img: "screenshots/sales-collections/collections.png" },
  ] as const;
  const active = TABS[activeIdx];

  return (
    <AbsoluteFill>
      <CleanCanvas glowLeft="rgba(16, 185, 129, 0.09)" glowRight="rgba(59, 130, 246, 0.07)" />
      <AbsoluteFill style={{ padding: "36px 56px 92px", display: "flex", flexDirection: "column", justifyContent: "space-between", zIndex: 2 }}>
        <CleanHeading eyebrow="Zyre Accounting Sync" title="Sales & Collections:" accentWord={active.label} />

        <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
          <ShowcaseFrame
            title={active.label}
            url={active.url}
            img={active.img}
            cursor={{
              x: 92,
              y: interpolate(sec, [8.0, 9.5, 11.8, 13.2, 16.5], [260, 284, 308, 332, 356], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              clickAtSec: sec < 9.5 ? 9.1 : sec < 11.8 ? 11.4 : sec < 13.2 ? 12.8 : sec < 16.5 ? 16.1 : undefined,
              localSec: sec,
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- ACT 7: REAL-TIME DASHBOARD (139 - 157s) ---------------- */
const Act7Dashboard: React.FC = () => {
  return (
    <AbsoluteFill>
      <CleanCanvas glowLeft="rgba(59, 130, 246, 0.08)" glowRight="rgba(16, 185, 129, 0.08)" />
      <AbsoluteFill style={{ padding: "36px 56px 92px", display: "flex", flexDirection: "column", justifyContent: "space-between", zIndex: 2 }}>
        <CleanHeading eyebrow="Live Visibility" title="Real-Time" accentWord="Dashboard" />

        <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
          <ShowcaseFrame
            title="Real-Time Dashboard"
            url="zyre-ms.com/dashboard"
            img="screenshots/dashboard-reports/dashboard.png"
            zoom={{ from: 1, to: 1.09, panX: -16, panY: -12, origin: "55% 28%" }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- ACT 8: REPORTS & CLOSING (157 - 188s) ---------------- */
const Act8ReportsAndClosing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const showFinalTitle = sec >= 18.0;

  if (showFinalTitle) {
    return (
      <AbsoluteFill>
        <CleanCanvas glowLeft="rgba(59, 130, 246, 0.12)" glowRight="rgba(16, 185, 129, 0.10)" />
        <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24, zIndex: 2, padding: "0 100px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <Img src={staticFile("zyre-with-text.png")} style={{ height: 84, objectFit: "contain" }} />
            <div
              style={{
                fontSize: 28,
                fontWeight: 800,
                color: BRAND.navy,
                letterSpacing: -0.3,
              }}
            >
              Zyre Marketing System (ZyreMS)
            </div>
          </div>
          <CleanHeading title="Faster in the Field." accentWord="Clearer for Everyone." align="center" />
          <div style={{ display: "flex", gap: 14 }}>
            {["Field App", "Web Oversight", "Accounting Sync"].map((pillar) => (
              <span
                key={pillar}
                style={{
                  padding: "10px 24px",
                  borderRadius: 99,
                  backgroundColor: BRAND.surface,
                  border: `1px solid ${BRAND.slate200}`,
                  color: BRAND.slate700,
                  fontSize: 19,
                  fontWeight: 700,
                }}
              >
                {pillar}
              </span>
            ))}
          </div>
          <div
            style={{
              padding: "18px 44px",
              borderRadius: 99,
              backgroundColor: BRAND.blue,
              color: BRAND.white,
              fontSize: 28,
              fontWeight: 800,
              boxShadow: "0 18px 40px rgba(37, 99, 235, 0.28)",
            }}
          >
            Let&apos;s Start the Live Demo →
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  const REPORTS_LIST = [
    "Doctor Clients Summary",
    "Trade Outlet Summary",
    "Call Tracker",
    "Daily Call Plan",
    "SFE Report",
    "Liquidation Summary",
    "Attendance Report",
    "Vehicle Mileage",
  ];

  return (
    <AbsoluteFill>
      <CleanCanvas glowLeft="rgba(59, 130, 246, 0.08)" glowRight="rgba(16, 185, 129, 0.08)" />
      <AbsoluteFill style={{ padding: "34px 56px 92px", display: "flex", flexDirection: "column", justifyContent: "space-between", zIndex: 2 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20 }}>
          <CleanHeading eyebrow="PDF & Excel Exports" title="Instant" accentWord="Reports" />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, maxWidth: 820, justifyContent: "flex-end" }}>
            {REPORTS_LIST.map((rep, idx) => {
              const active = sec >= 3.5 + idx * 1.6 && sec < 3.5 + (idx + 1) * 1.6;
              return (
                <span
                  key={rep}
                  style={{
                    padding: "6px 14px",
                    borderRadius: 99,
                    backgroundColor: active ? BRAND.blue : BRAND.surface,
                    border: `1px solid ${active ? BRAND.blue : BRAND.slate200}`,
                    color: active ? BRAND.white : BRAND.slate700,
                    fontSize: 14,
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                  }}
                >
                  {rep}
                </span>
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
          <ShowcaseFrame
            title="ZyreMS — Reports"
            url="zyre-ms.com/reports"
            img="screenshots/dashboard-reports/reports.png"
            zoom={{ from: 1, to: 1.9, panX: -40, panY: -20, origin: "86% 36%", startSec: 2.3, endSec: 5.5 }}
            cursor={{
              x: interpolate(sec, [0.4, 1.8], [1040, 1340], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              }),
              y: interpolate(sec, [0.4, 1.8], [320, 212], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              }),
              clickAtSec: 2.0,
              localSec: sec,
            }}
            height={650}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const NatConPresentation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const crossfadeFrames = Math.round(CROSSFADE_SEC * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.white, fontFamily: "system-ui, -apple-system, sans-serif", overflow: "hidden" }}>
      {ACTS.map((act) => (
        <Sequence
          key={act.id}
          from={Math.round(act.startSec * fps)}
          durationInFrames={Math.round(act.durationSec * fps)}
        >
          <Audio src={staticFile(`audio/convention/${act.id}.wav`)} />
        </Sequence>
      ))}

      <Sequence durationInFrames={Math.round(OPENING_SEC * fps) + crossfadeFrames}>
        <Audio src={staticFile("audio/convention/intro-chime.wav")} volume={0.45} />
        <CleanTransition durationInFrames={Math.round(OPENING_SEC * fps) + crossfadeFrames} mode="pop" fadeIn={false}>
          <Act0Opening />
        </CleanTransition>
      </Sequence>

      <Sequence from={Math.round(ACTS[0].startSec * fps)} durationInFrames={Math.round(ACTS[0].durationSec * fps) + crossfadeFrames}>
        <CleanTransition durationInFrames={Math.round(ACTS[0].durationSec * fps) + crossfadeFrames} mode="pop">
          <Act1MarkiEra />
        </CleanTransition>
      </Sequence>

      <Sequence from={Math.round(ACTS[1].startSec * fps)} durationInFrames={Math.round(ACTS[1].durationSec * fps) + crossfadeFrames}>
        <CleanTransition durationInFrames={Math.round(ACTS[1].durationSec * fps) + crossfadeFrames} mode="zoom-up">
          <Act2PlatformSplit />
        </CleanTransition>
      </Sequence>

      <Sequence from={Math.round(ACTS[2].startSec * fps)} durationInFrames={Math.round(ACTS[2].durationSec * fps) + crossfadeFrames}>
        <CleanTransition durationInFrames={Math.round(ACTS[2].durationSec * fps) + crossfadeFrames} mode="slide-left">
          <Act3FieldAndMasterlists />
        </CleanTransition>
      </Sequence>

      <Sequence from={Math.round(ACTS[3].startSec * fps)} durationInFrames={Math.round(ACTS[3].durationSec * fps) + crossfadeFrames}>
        <CleanTransition durationInFrames={Math.round(ACTS[3].durationSec * fps) + crossfadeFrames} mode="slide-up">
          <Act4ProofAuthentication />
        </CleanTransition>
      </Sequence>

      <Sequence from={Math.round(ACTS[4].startSec * fps)} durationInFrames={Math.round(ACTS[4].durationSec * fps) + crossfadeFrames}>
        <CleanTransition durationInFrames={Math.round(ACTS[4].durationSec * fps) + crossfadeFrames} mode="zoom-up">
          <Act5VideoMeetings />
        </CleanTransition>
      </Sequence>

      <Sequence from={Math.round(ACTS[5].startSec * fps)} durationInFrames={Math.round(ACTS[5].durationSec * fps) + crossfadeFrames}>
        <CleanTransition durationInFrames={Math.round(ACTS[5].durationSec * fps) + crossfadeFrames} mode="slide-left">
          <Act6SalesAndCollections />
        </CleanTransition>
      </Sequence>

      <Sequence from={Math.round(ACTS[6].startSec * fps)} durationInFrames={Math.round(ACTS[6].durationSec * fps) + crossfadeFrames}>
        <CleanTransition durationInFrames={Math.round(ACTS[6].durationSec * fps) + crossfadeFrames} mode="zoom-up">
          <Act7Dashboard />
        </CleanTransition>
      </Sequence>

      <Sequence from={Math.round(ACTS[7].startSec * fps)} durationInFrames={Math.round(ACTS[7].durationSec * fps)}>
        <CleanTransition durationInFrames={Math.round(ACTS[7].durationSec * fps)} mode="pop" fadeOut={false}>
          <Act8ReportsAndClosing />
        </CleanTransition>
      </Sequence>

      <ConventionSubtitleBar sec={sec} />
    </AbsoluteFill>
  );
};
