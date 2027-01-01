import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../theme";

export const FadeSlide: React.FC<{
  delaySec?: number;
  durationSec?: number;
  fromY?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ delaySec = 0, durationSec = 0.6, fromY = 24, children, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = delaySec * fps;
  const end = start + durationSec * fps;

  return (
    <div
      style={{
        opacity: interpolate(frame, [start, end], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        translate: `0px ${interpolate(frame, [start, end], [fromY, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        })}px`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const BrowserFrame: React.FC<{
  title: string;
  url: string;
  children: React.ReactNode;
  width?: number;
  height?: number;
}> = ({ title, url, children, width = 1180, height = 740 }) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 24,
        backgroundColor: BRAND.white,
        boxShadow: "0 30px 70px rgba(15, 23, 42, 0.22)",
        border: `1px solid ${BRAND.slate200}`,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          height: 52,
          backgroundColor: BRAND.ice,
          borderBottom: `1px solid ${BRAND.slate200}`,
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#EF4444" }} />
          <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#F59E0B" }} />
          <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#10B981" }} />
        </div>
        <div
          style={{
            flex: 1,
            height: 32,
            borderRadius: 10,
            backgroundColor: BRAND.white,
            border: `1px solid ${BRAND.slate200}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 14px",
            fontSize: 15,
            color: BRAND.slate500,
            fontFamily: "system-ui, -apple-system, sans-serif",
          }}
        >
          <span>{url}</span>
          <span style={{ fontWeight: 700, color: BRAND.navy }}>{title}</span>
        </div>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
    </div>
  );
};

export const PhoneFrame: React.FC<{
  children: React.ReactNode;
  width?: number;
  height?: number;
}> = ({ children, width = 380, height = 760 }) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 46,
        backgroundColor: "#090D16",
        padding: 14,
        boxShadow: "0 30px 70px rgba(15, 23, 42, 0.35)",
        border: "3px solid #334155",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          flex: 1,
          borderRadius: 34,
          overflow: "hidden",
          backgroundColor: "#000000",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 10,
            left: "50%",
            translate: "-50% 0",
            width: 96,
            height: 22,
            borderRadius: 99,
            backgroundColor: "#090D16",
            zIndex: 20,
          }}
        />
        {children}
      </div>
    </div>
  );
};

export const TabletFrame: React.FC<{
  children: React.ReactNode;
  width?: number;
  height?: number;
}> = ({ children, width = 820, height = 620 }) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 34,
        backgroundColor: "#090D16",
        padding: 18,
        boxShadow: "0 30px 70px rgba(15, 23, 42, 0.3)",
        border: "3px solid #334155",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          flex: 1,
          borderRadius: 20,
          overflow: "hidden",
          backgroundColor: "#000000",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const LaptopFrame: React.FC<{
  title: string;
  url: string;
  children: React.ReactNode;
  width?: number;
  height?: number;
}> = ({ title, url, children, width = 760, height = 470 }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* Screen lid */}
      <div
        style={{
          width,
          height,
          borderRadius: "22px 22px 8px 8px",
          backgroundColor: "#0F172A",
          padding: "14px 14px 12px",
          border: "3px solid #334155",
          boxShadow: "0 28px 64px rgba(15, 23, 42, 0.45)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Webcam dot */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
          <span style={{ width: 7, height: 7, borderRadius: 99, backgroundColor: "#475569" }} />
        </div>
        {/* Browser viewport */}
        <div
          style={{
            flex: 1,
            borderRadius: 10,
            overflow: "hidden",
            backgroundColor: BRAND.white,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              height: 36,
              backgroundColor: BRAND.ice,
              borderBottom: `1px solid ${BRAND.slate200}`,
              display: "flex",
              alignItems: "center",
              padding: "0 14px",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", gap: 6 }}>
              <span style={{ width: 9, height: 9, borderRadius: 99, backgroundColor: "#EF4444" }} />
              <span style={{ width: 9, height: 9, borderRadius: 99, backgroundColor: "#F59E0B" }} />
              <span style={{ width: 9, height: 9, borderRadius: 99, backgroundColor: "#10B981" }} />
            </div>
            <div
              style={{
                flex: 1,
                height: 22,
                borderRadius: 6,
                backgroundColor: BRAND.white,
                border: `1px solid ${BRAND.slate200}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 10px",
                fontSize: 12,
                color: BRAND.slate500,
              }}
            >
              <span>{url}</span>
              <span style={{ fontWeight: 700, color: BRAND.navy }}>{title}</span>
            </div>
          </div>
          <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
        </div>
      </div>
      {/* Laptop hinge & base */}
      <div
        style={{
          width: width + 96,
          height: 18,
          borderRadius: "0 0 18px 18px",
          background: "linear-gradient(180deg, #CBD5E1 0%, #94A3B8 100%)",
          boxShadow: "0 10px 24px rgba(15, 23, 42, 0.35)",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 110,
            height: 6,
            borderRadius: "0 0 6px 6px",
            backgroundColor: "#64748B",
          }}
        />
      </div>
    </div>
  );
};
