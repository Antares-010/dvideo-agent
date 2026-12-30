import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Educational HUD badges matching ref-1.mp4 visual language:
 * 1. MeterBadge: e.g. AIR / OXYGEN level bar that drains from blue to red
 * 2. DayProgressPill: e.g. DAY ●●●●○○○ progress tracker
 * 3. CounterPill: e.g. MOUTHFULS 100 rapid animated counter
 */
export const MeterBadge: React.FC<{
  title: string;
  subtitle: string;
  level: number; // 0..1
  x?: number;
  y?: number;
}> = ({ title, subtitle, level, x = 84, y = 260 }) => {
  const clamped = Math.max(0, Math.min(1, level));
  const barColor = clamped > 0.35 ? "#38BDF8" : "#EF4444";

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 280,
        padding: "16px 20px",
        borderRadius: 20,
        background: "rgba(22, 29, 43, 0.88)",
        border: "4px solid #E2E8F0",
        boxShadow: "0 12px 28px rgba(0,0,0,0.35)",
        fontFamily: "'Montserrat', 'Inter', sans-serif",
        color: "#FFFFFF",
      }}
    >
      <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: 1 }}>{title}</div>
      <div
        style={{
          marginTop: 10,
          height: 30,
          borderRadius: 12,
          background: "#0F172A",
          border: "3px solid #94A3B8",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            width: `${clamped * 100}%`,
            height: "100%",
            background: barColor,
            transition: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: 1.5,
            textShadow: "0 1px 4px rgba(0,0,0,0.8)",
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>
  );
};

export const DayProgressPill: React.FC<{
  label?: string;
  filled: number;
  total?: number;
  top?: number;
}> = ({ label = "DAY", filled, total = 7, top = 230 }) => {
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "14px 28px",
        borderRadius: 22,
        background: "rgba(24, 34, 48, 0.88)",
        border: "4px solid #E2E8F0",
        boxShadow: "0 10px 26px rgba(0,0,0,0.32)",
        fontFamily: "'Montserrat', 'Inter', sans-serif",
      }}
    >
      <span style={{ color: "#FFFFFF", fontSize: 30, fontWeight: 900, marginRight: 6 }}>
        {label}
      </span>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: i < filled ? "#FACC15" : "rgba(148,163,184,0.35)",
            border: "3px solid #1E293B",
            boxShadow: i < filled ? "0 0 12px rgba(250,204,21,0.65)" : "none",
          }}
        />
      ))}
    </div>
  );
};

export const CounterPill: React.FC<{
  label: string;
  value: number;
  top?: number;
}> = ({ label, value, top = 230 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.5 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: "50%",
        transform: `translateX(-50%) scale(${interpolate(pop, [0, 1], [0.88, 1])})`,
        display: "flex",
        alignItems: "center",
        gap: 18,
        padding: "14px 32px",
        borderRadius: 22,
        background: "rgba(18, 24, 36, 0.9)",
        border: "4px solid #F8FAFC",
        boxShadow: "0 10px 26px rgba(0,0,0,0.35)",
        fontFamily: "'Montserrat', 'Inter', sans-serif",
        color: "#FFFFFF",
      }}
    >
      <span style={{ fontSize: 30, fontWeight: 900, letterSpacing: 1 }}>{label}</span>
      <span style={{ fontSize: 36, fontWeight: 900, color: "#FFE45E", minWidth: 74, textAlign: "right" }}>
        {Math.round(value)}
      </span>
    </div>
  );
};
