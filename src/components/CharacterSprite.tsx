import React from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../theme";

export type CharacterPose = "psr-phone" | "psr-celebrate" | "dsm-point" | "admin-laptop";

export interface CharacterSpriteProps {
  pose: CharacterPose;
  height?: number;
  accentColor?: string;
  label?: string;
  speechBubble?: string;
  darkSurface?: boolean;
  animateMode?: "bob" | "walk" | "celebrate" | "sway";
  enterFrom?: "left" | "right" | "bottom" | "none";
  walkAcross?: {
    fromX: number;
    toX: number;
    startSec?: number;
    endSec?: number;
  };
  flipX?: boolean;
}

/**
 * Animated illustrated character sprite using flat-vector character assets
 * with directional slide-in, walking traversal, stride bounce, speech bubble, and role badge.
 */
export const CharacterSprite: React.FC<CharacterSpriteProps> = ({
  pose,
  height = 240,
  accentColor = BRAND.blue,
  label,
  speechBubble,
  darkSurface = false,
  animateMode = "bob",
  enterFrom = "bottom",
  walkAcross,
  flipX = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  // Directional entrance offset
  const enterOffsetX =
    enterFrom === "left"
      ? interpolate(enter, [0, 1], [-120, 0])
      : enterFrom === "right"
        ? interpolate(enter, [0, 1], [120, 0])
        : 0;
  const enterOffsetY =
    enterFrom === "bottom" ? interpolate(enter, [0, 1], [70, 0]) : 0;

  // Optional horizontal walking traversal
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

  const isWalkingNow =
    animateMode === "walk" ||
    (walkAcross !== undefined &&
      t >= (walkAcross.startSec ?? 0.5) &&
      t <= (walkAcross.endSec ?? 4.5));

  // Continuous body motion
  const translateY = isWalkingNow
    ? -Math.abs(Math.sin(t * 8.5)) * 12
    : animateMode === "celebrate"
      ? -Math.abs(Math.sin(t * 5.6)) * 16
      : Math.sin(t * 2.8) * 5;

  const rotateDeg = isWalkingNow
    ? Math.sin(t * 8.5) * 3.5
    : animateMode === "celebrate"
      ? Math.sin(t * 5.6) * 3.2
      : animateMode === "sway"
        ? Math.sin(t * 2.8) * 2.8
        : Math.sin(t * 2.2) * 1.4;

  const scale = interpolate(enter, [0, 1], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const enterOpacity = interpolate(enter, [0, 0.35], [0, 1], {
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
            marginBottom: 8,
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

      <div
        style={{
          transform: `translateY(${translateY}px) rotate(${rotateDeg}deg) scale(${scale})`,
          padding: darkSurface ? 10 : 0,
          borderRadius: darkSurface ? 22 : 0,
          backgroundColor: darkSurface ? BRAND.white : "transparent",
          boxShadow: darkSurface ? "0 12px 28px rgba(0, 0, 0, 0.25)" : "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Img
          src={staticFile(`characters/${pose}.jpg`)}
          style={{
            height,
            width: "auto",
            objectFit: "contain",
            mixBlendMode: darkSurface ? "normal" : "multiply",
            transform: flipX ? "scaleX(-1)" : undefined,
          }}
        />
      </div>

      {label && (
        <div
          style={{
            marginTop: 8,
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
