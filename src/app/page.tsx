"use client";

import { Player } from "@remotion/player";
import { BetterLyricsLogo } from "../remotion/compositions/BetterLyricsLogo";
import {
  DISCORD_ICON_DURATION,
  DISCORD_ICON_FPS,
  DISCORD_ICON_SIZE,
} from "../../types/constants";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Player
        component={BetterLyricsLogo}
        durationInFrames={DISCORD_ICON_DURATION}
        fps={DISCORD_ICON_FPS}
        compositionHeight={DISCORD_ICON_SIZE}
        compositionWidth={DISCORD_ICON_SIZE}
        style={{ width: DISCORD_ICON_SIZE, height: DISCORD_ICON_SIZE }}
        controls
        autoPlay
        loop
      />
    </div>
  );
}
