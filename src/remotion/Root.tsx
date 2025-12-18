import { Composition } from "remotion";
import { BetterLyricsLogo } from "./compositions/BetterLyricsLogo";
import {
  DISCORD_ICON_DURATION,
  DISCORD_ICON_FPS,
  DISCORD_ICON_SIZE,
} from "../../types/constants";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DiscordIcon"
      component={BetterLyricsLogo}
      durationInFrames={DISCORD_ICON_DURATION}
      fps={DISCORD_ICON_FPS}
      width={DISCORD_ICON_SIZE}
      height={DISCORD_ICON_SIZE}
    />
  );
};
