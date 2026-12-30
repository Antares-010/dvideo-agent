/**
 * Reusable camera math following shot-director + claude-animated-shorts rules:
 * - Never hold completely static >= 4 frames (always apply creeping push-in 0.15-0.35%/f)
 * - Use smootherstep glides (18-40f) between beats
 * - Impact shakes flip sign every frame and decay over 7 frames
 */
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

export const smootherstep = (t: number) => {
  const x = clamp01(t);
  return x * x * x * (x * (x * 6 - 15) + 10);
};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const creepingPush = (localFrame: number, ratePerFrame = 0.0022) =>
  1 + Math.max(0, localFrame) * ratePerFrame;

export const impactKick = (frame: number, hitFrame: number, ampPx = 18, decayFrames = 7) => {
  const dt = frame - hitFrame;
  if (dt < 0 || dt >= decayFrames) return { x: 0, y: 0, rotDeg: 0 };
  const falloff = 1 - dt / decayFrames;
  const sign = dt % 2 === 0 ? 1 : -1;
  return {
    x: sign * ampPx * falloff * 0.7,
    y: -sign * ampPx * falloff * 0.5,
    rotDeg: sign * 1.8 * falloff,
  };
};
