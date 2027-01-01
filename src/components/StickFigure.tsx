import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../theme";

export type StickFigureAction =
  | "idle"
  | "walk"
  | "wave"
  | "point"
  | "phone"
  | "type"
  | "celebrate";

export interface StickFigureProps {
  action?: StickFigureAction;
  size?: number;
  color?: string;
  accentColor?: string;
  strokeWidth?: number;
  flipX?: boolean;
  label?: string;
  speechBubble?: string;
}

/**
 * Reusable frame-accurate SVG stick figure with articulated joints
 * (neck, shoulders, elbows, hips, knees) driven by Remotion's current frame.
 */
export const StickFigure: React.FC<StickFigureProps> = ({
  action = "idle",
  size = 220,
  color = BRAND.navy,
  accentColor = BRAND.blue,
  strokeWidth = 6,
  flipX = false,
  label,
  speechBubble,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Periodic eye blink every ~3.2s
  const blinkPhase = t % 3.2;
  const eyeScaleY = blinkPhase > 3.04 ? 0.15 : 1;

  // Default neutral pose (viewBox 0 0 140 200)
  let bodyBob = Math.sin(t * 2.5) * 2;
  let headTilt = 0;

  // Hip & shoulder base coordinates
  const hipX = 70;
  const hipY = 114;
  const shoulderX = 70;
  const shoulderY = 66;

  // Joint positions
  let leftElbow = { x: 48, y: 88 };
  let leftHand = { x: 42, y: 112 };
  let rightElbow = { x: 92, y: 88 };
  let rightHand = { x: 98, y: 112 };

  let leftKnee = { x: 58, y: 148 };
  let leftFoot = { x: 54, y: 182 };
  let rightKnee = { x: 82, y: 148 };
  let rightFoot = { x: 86, y: 182 };

  let showPhone = false;
  let showLaptop = false;

  if (action === "walk") {
    const stride = t * 7.5;
    const swing = Math.sin(stride);
    const liftL = Math.max(0, Math.cos(stride)) * 10;
    const liftR = Math.max(0, -Math.cos(stride)) * 10;
    bodyBob = Math.abs(Math.sin(stride)) * -6;
    headTilt = Math.sin(stride) * 2;

    // Legs
    leftKnee = { x: 70 - swing * 18, y: 148 - liftL * 0.5 };
    leftFoot = { x: 70 - swing * 28, y: 182 - liftL };
    rightKnee = { x: 70 + swing * 18, y: 148 - liftR * 0.5 };
    rightFoot = { x: 70 + swing * 28, y: 182 - liftR };

    // Opposite arms
    leftElbow = { x: 70 + swing * 14, y: 88 };
    leftHand = { x: 70 + swing * 24, y: 108 - Math.abs(swing) * 6 };
    rightElbow = { x: 70 - swing * 14, y: 88 };
    rightHand = { x: 70 - swing * 24, y: 108 - Math.abs(swing) * 6 };
  } else if (action === "wave") {
    const wave = Math.sin(t * 9);
    headTilt = -4 + wave * 3;
    rightElbow = { x: 96, y: 56 };
    rightHand = { x: 112 + wave * 12, y: 34 + Math.abs(wave) * 4 };
    leftElbow = { x: 50, y: 90 };
    leftHand = { x: 46, y: 114 };
  } else if (action === "point") {
    const pulse = Math.sin(t * 6) * 4;
    headTilt = 3;
    rightElbow = { x: 98, y: 66 };
    rightHand = { x: 126 + pulse, y: 64 };
    leftElbow = { x: 50, y: 90 };
    leftHand = { x: 46, y: 114 };
  } else if (action === "phone") {
    showPhone = true;
    const tap = Math.sin(t * 4) * 2;
    headTilt = 4;
    rightElbow = { x: 92, y: 78 };
    rightHand = { x: 106, y: 58 + tap };
    leftElbow = { x: 52, y: 88 };
    leftHand = { x: 50, y: 110 };
  } else if (action === "type") {
    showLaptop = true;
    const tapL = Math.sin(t * 14) * 3;
    const tapR = Math.cos(t * 14) * 3;
    headTilt = 6;
    leftElbow = { x: 54, y: 88 };
    leftHand = { x: 84, y: 94 + tapL };
    rightElbow = { x: 78, y: 88 };
    rightHand = { x: 98, y: 94 + tapR };
  } else if (action === "celebrate") {
    const jump = Math.abs(Math.sin(t * 5.5)) * 16;
    const cheer = Math.sin(t * 10) * 8;
    bodyBob = -jump;
    headTilt = Math.sin(t * 5) * 4;

    leftElbow = { x: 44, y: 52 };
    leftHand = { x: 32 + cheer, y: 28 };
    rightElbow = { x: 96, y: 52 };
    rightHand = { x: 108 - cheer, y: 28 };

    leftKnee = { x: 54, y: 146 + jump * 0.15 };
    leftFoot = { x: 46, y: 178 };
    rightKnee = { x: 86, y: 146 + jump * 0.15 };
    rightFoot = { x: 94, y: 178 };
  }

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
        userSelect: "none",
      }}
    >
      {speechBubble && (
        <div
          style={{
            marginBottom: 8,
            padding: "8px 14px",
            borderRadius: 14,
            backgroundColor: BRAND.white,
            border: `2px solid ${accentColor}`,
            color: BRAND.slate900,
            fontSize: 15,
            fontWeight: 700,
            boxShadow: "0 8px 20px rgba(15, 23, 42, 0.1)",
            whiteSpace: "nowrap",
          }}
        >
          {speechBubble}
        </div>
      )}

      <svg
        width={size * 0.7}
        height={size}
        viewBox="0 0 140 200"
        style={{
          overflow: "visible",
          transform: flipX ? "scaleX(-1)" : undefined,
        }}
      >
        {/* Ground shadow */}
        <ellipse
          cx={70}
          cy={188}
          rx={action === "celebrate" ? 20 : 28}
          ry={5}
          fill="rgba(15, 23, 42, 0.14)"
        />

        <g transform={`translate(0, ${bodyBob})`}>
          {/* Legs */}
          <polyline
            points={`${hipX},${hipY} ${leftKnee.x},${leftKnee.y} ${leftFoot.x},${leftFoot.y}`}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points={`${hipX},${hipY} ${rightKnee.x},${rightKnee.y} ${rightFoot.x},${rightFoot.y}`}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Left Arm (behind torso) */}
          <polyline
            points={`${shoulderX},${shoulderY} ${leftElbow.x},${leftElbow.y} ${leftHand.x},${leftHand.y}`}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Torso */}
          <line
            x1={shoulderX}
            y1={shoulderY}
            x2={hipX}
            y2={hipY}
            stroke={color}
            strokeWidth={strokeWidth + 1}
            strokeLinecap="round"
          />

          {/* Head */}
          <g transform={`rotate(${headTilt}, 70, 42)`}>
            <circle
              cx={70}
              cy={40}
              r={20}
              fill={BRAND.white}
              stroke={color}
              strokeWidth={strokeWidth}
            />
            {/* Eyes */}
            <ellipse cx={64} cy={38} rx={2.5} ry={3.2 * eyeScaleY} fill={color} />
            <ellipse cx={76} cy={38} rx={2.5} ry={3.2 * eyeScaleY} fill={color} />
            {/* Smile */}
            {action === "celebrate" ? (
              <path
                d="M 62 45 Q 70 54 78 45 Z"
                fill={accentColor}
                stroke={color}
                strokeWidth={2}
              />
            ) : (
              <path
                d="M 63 46 Q 70 52 77 46"
                fill="none"
                stroke={color}
                strokeWidth={2.5}
                strokeLinecap="round"
              />
            )}
          </g>

          {/* Right Arm */}
          <polyline
            points={`${shoulderX},${shoulderY} ${rightElbow.x},${rightElbow.y} ${rightHand.x},${rightHand.y}`}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Optional Props */}
          {showPhone && (
            <g transform={`translate(${rightHand.x - 4}, ${rightHand.y - 16})`}>
              <rect
                x={0}
                y={0}
                width={14}
                height={24}
                rx={3}
                fill={accentColor}
                stroke={color}
                strokeWidth={2.5}
              />
              <rect x={2.5} y={3} width={9} height={15} rx={1.5} fill={BRAND.ice} />
            </g>
          )}

          {showLaptop && (
            <g transform="translate(88, 92)">
              <polyline
                points="0,8 26,8 34,-12"
                fill="none"
                stroke={accentColor}
                strokeWidth={4}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}
        </g>
      </svg>

      {label && (
        <div
          style={{
            marginTop: 4,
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
