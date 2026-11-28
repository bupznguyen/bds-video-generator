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
import { TechHUD } from "../components/TechHUD";

export const EcoScene1Macro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 3D Camera Flight (Tilt & Zoom)
  const scale = interpolate(frame, [0, 110], [1.05, 1.28], { extrapolateRight: "clamp" });
  const rotateX = interpolate(frame, [0, 110], [12, 0], { extrapolateRight: "clamp" });
  const translateY = interpolate(frame, [0, 110], [15, -15], { extrapolateRight: "clamp" });

  // Border draw progress
  const drawProgress = interpolate(frame, [8, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulse
  const pulse = Math.sin((frame / 12) * Math.PI) * 0.2 + 0.8;

  // Title spring
  const titleSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 11, mass: 0.7 },
  });

  const bmtPath =
    "M 340 450 L 420 430 L 490 470 L 540 540 L 510 630 L 440 680 L 370 660 L 290 620 L 250 540 L 290 480 Z";

  return (
    <div
      style={{
        position: "relative",
        width: 720,
        height: 1280,
        overflow: "hidden",
        backgroundColor: "#030406",
      }}
    >
      {/* High-Tech HUD Overlay */}
      <TechHUD title="KHU VỰC QUY HOẠCH TRỌNG ĐIỂM" elevation="536M" coords="12°41'02N 108°02'17E" />

      {/* 3D Flight Container */}
      <div
        style={{
          width: "100%",
          height: "100%",
          perspective: 1100,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            transform: `rotateX(${rotateX}deg) scale(${scale}) translateY(${translateY}px)`,
            transformOrigin: "50% 50%",
            filter: "brightness(0.88) contrast(1.22) saturate(1.1)",
          }}
        >
          <Img
            src={staticFile("assets/daklak_macro_map.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />

          {/* Glowing Boundary SVG */}
          <svg
            style={{
              position: "absolute",
              inset: 0,
              width: 720,
              height: 1280,
              pointerEvents: "none",
            }}
          >
            <defs>
              <filter id="macroCyanGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b1" />
                <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="b2" />
                <feGaussianBlur in="SourceGraphic" stdDeviation="28" result="b3" />
                <feMerge>
                  <feMergeNode in="b3" />
                  <feMergeNode in="b2" />
                  <feMergeNode in="b1" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* City Boundary Polygon Fill with Breathing Pulse */}
            <path
              d={bmtPath}
              fill={`rgba(0, 240, 255, ${0.12 * pulse})`}
              stroke="#00f0ff"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1400"
              strokeDashoffset={1400 * (1 - drawProgress)}
              filter="url(#macroCyanGlow)"
            />

            {/* Sharp White Core Line */}
            <path
              d={bmtPath}
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1400"
              strokeDashoffset={1400 * (1 - drawProgress)}
            />
          </svg>
        </div>
      </div>

      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.85) 90%)",
          pointerEvents: "none",
        }}
      />

      {/* Cinematic Typography Badge */}
      <div
        style={{
          position: "absolute",
          top: 175,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titleSpring,
          transform: `translateY(${(1 - titleSpring) * -35}px) scale(${0.8 + 0.2 * titleSpring})`,
          zIndex: 30,
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: "rgba(0, 240, 255, 0.12)",
            border: "1px solid rgba(0, 240, 255, 0.4)",
            borderRadius: 20,
            padding: "4px 16px",
            fontSize: 14,
            letterSpacing: "4px",
            color: "#00f0ff",
            fontWeight: 800,
            textTransform: "uppercase",
            marginBottom: 10,
            backdropFilter: "blur(8px)",
          }}
        >
          THỦ PHỦ TÂY NGUYÊN
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 950,
            color: "#ffffff",
            letterSpacing: "3px",
            textTransform: "uppercase",
            ...textGlowStyle("#00f0ff"),
          }}
        >
          TP. BUÔN MA THUỘT
        </div>
      </div>
    </div>
  );
};
