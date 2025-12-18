import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const WHITE_PATH =
  "M 216.877 101.494 C 129.312 123.247 77.337 215.006 103.18 301.61 C 121.687 363.631 176.581 409.295 240.38 414.757 C 287.712 418.809 329.728 405.453 364.631 372.705 C 402.973 336.73 419.903 291.754 414.474 239.817 C 408.507 182.738 378.509 140.758 327.553 113.442 C 291.849 96.169 254.947 92.037 216.877 101.494 Z M 111.49 258.009 C 111.657 203.346 135.045 160.293 181.947 132.029 C 257.535 86.476 354.347 118.494 389.27 199.487 C 425.321 283.1 374.187 380.741 284.761 397.772 C 230.539 408.099 184.56 391.825 147.1 351.356 C 123.778 324.1 111.384 293.035 111.49 258.009 Z M 275.782 205.816 C 285.751 205.816 295.066 205.859 304.381 205.802 C 312.272 205.755 316.316 201.706 316.432 193.751 C 316.512 188.253 316.544 182.75 316.422 177.253 C 316.252 169.635 312.169 165.693 304.507 165.667 C 292.342 165.626 280.176 165.637 268.011 165.66 C 259.036 165.678 255.746 169.021 255.743 178.109 C 255.734 207.273 255.743 236.436 255.729 265.6 C 255.729 267.311 255.584 269.021 255.493 271.034 C 252.926 269.96 250.993 269 248.965 268.328 C 234.723 263.608 221.596 265.768 210.09 275.438 C 198.291 285.355 193.507 298.277 196.25 313.409 C 200.094 334.613 218.73 348.223 240.237 346.153 C 260.242 344.228 275.646 326.851 275.757 305.878 C 275.856 287.047 275.781 268.215 275.782 248.883 C 275.782 234.286 275.782 220.188 275.782 205.816 Z";

export const BetterLyricsLogo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width } = useVideoConfig();

  const introEnd = 20;
  const outroDuration = 25;
  const loopTransitionDuration = 15;
  const outroStart = durationInFrames - outroDuration - loopTransitionDuration;
  const loopTransitionStart = outroStart + outroDuration;

  const outroFrame = Math.max(0, frame - outroStart);
  const outroProgress = spring({
    fps,
    frame: outroFrame,
    config: { stiffness: 150, damping: 19, mass: 1.2 },
    durationInFrames: outroDuration,
  });

  const loopFrame = Math.max(0, frame - loopTransitionStart);
  const loopProgress = spring({
    fps,
    frame: loopFrame,
    config: { stiffness: 800, damping: 80, mass: 4 },
    durationInFrames: loopTransitionDuration,
  });

  const isIntro = frame < introEnd;
  const isOutro = frame >= outroStart && frame < loopTransitionStart;
  const isLoopTransition = frame >= loopTransitionStart;
  const isStatic = !isIntro && !isOutro && !isLoopTransition;

  const shimmerDuration = 25;
  const shimmerDelay = -5;
  const staticFrame = frame - introEnd - shimmerDelay;
  const shimmerProgress =
    isStatic && staticFrame >= 0
      ? interpolate(staticFrame, [0, shimmerDuration], [0, 1], {
          extrapolateRight: "clamp",
        })
      : 0;
  const shimmerX = interpolate(shimmerProgress, [0, 1], [-150, 250]);

  let scale = 1;
  let rotation = 0;
  let opacity = 1;
  let blur = 0;

  if (isOutro) {
    scale = interpolate(outroProgress, [0, 1], [1, 0.25]);
    rotation = interpolate(outroProgress, [0, 1], [0, 60]);
    opacity = interpolate(outroProgress, [0, 0.5, 1], [1, 0.5, 0]);
    blur = interpolate(outroProgress, [0, 0.4, 1], [0, 10, 80]);
  } else if (isLoopTransition) {
    scale = interpolate(loopProgress, [0, 1], [0.25, 1]);
    rotation = interpolate(loopProgress, [0, 1], [60, 0]);
    opacity = interpolate(loopProgress, [0, 0.5, 1], [0, 0.8, 1]);
    blur = interpolate(loopProgress, [0, 0.5, 1], [80, 10, 0]);
  }

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F20C32",
      }}
    >
      <div
        style={{
          transform: `scale(${scale}) rotate(${rotation}deg)`,
          opacity,
          filter: blur > 0 ? `blur(${blur}px)` : undefined,
          position: "relative",
        }}
      >
        <svg viewBox="0 0 512 512" style={{ width, height: width }}>
          <rect width="512" height="512" fill="#F20C32" />
          <path d={WHITE_PATH} fill="#fff" />
        </svg>
        {isStatic && shimmerProgress > 0 && shimmerProgress < 1 && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              overflow: "visible",
              pointerEvents: "none",
              mixBlendMode: "hard-light",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "-50%",
                left: `${shimmerX}%`,
                width: "50%",
                height: "200%",
                overflow: "visible",
                transform: "rotate(-33.33deg)",
                background: `linear-gradient(
                  to right,
                  transparent 0%,
                  rgba(255,255,255,0.2) 25%,
                  rgba(255,255,255,0.4) 50%,
                  rgba(255,255,255,0.2) 75%,
                  transparent 100%
                )`,
              }}
            />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
