import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../theme";

export type CharacterRole = "psr" | "dsm" | "admin";
export type CharacterAction = "idle" | "walk" | "phone" | "point" | "type" | "celebrate";

export interface IllustratedCharacterProps {
  role?: CharacterRole;
  action?: CharacterAction;
  height?: number;
  accentColor?: string;
  label?: string;
  speechBubble?: string;
  enterFrom?: "left" | "right" | "bottom" | "none";
  walkAcross?: {
    fromX: number;
    toX: number;
    startSec?: number;
    endSec?: number;
  };
  flipX?: boolean;
  isTalking?: boolean;
}

const PALETTES: Record<
  CharacterRole,
  {
    skin: string;
    blush: string;
    hair: string;
    shirt: string;
    collar: string;
    pants: string;
    shoes: string;
    glasses?: boolean;
  }
> = {
  psr: {
    skin: "#F4C2A5",
    blush: "#EDA286",
    hair: "#E65C1C",
    shirt: "#EFE7D6",
    collar: "#FFFFFF",
    pants: "#7C523B",
    shoes: "#333333",
  },
  dsm: {
    skin: "#F2BE9F",
    blush: "#EB9C80",
    hair: "#4A2C22",
    shirt: "#1E3A5F",
    collar: "#FFFFFF",
    pants: "#475569",
    shoes: "#1E293B",
  },
  admin: {
    skin: "#F3C1A3",
    blush: "#ECA084",
    hair: "#27272A",
    shirt: "#0F766E",
    collar: "#CCFBF1",
    pants: "#1E293B",
    shoes: "#111827",
    glasses: true,
  },
};

/**
 * True articulated flat-vector SVG character matching the reference illustration style.
 * Head, eyes, mouth, arms, and legs animate independently per frame.
 */
