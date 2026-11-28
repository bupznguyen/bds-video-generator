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

export const Scene3Amenities: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Radar ripple animation loops
  const ripple1 = (frame % 45) / 45;
  const ripple2 = ((frame + 22) % 45) / 45;

  // Arc drawing progresses
  const arc1Progress = interpolate(frame, [15, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const arc2Progress = interpolate(frame, [25, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const arc3Progress = interpolate(frame, [35, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Amenity card spring entrances
  const card1Spring = spring({ frame: frame - 45, fps, config: { damping: 12, mass: 0.7 } });
  const card2Spring = spring({ frame: frame - 55, fps, config: { damping: 12, mass: 0.7 } });
  const card3Spring = spring({ frame: frame - 65, fps, config: { damping: 12, mass: 0.7 } });

  // Center pin coordinates
  const centerX = 420;
  const centerY = 370;

  // Amenity coordinates
  const p1X = 250;
  const p1Y = 540;

  const p2X = 460;
  const p2Y = 620;

  const p3X = 430;
  const p3Y = 740;

  // Curved Bezier paths
  const arc1Path = `M ${centerX} ${centerY} Q 310 420 ${p1X} ${p1Y}`;
  const arc2Path = `M ${centerX} ${centerY} Q 450 490 ${p2X} ${p2Y}`;
  const arc3Path = `M ${centerX} ${centerY} Q 400 550 ${p3X} ${p3Y}`;

  return (
    <div
      style={{
        position: "relative",
        width: 720,
        height: 1280,
        overflow: "hidden",
        backgroundColor: "#07080b",
      }}
    >
      {/* Background Map View */}
      <div style={{ width: "100%", height: "100%" }}>
        <Img
          src={staticFile("assets/frame_006.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* SVG Radar Ripples and Connecting Laser Arcs */}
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
          <filter id="laserPink" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b2" />
            <feMerge>
              <feMergeNode in="b2" />
              <feMergeNode in="b1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="laserYellow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="b2" />
            <feMerge>
              <feMergeNode in="b2" />
              <feMergeNode in="b1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="laserCyan" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="b2" />
            <feMerge>
              <feMergeNode in="b2" />
              <feMergeNode in="b1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Radar Ring 1 */}
        <circle
          cx={centerX}
          cy={centerY}
          r={ripple1 * 260}
          fill="none"
          stroke="#ffd700"
          strokeWidth="2.5"
          opacity={(1 - ripple1) * 0.7}
        />

        {/* Radar Ring 2 */}
        <circle
          cx={centerX}
          cy={centerY}
          r={ripple2 * 260}
          fill="none"
          stroke="#00f0ff"
          strokeWidth="2"
          opacity={(1 - ripple2) * 0.5}
        />

        {/* Laser Arc 1: To Hospital */}
        <path
          d={arc1Path}
          fill="none"
          stroke="#ec4899"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="400"
          strokeDashoffset={400 * (1 - arc1Progress)}
          filter="url(#laserPink)"
        />
        <path
          d={arc1Path}
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="400"
          strokeDashoffset={400 * (1 - arc1Progress)}
        />

        {/* Laser Arc 2: To Square */}
        <path
          d={arc2Path}
          fill="none"
          stroke="#eab308"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="400"
          strokeDashoffset={400 * (1 - arc2Progress)}
          filter="url(#laserYellow)"
        />
        <path
          d={arc2Path}
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="400"
          strokeDashoffset={400 * (1 - arc2Progress)}
        />

        {/* Laser Arc 3: To Gov Center */}
        <path
          d={arc3Path}
          fill="none"
          stroke="#06b6d4"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="500"
          strokeDashoffset={500 * (1 - arc3Progress)}
          filter="url(#laserCyan)"
        />
        <path
          d={arc3Path}
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="500"
          strokeDashoffset={500 * (1 - arc3Progress)}
        />
      </svg>

      {/* Center Pin & Radius Badge */}
      <div
        style={{
          position: "absolute",
          top: centerY - 70,
          left: centerX - 120,
          textAlign: "center",
          width: 240,
        }}
      >
        <div
          style={{
            fontSize: 18,
            fontWeight: 900,
            color: "#ffffff",
            letterSpacing: "1px",
            textTransform: "uppercase",
            ...textGlowStyle("#ffd700"),
          }}
        >
          ELITE RESIDENCE
        </div>
        <div
          style={{
            marginTop: 6,
            display: "inline-block",
            background: "rgba(234, 179, 8, 0.95)",
            color: "#000000",
            fontWeight: 900,
            fontSize: 14,
            padding: "4px 14px",
            borderRadius: 20,
            boxShadow: "0 0 15px rgba(234, 179, 8, 0.8)",
          }}
        >
          BÁN KÍNH 1,4–2KM
        </div>
      </div>

      {/* Amenity Card 1: BV ĐA KHOA */}
      <div
        style={{
          position: "absolute",
          top: p1Y - 25,
          left: 80,
          opacity: card1Spring,
          transform: `scale(${card1Spring})`,
          background: "rgba(18, 20, 28, 0.94)",
          border: "1.5px solid #ec4899",
          borderRadius: 10,
          padding: "8px 14px",
          display: "flex",
          alignItems: "center",
          gap: 10,
          boxShadow: "0 0 18px rgba(236, 72, 153, 0.4)",
        }}
      >
        <div style={{ fontSize: 20 }}>🏥</div>
        <div>
          <div style={{ color: "#ffffff", fontWeight: 900, fontSize: 16 }}>BV ĐA KHOA</div>
          <div style={{ color: "#ec4899", fontWeight: 700, fontSize: 11 }}>Y TẾ TUYẾN TỈNH</div>
        </div>
      </div>

      {/* Amenity Card 2: QUẢNG TRƯỜNG */}
      <div
        style={{
          position: "absolute",
          top: p2Y - 25,
          left: p2X - 10,
          opacity: card2Spring,
          transform: `scale(${card2Spring})`,
          background: "rgba(18, 20, 28, 0.94)",
          border: "1.5px solid #eab308",
          borderRadius: 10,
          padding: "8px 14px",
          display: "flex",
          alignItems: "center",
          gap: 10,
          boxShadow: "0 0 18px rgba(234, 179, 8, 0.4)",
        }}
      >
        <div style={{ fontSize: 20 }}>☀️</div>
        <div>
          <div style={{ color: "#ffffff", fontWeight: 900, fontSize: 16 }}>QUẢNG TRƯỜNG</div>
          <div style={{ color: "#eab308", fontWeight: 700, fontSize: 11 }}>TRUNG TÂM THÀNH SEN</div>
        </div>
      </div>

      {/* Amenity Card 3: UBND PHƯỜNG */}
      <div
        style={{
          position: "absolute",
          top: p3Y - 25,
          left: p3X - 10,
          opacity: card3Spring,
          transform: `scale(${card3Spring})`,
          background: "rgba(18, 20, 28, 0.94)",
          border: "1.5px solid #06b6d4",
          borderRadius: 10,
          padding: "8px 14px",
          display: "flex",
          alignItems: "center",
          gap: 10,
          boxShadow: "0 0 18px rgba(6, 182, 212, 0.4)",
        }}
      >
        <div style={{ fontSize: 20 }}>🏛️</div>
        <div>
          <div style={{ color: "#ffffff", fontWeight: 900, fontSize: 16 }}>UBND PHƯỜNG</div>
          <div style={{ color: "#06b6d4", fontWeight: 700, fontSize: 11 }}>HÀNH CHÍNH CÔNG</div>
        </div>
      </div>
    </div>
  );
};
