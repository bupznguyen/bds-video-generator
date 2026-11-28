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

export const Scene4DroneAR: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slow drone push
  const zoom = interpolate(frame, [0, 150], [1.0, 1.1], {
    extrapolateRight: "clamp",
  });

  // Badge entrance spring
  const badgeSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 10, mass: 0.8 },
  });

  return (
    <div
      style={{
        position: "relative",
        width: 720,
        height: 1280,
        overflow: "hidden",
        backgroundColor: "#000",
      }}
    >
      {/* Background Drone Footage */}
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${zoom})`,
          transformOrigin: "50% 60%",
        }}
      >
        <Img
          src={staticFile("assets/frame_010.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Construction Progress Badge */}
      <div
        style={{
          position: "absolute",
          bottom: 380,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: badgeSpring,
          transform: `scale(${badgeSpring})`,
        }}
      >
        <div
          style={{
            fontSize: 20,
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "2px",
            textTransform: "uppercase",
            textShadow: "0 2px 8px rgba(0,0,0,0.9)",
            marginBottom: 6,
          }}
        >
          THI CÔNG ĐỒNG BỘ
        </div>
        <div
          style={{
            fontSize: 42,
            fontWeight: 950,
            color: "#ffd700",
            letterSpacing: "1px",
            fontStyle: "italic",
            textTransform: "uppercase",
            ...textGlowStyle("#eab308"),
          }}
        >
          KHỞI CÔNG 07/2025
        </div>
      </div>
    </div>
  );
};
