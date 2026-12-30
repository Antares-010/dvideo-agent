import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";

/**
 * Reusable Split Comparison Card (X vs Check) matching WWAnimal cutaway infographic language.
 */
export const SplitCompareCard: React.FC<{
  localFrame: number;
  x?: number;
  y?: number;
  title: string;
  leftLabel: string;
  rightLabel: string;
  leftVisual: React.ReactNode;
  rightVisual: React.ReactNode;
}> = ({
  localFrame,
  x = 540,
  y = 500,
  title,
  leftLabel,
  rightLabel,
  leftVisual,
  rightVisual,
}) => {
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, localFrame),
    fps,
    config: { damping: 13, stiffness: 200, mass: 0.55 },
  });

  return (
    <g transform={`translate(${x}, ${y}) scale(${pop})`}>
      {/* Outer inked card */}
      <rect
        x={-410}
        y={-185}
        width={820}
        height={370}
        rx={38}
        fill="rgba(12, 22, 38, 0.94)"
        stroke="#F8FAFC"
        strokeWidth={7}
      />
      {/* Top title pill */}
      <rect
        x={-260}
        y={-218}
        width={520}
        height={56}
        rx={20}
        fill="#0F172A"
        stroke="#FFE45E"
        strokeWidth={5}
      />
      <text
        x={0}
        y={-181}
        textAnchor="middle"
        fill="#FFE45E"
        fontFamily="Montserrat, 'Be Vietnam Pro', 'Noto Sans', sans-serif"
        fontWeight={900}
        fontSize={26}
        letterSpacing={1}
      >
        {title}
      </text>

      {/* Center VS divider */}
      <line x1={0} y1={-125} x2={0} y2={145} stroke="#475569" strokeWidth={5} strokeDasharray="10 10" />
      <circle cx={0} cy={5} r={30} fill="#1E293B" stroke="#FFE45E" strokeWidth={4} />
      <text
        x={0}
        y={14}
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Montserrat, sans-serif"
        fontWeight={900}
        fontSize={22}
      >
        VS
      </text>

      {/* Left Panel (X) */}
      <g transform="translate(-205, -10)">
        <rect
          x={-165}
          y={-115}
          width={330}
          height={185}
          rx={24}
          fill="rgba(239, 68, 68, 0.14)"
          stroke="#EF4444"
          strokeWidth={4}
        />
        {leftVisual}
        {/* Red X badge */}
        <circle cx={125} cy={-78} r={26} fill="#EF4444" stroke="#151218" strokeWidth={5} />
        <path d="M 114 -89 L 136 -67 M 136 -89 L 114 -67" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" />
        <text
          x={0}
          y={112}
          textAnchor="middle"
          fill="#FCA5A5"
          fontFamily="Montserrat, 'Be Vietnam Pro', 'Noto Sans', sans-serif"
          fontWeight={900}
          fontSize={26}
        >
          {leftLabel}
        </text>
      </g>

      {/* Right Panel (Check) */}
      <g transform="translate(205, -10)">
        <rect
          x={-165}
          y={-115}
          width={330}
          height={185}
          rx={24}
          fill="rgba(34, 197, 94, 0.16)"
          stroke="#22C55E"
          strokeWidth={4}
        />
        {rightVisual}
        {/* Green Check badge */}
        <circle cx={125} cy={-78} r={26} fill="#22C55E" stroke="#151218" strokeWidth={5} />
        <path
          d="M 112 -78 L 122 -68 L 139 -88"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x={0}
          y={112}
          textAnchor="middle"
          fill="#86EFAC"
          fontFamily="Montserrat, 'Be Vietnam Pro', 'Noto Sans', sans-serif"
          fontWeight={900}
          fontSize={26}
        >
          {rightLabel}
        </text>
      </g>
    </g>
  );
};

/**
 * Animated Thermometer HUD Badge (e.g. 20°C -> 4,800°C or 25°C -> 100°C)
 */
export const ThermometerHUD: React.FC<{
  label: string;
  tempValue: number;
  maxTemp: number;
  unit?: string;
  x?: number;
  y?: number;
}> = ({ label, tempValue, maxTemp, unit = "°C", x = 76, y = 240 }) => {
  const ratio = Math.max(0, Math.min(1, tempValue / maxTemp));
  const fillColor =
    ratio > 0.7 ? "#FACC15" : ratio > 0.35 ? "#F97316" : "#38BDF8";
  const barHeight = interpolate(ratio, [0, 1], [14, 168]);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        display: "flex",
        alignItems: "center",
        gap: 18,
        padding: "16px 24px",
        borderRadius: 24,
        background: "rgba(15, 23, 42, 0.90)",
        border: "4px solid #F8FAFC",
        boxShadow: "0 12px 28px rgba(0,0,0,0.4)",
        fontFamily: "'Montserrat', 'Be Vietnam Pro', 'Noto Sans', sans-serif",
        color: "#FFFFFF",
      }}
    >
      <svg width={44} height={210} viewBox="0 0 44 210">
        <rect x={12} y={8} width={20} height={164} rx={10} fill="#1E293B" stroke="#94A3B8" strokeWidth={3} />
        <rect
          x={15}
          y={170 - barHeight}
          width={14}
          height={barHeight}
          rx={7}
          fill={fillColor}
        />
        <circle cx={22} cy={184} r={18} fill={fillColor} stroke="#F8FAFC" strokeWidth={3.5} />
      </svg>
      <div>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#94A3B8", letterSpacing: 1 }}>
          {label}
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 900,
            color: ratio > 0.6 ? "#FFE45E" : "#FFFFFF",
            marginTop: 6,
            lineHeight: 1.05,
          }}
        >
          {Math.round(tempValue).toLocaleString("en-US")}
          {unit}
        </div>
      </div>
    </div>
  );
};

/**
 * Compact WWAnimal Corner Watermark (top-right safe zone, unobtrusive)
 */
export const WWAnimalCornerBadge: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 152,
      right: 52,
      padding: "8px 18px",
      borderRadius: 16,
      background: "rgba(10, 22, 38, 0.72)",
      border: "3px solid rgba(255, 228, 94, 0.85)",
      fontFamily: "'Montserrat', sans-serif",
      fontWeight: 900,
      fontSize: 22,
      letterSpacing: 1.5,
      zIndex: 40,
    }}
  >
    <span style={{ color: "#FFFFFF" }}>WW</span>
    <span style={{ color: "#FFE45E" }}>ANIMAL</span>
  </div>
);
