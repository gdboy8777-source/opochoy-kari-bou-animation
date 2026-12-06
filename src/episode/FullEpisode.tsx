import React from "react";
import { AbsoluteFill, Audio } from "remotion";
import { Episode } from "./episode.jsx";
import narration from "../assets/narration.mp3";

export type FullEpisodeProps = { handheld: number; boil: boolean; grain: boolean; audio?: boolean };

/**
 * Episode + master audio.
 * narration.mp3 = original voice-over ("Opochoy kari bou.wav") + subtle SFX + room ambience,
 * mixed at the exact frames of the animation cues (see tools/mix-audio.cjs).
 */
export const FullEpisode: React.FC<FullEpisodeProps> = ({ audio = true, ...props }) => (
  <AbsoluteFill>
    <Episode {...(props as any)} />
    {audio ? <Audio src={narration} /> : null}
  </AbsoluteFill>
);
