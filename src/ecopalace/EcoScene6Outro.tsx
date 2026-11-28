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

export const EcoScene6Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Wireframe draw progress
  const wireProgress = interpolate(frame, [5, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Logo & text spring
  const logoSpring = spring({
    frame: frame - 16,
    fps,
    config: { damping: 11, mass: 0.7 },
  });

  // Pulsing CTA button scale
  const ctaPulse = Math.sin((frame / 10) * Math.PI) * 0.04 + 1.0;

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
      <TechHUD title="THÔNG TIN DỰ ÁN & ĐĂNG KÝ" coords="12°40'55N 108°02'38E" showScanner={false} />

      {/* Background Project View with Blueprint Lighting */}
      <div
        style={{
          width: "100%",
          height: "100%",
          filter: "brightness(0.78) contrast(1.22) saturate(1.1)",
        }}
      >
        <Img
          src={staticFile("assets/ecopalace_render.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Blueprint SVG Overlay */}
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
          <filter id="ultraBlueprintGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="b1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="b2" />
            <feMerge>
              <feMergeNode in="b2" />
              <feMergeNode in="b1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <polygon
          points="180,180 540,180 640,250 640,880 80,880 80,250"
          fill="rgba(0, 240, 255, 0.05)"
          stroke="#00f0ff"
          strokeWidth="2.5"
          strokeDasharray="2400"
          strokeDashoffset={2400 * (1 - wireProgress)}
          filter="url(#ultraBlueprintGlow)"
        />

        <line
          x1="220"
          y1="250"
          x2="220"
          y2="880"
          stroke="#00f0ff"
          strokeWidth="1.5"
          strokeDasharray="630"
          strokeDashoffset={630 * (1 - wireProgress)}
          opacity={0.6}
        />
        <line
          x1="500"
          y1="250"
          x2="500"
          y2="880"
          stroke="#00f0ff"
          strokeWidth="1.5"
          strokeDasharray="630"
          strokeDashoffset={630 * (1 - wireProgress)}
          opacity={0.6}
        />
      </svg>

      {/* Center Logo Lockup */}
      <div
        style={{
          position: "absolute",
          top: "43%",
          left: 0,
          right: 0,
          transform: `translateY(-50%) scale(${logoSpring})`,
          opacity: logoSpring,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          zIndex: 30,
        }}
      >
        {/* Monogram EP */}
        <div
          style={{
            width: 76,
            height: 76,
            borderRadius: "50%",
            border: "3.5px solid #ffd700",
            background: "linear-gradient(135deg, rgba(20,24,36,0.9), rgba(34,28,14,0.9))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 950,
            fontSize: 34,
            color: "#ffd700",
            marginBottom: 16,
            boxShadow: "0 0 30px rgba(255, 215, 0, 0.8), inset 0 0 15px rgba(255, 215, 0, 0.4)",
          }}
        >
          EP
        </div>

        <div
          style={{
            fontSize: 38,
            fontWeight: 950,
            color: "#ffffff",
            letterSpacing: "3px",
            textTransform: "uppercase",
            ...textGlowStyle("#ffffff"),
          }}
        >
          ECOPALACE ĐẮK LẮK
        </div>

        <div
          style={{
            fontSize: 16,
            fontWeight: 800,
            color: "#ffd700",
            letterSpacing: "4px",
            textTransform: "uppercase",
            marginTop: 8,
            textShadow: "0 0 10px rgba(255, 215, 0, 0.6)",
          }}
        >
          SỐ 02 MAI HẮC ĐẾ • BUÔN MA THUỘT
        </div>

        {/* Pulsating CTA Button */}
        <div
          style={{
            marginTop: 38,
            transform: `scale(${ctaPulse})`,
            background: "linear-gradient(90deg, #ffd700, #ffb700)",
            color: "#000000",
            fontWeight: 950,
            fontSize: 17,
            letterSpacing: "1.5px",
            padding: "16px 34px",
            borderRadius: 35,
            boxShadow: "0 10px 30px rgba(255, 215, 0, 0.7), 0 0 20px rgba(255, 215, 0, 0.5)",
            textTransform: "uppercase",
          }}
        >
          ĐĂNG KÝ HỒ SƠ & BẢNG GIÁ
        </div>
      </div>
    </div>
  );
};
