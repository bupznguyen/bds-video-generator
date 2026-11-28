import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Img,
  staticFile,
} from "remotion";
import { colors, textGlowStyle } from "../components/NeonGlowStyles";

export const Scene2RoadNetwork: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Camera slow cinematic push
  const zoom = interpolate(frame, [0, 150], [1.0, 1.15], {
    extrapolateRight: "clamp",
  });

  // Road lines draw progress (frame 5 -> 70)
  const roadProgress = interpolate(frame, [5, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Project Badge entrance spring (at frame 40)
  const badgeSpring = spring({
    frame: frame - 40,
    fps,
    config: { damping: 11, mass: 0.7 },
  });

  // Street labels entrance springs
  const label1Spring = spring({
    frame: frame - 30,
    fps,
    config: { damping: 12, mass: 0.6 },
  });
  const label2Spring = spring({
    frame: frame - 45,
    fps,
    config: { damping: 12, mass: 0.6 },
  });

  // SVG Roads
  const mainRoadPath = "M 0 540 L 150 560 L 320 620 L 520 720 L 720 830";
  const crossRoadPath = "M 110 440 L 260 760 L 380 980 L 720 880";
  const branchPath = "M 480 500 L 720 540";

  // Project site polygon
  const sitePolygon = "M 320 480 L 480 470 L 520 520 L 430 550 L 300 520 Z";

  return (
    <div
      style={{
        position: "relative",
        width: 720,
        height: 1280,
        overflow: "hidden",
        backgroundColor: "#08090c",
      }}
    >
      {/* Background Map View */}
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${zoom})`,
          transformOrigin: "50% 50%",
          filter: "brightness(0.95) contrast(1.1)",
        }}
      >
        <Img
          src={staticFile("assets/frame_004.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* SVG Roads & Site Highlight */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: 720,
          height: 1280,
          pointerEvents: "none",
          transform: `scale(${zoom})`,
          transformOrigin: "50% 50%",
        }}
      >
        <defs>
          <filter id="goldRoadGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="b1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b2" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="20" result="b3" />
            <feMerge>
              <feMergeNode in="b3" />
              <feMergeNode in="b2" />
              <feMergeNode in="b1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Project Boundary Glow & Fill */}
        <polygon
          points="310,480 520,460 550,540 440,560 300,530"
          fill="rgba(255, 215, 0, 0.18)"
          stroke="#ffd700"
          strokeWidth="3.5"
          filter="url(#goldRoadGlow)"
        />

        {/* Main Road 1 - Glowing Stroke */}
        <path
          d={mainRoadPath}
          fill="none"
          stroke="#ffd700"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="1400"
          strokeDashoffset={1400 * (1 - roadProgress)}
          filter="url(#goldRoadGlow)"
        />
        {/* Main Road 1 - Inner White Core */}
        <path
          d={mainRoadPath}
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="1400"
          strokeDashoffset={1400 * (1 - roadProgress)}
        />

        {/* Cross Road 2 */}
        <path
          d={crossRoadPath}
          fill="none"
          stroke="#ffd700"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="1200"
          strokeDashoffset={1200 * (1 - roadProgress)}
          filter="url(#goldRoadGlow)"
        />
        <path
          d={crossRoadPath}
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="1200"
          strokeDashoffset={1200 * (1 - roadProgress)}
        />

        {/* Branch Road */}
        <path
          d={branchPath}
          fill="none"
          stroke="#ffd700"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="600"
          strokeDashoffset={600 * (1 - roadProgress)}
          filter="url(#goldRoadGlow)"
        />
      </svg>

      {/* Street Label 1: NGUYỄN CÔNG TRỨ */}
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 160,
          opacity: label1Spring,
          transform: `scale(${label1Spring})`,
          background: "rgba(10, 14, 20, 0.92)",
          border: "1.5px solid #ffd700",
          borderRadius: 6,
          padding: "6px 14px",
          color: "#ffffff",
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: "1px",
          boxShadow: "0 0 15px rgba(255, 215, 0, 0.4)",
        }}
      >
        NGUYỄN CÔNG TRỨ
      </div>

      {/* Street Label 2: NGÕ 119 N.T. THIÊN */}
      <div
        style={{
          position: "absolute",
          top: 400,
          right: 70,
          opacity: label2Spring,
          transform: `scale(${label2Spring})`,
          background: "rgba(10, 14, 20, 0.92)",
          border: "1.5px solid #ffd700",
          borderRadius: 6,
          padding: "6px 14px",
          color: "#ffffff",
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: "1px",
          boxShadow: "0 0 15px rgba(255, 215, 0, 0.4)",
        }}
      >
        NGÕ 119 N.T. THIÊN
      </div>

      {/* Center Project Badge */}
      <div
        style={{
          position: "absolute",
          top: 450,
          left: "50%",
          transform: `translate(-50%, -50%) scale(${badgeSpring})`,
          opacity: badgeSpring,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, rgba(20,22,28,0.95), rgba(30,24,15,0.95))",
            border: "2px solid #ffd700",
            borderRadius: 12,
            padding: "10px 22px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            boxShadow: "0 10px 30px rgba(0,0,0,0.8), 0 0 25px rgba(255, 215, 0, 0.5)",
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: "50%",
              background: "#ffd700",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              color: "#000",
              fontSize: 20,
            }}
          >
            🏛️
          </div>
          <div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 900,
                color: "#ffffff",
                letterSpacing: "1.5px",
                ...textGlowStyle("#ffd700"),
              }}
            >
              ELITE RESIDENCE
            </div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: "#ffd700",
                letterSpacing: "1px",
              }}
            >
              KHU ĐÔ THỊ 10,2 HA
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
