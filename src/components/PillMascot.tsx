import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../theme";

export type PointDirection = "right" | "up-right" | "down-right" | "up" | "left";

interface PillMascotProps {
  pointDirection?: PointDirection;
  mood?: "teaching" | "happy" | "celebrate";
  isTalking?: boolean;
  size?: number;
  caption?: string;
}

/**
 * Animated red-and-blue Zyre medicine pill mascot with face, company logo,
 * talking mouth, waving/pointing hands, and feet for guiding tutorial steps.
 */
export const PillMascot: React.FC<PillMascotProps> = ({
  pointDirection = "right",
  mood = "teaching",
  isTalking = true,
  size = 180,
  caption,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Gentle idle bounce + slight talking nod
  const cycle = (frame % (fps * 1.6)) / (fps * 1.6);
  const talkNod = isTalking ? Math.sin((frame / fps) * Math.PI * 5.2) * 1.8 : 0;
  const bobY = Math.sin(cycle * Math.PI * 2) * 4 + talkNod;

  // Periodic eye blink every ~3 seconds
  const blinkPhase = (frame % (fps * 3)) / fps;
  const eyeScaleY = blinkPhase > 2.82 && blinkPhase < 2.96 ? 0.12 : 1;

  // Talking mouth animation (varied syllable rhythm)
  const talkTime = frame / fps;
  const rawSyllable =
    0.5 +
    0.32 * Math.sin(talkTime * 15.5) +
    0.18 * Math.cos(talkTime * 23.0);
  const mouthOpen = isTalking ? Math.max(0.12, Math.min(1, rawSyllable)) : 0;
  const mouthRx = 7 + mouthOpen * 4.5;
  const mouthRy = 2.5 + mouthOpen * 7.5;

  // Pointing arm gentle thrust
  const pointPulse = Math.sin(((frame % (fps * 0.9)) / (fps * 0.9)) * Math.PI * 2) * 6;

  // Left arm gentle wave (more expressive when talking)
  const leftWaveAngle =
    Math.sin(((frame % (fps * 1.4)) / (fps * 1.4)) * Math.PI * 2) * (isTalking ? 12 : 7);

  // Foot tap when celebrating or moving
  const footBounce = mood === "celebrate" ? Math.abs(Math.sin(cycle * Math.PI * 4)) * 5 : 0;

  const armAngleMap: Record<PointDirection, number> = {
    right: -6,
    "up-right": -34,
    "down-right": 26,
    up: -62,
    left: 175,
  };
  const basePointAngle = armAngleMap[pointDirection];

  // Entrance pop
  const entranceScale = interpolate(frame % (10 * fps), [0, 0.35 * fps], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.4)),
  });

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, scale: entranceScale }}>
      <div style={{ width: size, height: size * 1.12, position: "relative", flexShrink: 0 }}>
        <svg
          width={size}
          height={size * 1.12}
          viewBox="0 0 200 225"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ overflow: "visible" }}
        >
          {/* Ground Shadow */}
          <ellipse cx="100" cy="212" rx="46" ry="8" fill="rgba(15, 23, 42, 0.14)" />

          {/* Animated Character Group */}
          <g transform={`translate(0, ${bobY})`}>
            {/* Left Leg & Foot */}
            <g transform={`translate(0, ${-footBounce * 0.4})`}>
              <path d="M80 170 L76 196" stroke="#1E293B" strokeWidth="9" strokeLinecap="round" />
              <ellipse cx="69" cy="200" rx="16" ry="9" fill="#184d79" stroke="#0F172A" strokeWidth="3" />
              <ellipse cx="67" cy="198" rx="6" ry="2.5" fill="rgba(255,255,255,0.28)" />
            </g>

            {/* Right Leg & Foot */}
            <g transform={`translate(0, ${-footBounce})`}>
              <path d="M120 170 L124 196" stroke="#1E293B" strokeWidth="9" strokeLinecap="round" />
              <ellipse cx="131" cy="200" rx="16" ry="9" fill="#DC2626" stroke="#0F172A" strokeWidth="3" />
              <ellipse cx="129" cy="198" rx="6" ry="2.5" fill="rgba(255,255,255,0.28)" />
            </g>

            {/* Left Arm (Waving / Relaxed) */}
            <g transform={`rotate(${leftWaveAngle}, 50, 114)`}>
              <path d="M50 114 Q30 122 24 102" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" fill="none" />
              {/* White Cartoon Glove */}
              <circle cx="22" cy="98" r="11" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
              <circle cx="15" cy="92" r="4.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
            </g>

            {/* Capsule Pill Body */}
            <defs>
              <clipPath id="pillClip">
                <rect x="48" y="24" width="104" height="152" rx="52" />
              </clipPath>
              <linearGradient id="redCapGrad" x1="48" y1="24" x2="152" y2="100" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EF4444" />
                <stop offset="100%" stopColor="#B91C1C" />
              </linearGradient>
              <linearGradient id="blueCapGrad" x1="48" y1="100" x2="152" y2="176" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#184d79" />
              </linearGradient>
            </defs>

            <g clipPath="url(#pillClip)">
              {/* Top Red Half */}
              <rect x="48" y="24" width="104" height="76" fill="url(#redCapGrad)" />
              {/* Bottom Blue Half */}
              <rect x="48" y="100" width="104" height="76" fill="url(#blueCapGrad)" />
              {/* Center Seam */}
              <line x1="48" y1="100" x2="152" y2="100" stroke="#0F172A" strokeWidth="3" strokeOpacity="0.35" />
              {/* Glossy Capsule Highlight */}
              <path
                d="M64 46 C64 36, 72 34, 78 34"
                stroke="rgba(255,255,255,0.55)"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <line
                x1="62"
                y1="58"
                x2="62"
                y2="88"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </g>

            {/* Pill Outer Border */}
            <rect x="48" y="24" width="104" height="152" rx="52" stroke="#0F172A" strokeWidth="4" fill="none" />

            {/* Face on Top Red Half */}
            {/* Eyes */}
            <g transform={`translate(82, 62) scale(1, ${eyeScaleY})`}>
              <ellipse cx="0" cy="0" rx="6.5" ry="8" fill="#0F172A" />
              <circle cx="-2" cy="-2.5" r="2.2" fill="#FFFFFF" />
            </g>
            <g transform={`translate(118, 62) scale(1, ${eyeScaleY})`}>
              <ellipse cx="0" cy="0" rx="6.5" ry="8" fill="#0F172A" />
              <circle cx="-2" cy="-2.5" r="2.2" fill="#FFFFFF" />
            </g>

            {/* Rosy Cheeks */}
            <ellipse cx="70" cy="73" rx="6" ry="3.5" fill="#FCA5A5" opacity="0.65" />
            <ellipse cx="130" cy="73" rx="6" ry="3.5" fill="#FCA5A5" opacity="0.65" />

            {/* Smile / Animated Talking Mouth */}
            {isTalking ? (
              <g>
                <ellipse
                  cx="100"
                  cy="81"
                  rx={mouthRx}
                  ry={mouthRy}
                  fill="#7F1D1D"
                  stroke="#0F172A"
                  strokeWidth="2.8"
                />
                {/* Tongue / Smile highlight inside open mouth */}
                {mouthOpen > 0.35 && (
                  <ellipse cx="100" cy={81 + mouthRy * 0.45} rx={mouthRx * 0.58} ry={mouthRy * 0.36} fill="#FB7185" />
                )}
              </g>
            ) : mood === "celebrate" ? (
              <path d="M88 76 Q100 91 112 76 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
            ) : (
              <path d="M88 77 Q100 88 112 77" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            )}

            {/* White Company Logo Badge on Blue Half */}
            <circle cx="100" cy="136" r="22" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />

            {/* Right Arm (Pointing at Sections / UI) */}
            <g transform={`rotate(${basePointAngle}, 148, 112) translate(${pointPulse}, 0)`}>
              <path d="M148 112 L182 112" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" />
              {/* Pointing Glove + Index Finger */}
              <circle cx="185" cy="112" r="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
              <rect x="188" y="106" width="18" height="8" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
            </g>
          </g>
        </svg>

        {/* Embedded Zyre Company Logo inside the white chest badge */}
        <div
          style={{
            position: "absolute",
            left: size * 0.5 - size * 0.145,
            top: size * 1.12 * (136 / 225) - size * 0.145 + bobY * (size / 200),
            width: size * 0.29,
            height: size * 0.29,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <Img
            src={staticFile("zyre-logo.png")}
            style={{ width: "84%", height: "84%", objectFit: "contain" }}
          />
        </div>
      </div>

      {/* Optional Teaching Callout Bubble */}
      {caption && (
        <div
          style={{
            backgroundColor: BRAND.ice,
            border: `2px solid ${BRAND.navy}`,
            borderRadius: 16,
            padding: "12px 18px",
            maxWidth: 390,
            boxShadow: "0 10px 24px rgba(24, 77, 121, 0.12)",
            position: "relative",
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 800, color: BRAND.blue, letterSpacing: 0.6, marginBottom: 3 }}>
            ZYRE PILL GUIDE
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, color: BRAND.navy, lineHeight: 1.35 }}>{caption}</div>
        </div>
      )}
    </div>
  );
};
