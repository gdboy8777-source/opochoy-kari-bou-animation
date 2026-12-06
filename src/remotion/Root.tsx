import React from "react";
import { Composition } from "remotion";
import { FullEpisode } from "../episode/FullEpisode";
import { WIDTH, HEIGHT, FPS, DURATION } from "../episode/episode.jsx";

// npx remotion render src/remotion/index.ts Episode out/opochoy-kari-bou.mp4
export const RemotionRoot: React.FC = () => (
  <Composition
    id="Episode"
    component={FullEpisode as any}
    durationInFrames={DURATION}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
    defaultProps={{ handheld: 1, boil: true, grain: true, audio: true }}
  />
);
