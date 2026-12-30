import React, { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { PopCaptions, WordCue } from "../../kit/captions";
import { MeterBadge } from "../../kit/hud";
import { creepingPush } from "../../kit/camera";

export const DEMO_FRAMES = 90; // 3-second studio verification clip

const DEMO_WORDS: WordCue[] = [
  { word: "THIS", start: 0.0, end: 0.4 },
  { word: "FISH", start: 0.4, end: 0.9, emphasis: true },
  { word: "BUILDS", start: 0.9, end: 1.5 },
  { word: "AN", start: 1.5, end: 1.8 },
  { word: "UNDERWATER", start: 1.8, end: 2.4, emphasis: true },
  { word: "AIR", start: 2.4, end: 2.7 },
  { word: "BUBBLE!", start: 2.7, end: 3.0, emphasis: true },
];

const Cutaway3DScene: React.FC = () => {
  const frame = useCurrentFrame();
  const bubbleY = interpolate(frame, [0, 90], [-1.3, 1.1]);
  const wobble = Math.sin(frame * 0.25) * 0.12;

  const skyMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#69B7E8",
      }),
    []
  );

  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 7, 5]} intensity={1.4} />
      {/* Sky backdrop plane */}
      <mesh position={[0, 3.2, -5]} material={skyMat}>
        <planeGeometry args={[18, 12]} />
      </mesh>
      {/* Mud cutaway block */}
      <mesh position={[0, -2.0, -2]}>
        <boxGeometry args={[9, 7, 1.5]} />
        <meshToonMaterial color="#8B5A2B" />
      </mesh>
      {/* Rising 3D air bubble */}
      <mesh position={[wobble, bubbleY, 0.2]}>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshStandardMaterial color="#9AE6FF" roughness={0.15} metalness={0.05} />
      </mesh>
    </>
  );
};

export const DemoShort: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = creepingPush(frame, 0.0018);
  const oxygen = interpolate(frame, [0, 90], [0.85, 0.22]);

  return (
    <AbsoluteFill style={{ background: "#4EA6DE", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <ThreeCanvas
          width={1080}
          height={1920}
          camera={{ position: [0, 0, 8], fov: 42 }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <Cutaway3DScene />
        </ThreeCanvas>
      </AbsoluteFill>
      <MeterBadge title="AIR" subtitle="OXYGEN" level={oxygen} x={72} y={240} />
      <PopCaptions words={DEMO_WORDS} />
    </AbsoluteFill>
  );
};
