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

export const Scene6Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Wireframe line draw progress
  const wireProgress = interpolate(frame, [5, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Logo & text spring
  const logoSpring = spring({
    frame: frame - 20,
    fps,
    config: { damping: 12, mass: 0.7 },
  });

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
      {/* Background Project View */}
      <div
        style={{
          width: "100%",
          height: "100%",
          filter: "brightness(0.85) contrast(1.15)",
        }}
      >
        <Img
          src={staticFile("assets/frame_015.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Wireframe Architectural Blueprint SVG Overlay */}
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
          <filter id="blueprintGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="b1" />
            <feMerge>
              <feMergeNode in="b1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Blueprint Framing Lines */}
        <polygon
          points="200,150 520,150 630,220 630,900 90,900 90,220"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeDasharray="2400"
          strokeDashoffset={2400 * (1 - wireProgress)}
          filter="url(#blueprintGlow)"
          opacity={0.85}
        />

        {/* Inner vertical guide lines */}
        <line
          x1="240"
          y1="220"
          x2="240"
          y2="900"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeDasharray="680"
          strokeDashoffset={680 * (1 - wireProgress)}
          opacity={0.6}
        />
        <line
          x1="480"
          y1="220"
          x2="480"
          y2="900"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeDasharray="680"
          strokeDashoffset={680 * (1 - wireProgress)}
          opacity={0.6}
        />
        <line
          x1="90"
          y1="640"
          x2="630"
          y2="640"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeDasharray="540"
          strokeDashoffset={540 * (1 - wireProgress)}
          opacity={0.6}
        />
      </svg>

      {/* Center Logo Lockup */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: 0,
          right: 0,
          transform: `translateY(-50%) scale(${logoSpring})`,
          opacity: logoSpring,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {/* Monogram Roof Icon */}
        <div
          style={{
            width: 70,
            height: 30,
            borderTop: "3.5px solid #ffffff",
            borderLeft: "3.5px solid #ffffff",
            transform: "rotate(45deg)",
            marginBottom: -5,
            filter: "drop-shadow(0 0 8px #ffffff)",
          }}
        />
        <div
          style={{
            fontSize: 42,
            fontWeight: 950,
            color: "#ffffff",
            letterSpacing: "4px",
            marginBottom: 6,
            textShadow: "0 0 15px rgba(255,255,255,0.8)",
          }}
        >
          ER
        </div>

        {/* Brand Name */}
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
          ELITE RESIDENCE
        </div>

        <div
          style={{
            fontSize: 16,
            fontWeight: 800,
            color: "#e4e4e7",
            letterSpacing: "4px",
            textTransform: "uppercase",
            marginTop: 8,
          }}
        >
          PHƯỜNG THÀNH SEN • HÀ TĨNH
        </div>

        {/* CTA Button */}
        <div
          style={{
            marginTop: 35,
            background: "linear-gradient(90deg, #ffd700, #ffb700)",
            color: "#000000",
            fontWeight: 900,
            fontSize: 16,
            letterSpacing: "1.5px",
            padding: "12px 28px",
            borderRadius: 30,
            boxShadow: "0 8px 25px rgba(255, 215, 0, 0.6)",
            textTransform: "uppercase",
          }}
        >
          LIÊN HỆ NHẬN BẢNG GIÁ
        </div>
      </div>
    </div>
  );
};
