import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender } from "remotion";
import { loadFont } from "@remotion/google-fonts/HindSiliguri";
import { Episode } from "./episode.jsx";
import narration from "../assets/narration.mp3";

const { waitUntilDone } = loadFont("normal", {
  weights: ["500", "600", "700"],
  subsets: ["bengali", "latin"],
});

export type FullEpisodeProps = { handheld: number; boil: boolean; grain: boolean; audio?: boolean };

/**
 * Episode + master audio + font-readiness barrier for headless Remotion shards.
 * narration.mp3 = original voice-over ("Opochoy kari bou.wav") + synced SFX + room ambience,
 * mixed at the exact frames of the animation cues (see tools/mix-audio.cjs).
 */
export const FullEpisode: React.FC<FullEpisodeProps> = ({ audio = true, ...props }) => {
  const [handle] = useState(() => delayRender("Wait for Bengali fonts"));

  useEffect(() => {
    let cancelled = false;
    const finish = () => {
      if (!cancelled) {
        cancelled = true;
        continueRender(handle);
      }
    };
    const timer = setTimeout(finish, 8000);
    Promise.allSettled([
      waitUntilDone(),
      typeof document !== "undefined" && document.fonts ? document.fonts.ready : Promise.resolve(),
    ]).then(() => {
      clearTimeout(timer);
      finish();
    });
    return () => {
      clearTimeout(timer);
      finish();
    };
  }, [handle]);

  return (
    <AbsoluteFill>
      <Episode {...(props as any)} />
      {audio ? <Audio src={narration} /> : null}
    </AbsoluteFill>
  );
};