export const IllustratedCharacter: React.FC<IllustratedCharacterProps> = ({
  role = "psr",
  action = "idle",
  height = 240,
  accentColor = BRAND.blue,
  label,
  speechBubble,
  enterFrom = "bottom",
  walkAcross,
  flipX = false,
  isTalking = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const pal = PALETTES[role];

  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const enterOffsetX =
    enterFrom === "left"
      ? interpolate(enter, [0, 1], [-110, 0])
      : enterFrom === "right"
        ? interpolate(enter, [0, 1], [110, 0])
        : 0;
  const enterOffsetY =
    enterFrom === "bottom" ? interpolate(enter, [0, 1], [60, 0]) : 0;

  const walkX = walkAcross
    ? interpolate(
        t,
        [walkAcross.startSec ?? 0.5, walkAcross.endSec ?? 4.5],
        [walkAcross.fromX, walkAcross.toX],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.cubic),
        }
      )
    : 0;

  const isWalking =
    action === "walk" ||
    (walkAcross !== undefined &&
      t >= (walkAcross.startSec ?? 0.5) &&
      t <= (walkAcross.endSec ?? 4.5));

  // Blink every ~3s
  const blinkPhase = t % 3.1;
  const eyeScaleY = blinkPhase > 2.95 ? 0.14 : 1;

  // Talking mouth
  const talkPulse = isTalking
    ? 0.35 + 0.35 * Math.sin(t * 14) + 0.25 * Math.cos(t * 21)
    : 0;

  // Articulated joint angles (in degrees)
  let bodyY = Math.sin(t * 2.6) * 2.5;
  let headTilt = Math.sin(t * 2.2) * 2.5;
  let leftLegAngle = 0;
  let rightLegAngle = 0;
  let leftArmAngle = 6;
  let rightArmAngle = -6;
  let showPhone = false;
  let showLaptop = false;
  let showFlash = false;

  if (isWalking) {
    const stride = t * 8.2;
    bodyY = -Math.abs(Math.sin(stride)) * 7;
    headTilt = Math.sin(stride) * 3.5;
    leftLegAngle = Math.sin(stride) * 26;
    rightLegAngle = -Math.sin(stride) * 26;
    leftArmAngle = -Math.sin(stride) * 24;
    rightArmAngle = Math.sin(stride) * 24;
  } else if (action === "phone") {
    showPhone = true;
    const raise = Math.sin(t * 3.2) * 5;
    headTilt = 4;
    rightArmAngle = -92 + raise;
    leftArmAngle = 12;
    showFlash = (t % 2.4) > 1.8 && (t % 2.4) < 2.05;
  } else if (action === "point") {
    const pulse = Math.sin(t * 6.5) * 6;
    headTilt = -3;
    rightArmAngle = -85 + pulse;
    leftArmAngle = 10;
  } else if (action === "type") {
    showLaptop = true;
    const tap = Math.sin(t * 14) * 6;
    headTilt = 7;
    leftArmAngle = -52 + tap;
    rightArmAngle = -52 - tap;
  } else if (action === "celebrate") {
    const hop = Math.abs(Math.sin(t * 5.8)) * 16;
    const wave = Math.sin(t * 9.5) * 14;
    bodyY = -hop;
    headTilt = Math.sin(t * 5.8) * 5;
    leftArmAngle = -148 + wave;
    rightArmAngle = 148 - wave;
    leftLegAngle = Math.sin(t * 5.8) * 10;
    rightLegAngle = -Math.sin(t * 5.8) * 10;
  }

  const enterOpacity = interpolate(enter, [0, 0.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        userSelect: "none",
        opacity: enterOpacity,
        transform: `translate(${enterOffsetX + walkX}px, ${enterOffsetY}px)`,
      }}
    >
      {speechBubble && (
        <div
          style={{
            marginBottom: 6,
            padding: "8px 14px",
            borderRadius: 14,
            backgroundColor: BRAND.white,
            border: `2px solid ${accentColor}`,
            color: BRAND.slate900,
            fontSize: 15,
            fontWeight: 700,
            boxShadow: "0 8px 20px rgba(15, 23, 42, 0.12)",
            whiteSpace: "nowrap",
          }}
        >
          {speechBubble}
        </div>
      )}

      <svg
        width={height * 0.65}
        height={height}
        viewBox="0 0 180 280"
        style={{
          overflow: "visible",
          transform: flipX ? "scaleX(-1)" : undefined,
        }}
      >
        {/* Ground shadow */}
        <ellipse
          cx={90}
          cy={266}
          rx={action === "celebrate" ? 28 : 38}
          ry={7}
          fill="rgba(15, 23, 42, 0.15)"
        />

        <g transform={`translate(0, ${bodyY})`}>
          {/* Left Leg (hip pivot 76, 156) */}
          <g transform={`rotate(${leftLegAngle}, 76, 156)`}>
            <rect x={66} y={154} width={20} height={96} rx={8} fill={pal.pants} />
            {/* Shoe */}
            <path d="M 65 248 L 87 248 L 87 259 Q 72 263 63 257 Z" fill={pal.shoes} />
          </g>

          {/* Right Leg (hip pivot 104, 156) */}
          <g transform={`rotate(${rightLegAngle}, 104, 156)`}>
            <rect x={94} y={154} width={20} height={96} rx={8} fill={pal.pants} />
            {/* Shoe */}
            <path d="M 93 248 L 116 248 L 122 257 Q 108 261 93 259 Z" fill={pal.shoes} />
          </g>

          {/* Left Arm (shoulder pivot 58, 92) */}
          <g transform={`rotate(${leftArmAngle}, 58, 92)`}>
            {/* Sleeve */}
            <rect x={46} y={84} width={22} height={32} rx={9} fill={pal.shirt} />
            {/* Forearm + Hand */}
            <rect x={49} y={110} width={15} height={46} rx={7.5} fill={pal.skin} />
            <circle cx={56.5} cy={157} r={8.5} fill={pal.skin} />
          </g>

          {/* Torso / Shirt */}
          <rect x={58} y={82} width={64} height={78} rx={16} fill={pal.shirt} />
          {/* Neck */}
          <rect x={81} y={66} width={18} height={22} rx={7} fill={pal.skin} />
          {/* White Collar */}
          <polygon points="78,82 90,94 82,97 73,86" fill={pal.collar} />
          <polygon points="102,82 90,94 98,97 107,86" fill={pal.collar} />

          {/* Head (neck pivot 90, 68) */}
          <g transform={`rotate(${headTilt}, 90, 68)`}>
            {/* Ears */}
            <circle cx={66} cy={46} r={7} fill={pal.skin} />
            <circle cx={114} cy={46} r={7} fill={pal.skin} />
            {/* Face */}
            <rect x={68} y={20} width={44} height={50} rx={21} fill={pal.skin} />

            {/* Hair */}
            {role === "dsm" ? (
              <path
                d="M 64 42 Q 62 12 90 12 Q 118 12 116 42 Q 112 24 90 24 Q 68 24 64 42 Z"
                fill={pal.hair}
              />
            ) : (
              <path
                d="M 66 36 Q 64 14 86 12 L 96 6 L 98 15 L 114 11 L 109 23 L 118 24 Q 108 32 90 28 Q 74 28 66 36 Z"
                fill={pal.hair}
              />
            )}

            {/* Eyebrows */}
            <rect x={75} y={34} width={9} height={2.8} rx={1.4} fill="#27272A" />
            <rect x={96} y={34} width={9} height={2.8} rx={1.4} fill="#27272A" />

            {/* Eyes */}
            <ellipse cx={79.5} cy={42} rx={3} ry={3.5 * eyeScaleY} fill="#1F2937" />
            <ellipse cx={100.5} cy={42} rx={3} ry={3.5 * eyeScaleY} fill="#1F2937" />

            {/* Glasses for Admin */}
            {pal.glasses && (
              <g stroke="#1E293B" strokeWidth={2.2} fill="none">
                <rect x={73} y={37} width={13} height={10} rx={3} />
                <rect x={94} y={37} width={13} height={10} rx={3} />
                <line x1={86} y1={42} x2={94} y2={42} />
              </g>
            )}

            {/* Soft Rosy Cheeks */}
            <circle cx={75} cy={50} r={4.5} fill={pal.blush} opacity={0.6} />
            <circle cx={105} cy={50} r={4.5} fill={pal.blush} opacity={0.6} />

            {/* Nose */}
            <path d="M 89 44 Q 92 48 89 50" fill="none" stroke="#D89B7B" strokeWidth={2} strokeLinecap="round" />

            {/* Animated Mouth */}
            {action === "celebrate" ? (
              <path d="M 81 55 Q 90 64 99 55 Z" fill="#991B1B" />
            ) : isTalking && talkPulse > 0.45 ? (
              <ellipse cx={90} cy={56} rx={5} ry={2.5 + talkPulse * 3} fill="#991B1B" />
            ) : (
              <path d="M 83 56 Q 90 61 97 56" fill="none" stroke="#8C5343" strokeWidth={2.4} strokeLinecap="round" />
            )}
          </g>

          {/* Right Arm (shoulder pivot 122, 92) */}
          <g transform={`rotate(${rightArmAngle}, 122, 92)`}>
            {/* Sleeve */}
            <rect x={112} y={84} width={22} height={32} rx={9} fill={pal.shirt} />
            {/* Forearm + Hand */}
            <rect x={116} y={110} width={15} height={46} rx={7.5} fill={pal.skin} />
            <circle cx={123.5} cy={157} r={8.5} fill={pal.skin} />

            {/* Phone attached to hand when taking Quick Proof */}
            {showPhone && (
              <g transform="translate(115, 148) rotate(82)">
                <rect x={-9} y={-16} width={18} height={30} rx={4} fill="#0F172A" stroke={BRAND.blue} strokeWidth={2} />
                <rect x={-6} y={-12} width={12} height={20} rx={2} fill="#BAE6FD" />
                {showFlash && <circle cx={0} cy={-20} r={10} fill="#FEF08A" opacity={0.85} />}
              </g>
            )}
          </g>

          {/* Laptop in front when typing */}
          {showLaptop && (
            <g transform="translate(106, 122)">
              <polygon points="0,16 36,16 44,-8 12,-8" fill="#CBD5E1" stroke="#475569" strokeWidth={2} />
              <rect x={-6} y={16} width={44} height={6} rx={3} fill="#64748B" />
            </g>
          )}
        </g>
      </svg>

      {label && (
        <div
          style={{
            marginTop: 6,
            padding: "4px 12px",
            borderRadius: 99,
            backgroundColor: accentColor,
            color: BRAND.white,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: 0.5,
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};
