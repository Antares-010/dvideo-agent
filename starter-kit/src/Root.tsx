import React from "react";
import { Composition } from "remotion";
import { DemoShort, DEMO_FRAMES } from "./videos/demo/DemoShort";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DemoShort"
        component={DemoShort}
        durationInFrames={DEMO_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
