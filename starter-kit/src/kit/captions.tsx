import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface WordCue {
  word: string;
  start: number; // seconds
  end: number; // seconds
  emphasis?: boolean;
}

interface PopCaptionsProps {
  words: WordCue[];
  bottomPx?: number;
  highlightColor?: string;
}

/**
 * Bold single/two-word pop captions matching ref-1.mp4:
 * - Uppercase bold geometric sans
 * - Thick dark ink outline + soft drop shadow for legibility over bright/dark cutaway art
 * - Quick spring pop-in on every spoken word
 */
export const PopCaptions: React.FC<PopCaptionsProps> = ({
  words,
  bottomPx = 360,
  highlightColor = "#FFE45E",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const active = words.find((w) => t >= w.start && t <= w.end);
  if (!active) return null;

  const startFrame = Math.round(active.start * fps);
  const pop = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 14, stiffness: 280, mass: 0.45 },
  });

  const scale = 0.82 + pop * 0.18;

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        bottom: bottomPx,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <span
        style={{
          fontFamily: "'Montserrat', 'Be Vietnam Pro', 'Noto Sans', 'DejaVu Sans', 'Arial Black', sans-serif",
          fontWeight: 900,
          fontSize: active.word.length > 12 ? 64 : 76,
          letterSpacing: 1.2,
          textTransform: "uppercase",
          color: active.emphasis ? highlightColor : "#FFFFFF",
          WebkitTextStroke: "10px #151218",
          paintOrder: "stroke fill",
          textShadow: "0 8px 18px rgba(0,0,0,0.55)",
          transform: `scale(${scale})`,
          textAlign: "center",
          lineHeight: 1.08,
        }}
      >
        {active.word}
      </span>
    </div>
  );
};
