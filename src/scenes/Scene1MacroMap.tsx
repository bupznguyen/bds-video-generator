import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Img,
  staticFile,
} from "remotion";
import { textGlowStyle } from "../components/NeonGlowStyles";

export const Scene1MacroMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Camera zoom
  const scale = interpolate(frame, [0, 150], [1.0, 1.25], {
    extrapolateRight: "clamp",
  });

  // Border draw progress (0 -> 1)
  const drawProgress = interpolate(frame, [10, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Title spring
  const titleSpring = spring({
    frame: frame - 25,
    fps,
    config: { damping: 12, mass: 0.8 },
  });

  // Cyan Neon boundary polygon path
  const boundaryPath =
    "M 360 480 L 410 460 L 460 480 L 520 450 L 560 470 L 590 530 L 550 560 L 580 620 L 520 670 L 450 630 L 380 650 L 270 600 L 220 540 L 260 510 L 320 520 Z";

  return (
    <div
      style={{
        position: "relative",
        width: 720,
        height: 1280,
        overflow: "hidden",
        backgroundColor: "#050608",
      }}
    >
      {/* Satellite Map with Zoom */}
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${scale})`,
          transformOrigin: "52% 52%",
          filter: "brightness(0.9) contrast(1.15)",
        }}
      >
        <Img
          src={staticFile("assets/frame_001.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Vignette Gradient Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.75) 85%)",
          pointerEvents: "none",
        }}
      />

      {/* Glowing Boundary SVG */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: 720,
          height: 1280,
          pointerEvents: "none",
          transform: `scale(${scale})`,
          transformOrigin: "52% 52%",
        }}
      >
        <defs>
          <filter id="neonCyanGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur2" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="25" result="blur3" />
            <feMerge>
              <feMergeNode in="blur3" />
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Boundary Path Glow */}
        <path
          d={boundaryPath}
          fill="rgba(0, 240, 255, 0.08)"
          stroke="#00f0ff"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1800"
          strokeDashoffset={1800 * (1 - drawProgress)}
          filter="url(#neonCyanGlow)"
        />

        {/* White core line */}
        <path
          d={boundaryPath}
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1800"
          strokeDashoffset={1800 * (1 - drawProgress)}
        />
      </svg>

      {/* Title Callout */}
      <div
        style={{
          position: "absolute",
          top: 180,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titleSpring,
          transform: `translateY(${(1 - titleSpring) * -30}px) scale(${0.8 + 0.2 * titleSpring})`,
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: "6px",
            color: "#a1a1aa",
            fontWeight: 700,
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          VỊ TRÍ CHIẾN LƯỢC
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 900,
            color: "#ffffff",
            letterSpacing: "3px",
            textTransform: "uppercase",
            ...textGlowStyle("#00f0ff"),
          }}
        >
          TRUNG TÂM HÀ TĨNH
        </div>
      </div>
    </div>
  );
};
