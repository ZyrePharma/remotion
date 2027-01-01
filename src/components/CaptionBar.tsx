import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CAPTIONS } from "../theme";

export const CaptionBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const active = CAPTIONS.find((c) => sec >= c.startSec && sec <= c.endSec);
  if (!active) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        bottom: 34,
        left: "50%",
        translate: "-50% 0",
        maxWidth: 1320,
        padding: "14px 28px",
        borderRadius: 16,
        backgroundColor: "rgba(15, 23, 42, 0.86)",
        color: "#FFFFFF",
        fontSize: 25,
        fontWeight: 600,
        lineHeight: 1.35,
        textAlign: "center",
        fontFamily: "system-ui, -apple-system, sans-serif",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.35)",
        zIndex: 100,
      }}
    >
      {active.text}
    </div>
  );
};
