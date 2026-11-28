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

export const EcoScene3Amenities: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Radar expanding ripples
  const ripple1 = (frame % 45) / 45;
  const ripple2 = ((frame + 22) % 45) / 45;

  // 360-degree Rotating Radar Sweep Angle
  const radarSweepAngle = (frame * 5) % 360;

  // Energy pulses traveling along the curves
  const pulseOffset = (frame * 12) % 400;

  // Arc progresses
  const arc1Progress = interpolate(frame, [10, 50], [0, 1], { extrapolateRight: "clamp" });
  const arc2Progress = interpolate(frame, [22, 62], [0, 1], { extrapolateRight: "clamp" });
  const arc3Progress = interpolate(frame, [34, 74], [0, 1], { extrapolateRight: "clamp" });

  // Amenity card springs
  const card1Spring = spring({ frame: frame - 40, fps, config: { damping: 11, mass: 0.7 } });
  const card2Spring = spring({ frame: frame - 52, fps, config: { damping: 11, mass: 0.7 } });
  const card3Spring = spring({ frame: frame - 64, fps, config: { damping: 11, mass: 0.7 } });

  // Coordinates
  const centerX = 360;
  const centerY = 520;

  const p1X = 200;
  const p1Y = 350;

  const p2X = 520;
  const p2Y = 640;

  const p3X = 490;
  const p3Y = 820;

  const arc1Path = `M ${centerX} ${centerY} Q 250 450 ${p1X} ${p1Y}`;
  const arc2Path = `M ${centerX} ${centerY} Q 460 560 ${p2X} ${p2Y}`;
  const arc3Path = `M ${centerX} ${centerY} Q 380 700 ${p3X} ${p3Y}`;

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
      <TechHUD title="BÁN KÍNH LIÊN KẾT VÙNG TRỌNG ĐIỂM" coords="12°40'48N 108°02'30E" />

      {/* Satellite Map */}
      <div style={{ width: "100%", height: "100%", filter: "brightness(0.88) contrast(1.2)" }}>
        <Img
          src={staticFile("assets/daklak_satellite_map.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* SVG 3D Radar System & Connecting Laser Arcs */}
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
          <filter id="pinkGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="b2" />
            <feMerge>
              <feMergeNode in="b2" />
              <feMergeNode in="b1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="yellowGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="b2" />
            <feMerge>
              <feMergeNode in="b2" />
              <feMergeNode in="b1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="cyanGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="b2" />
            <feMerge>
              <feMergeNode in="b2" />
              <feMergeNode in="b1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 4 Distance Calibration Circles */}
        <circle cx={centerX} cy={centerY} r="90" fill="none" stroke="rgba(255, 215, 0, 0.25)" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx={centerX} cy={centerY} r="180" fill="none" stroke="rgba(255, 215, 0, 0.3)" strokeWidth="1.2" strokeDasharray="6 6" />
        <circle cx={centerX} cy={centerY} r="270" fill="none" stroke="rgba(255, 215, 0, 0.3)" strokeWidth="1.2" strokeDasharray="6 6" />
        <circle cx={centerX} cy={centerY} r="360" fill="none" stroke="rgba(255, 215, 0, 0.2)" strokeWidth="1" strokeDasharray="8 8" />

        {/* Expanding Pulse 1 */}
        <circle
          cx={centerX}
          cy={centerY}
          r={ripple1 * 340}
          fill="none"
          stroke="#ffd700"
          strokeWidth="3"
          opacity={(1 - ripple1) * 0.8}
        />
        {/* Expanding Pulse 2 */}
        <circle
          cx={centerX}
          cy={centerY}
          r={ripple2 * 340}
          fill="none"
          stroke="#00f0ff"
          strokeWidth="2.5"
          opacity={(1 - ripple2) * 0.6}
        />

        {/* Laser Arc 1: BV Đa Khoa Vùng (Pink) */}
        <path
          d={arc1Path}
          fill="none"
          stroke="#ec4899"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="400"
          strokeDashoffset={400 * (1 - arc1Progress)}
          filter="url(#pinkGlow)"
        />
        <path
          d={arc1Path}
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="400"
          strokeDashoffset={400 * (1 - arc1Progress)}
        />
        {/* Pulse traveling on arc 1 */}
        <path
          d={arc1Path}
          fill="none"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="20 380"
          strokeDashoffset={-pulseOffset}
          filter="url(#pinkGlow)"
        />

        {/* Laser Arc 2: Quảng Trường 10/3 (Yellow) */}
        <path
          d={arc2Path}
          fill="none"
          stroke="#eab308"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="400"
          strokeDashoffset={400 * (1 - arc2Progress)}
          filter="url(#yellowGlow)"
        />
        <path
          d={arc2Path}
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="400"
          strokeDashoffset={400 * (1 - arc2Progress)}
        />
        <path
          d={arc2Path}
          fill="none"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="20 380"
          strokeDashoffset={-pulseOffset}
          filter="url(#yellowGlow)"
        />

        {/* Laser Arc 3: Chợ BMT (Cyan) */}
        <path
          d={arc3Path}
          fill="none"
          stroke="#06b6d4"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="500"
          strokeDashoffset={500 * (1 - arc3Progress)}
          filter="url(#cyanGlow)"
        />
        <path
          d={arc3Path}
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="500"
          strokeDashoffset={500 * (1 - arc3Progress)}
        />
        <path
          d={arc3Path}
          fill="none"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="20 480"
          strokeDashoffset={-pulseOffset}
          filter="url(#cyanGlow)"
        />
      </svg>

      {/* Rotating Radar Sweep Cone */}
      <div
        style={{
          position: "absolute",
          top: centerY - 280,
          left: centerX - 280,
          width: 560,
          height: 560,
          borderRadius: "50%",
          background: `conic-gradient(from ${radarSweepAngle}deg at 50% 50%, rgba(0, 240, 255, 0.25) 0deg, transparent 65deg)`,
          pointerEvents: "none",
        }}
      />

      {/* Center Pin & Radius Badge */}
      <div
        style={{
          position: "absolute",
          top: centerY - 80,
          left: centerX - 140,
          textAlign: "center",
          width: 280,
          zIndex: 30,
        }}
      >
        <div
          style={{
            fontSize: 20,
            fontWeight: 950,
            color: "#ffffff",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            ...textGlowStyle("#ffd700"),
          }}
        >
          ECOPALACE ĐẮK LẮK
        </div>
        <div
          style={{
            marginTop: 6,
            display: "inline-block",
            background: "linear-gradient(90deg, #ffd700, #ffb700)",
            color: "#000000",
            fontWeight: 950,
            fontSize: 14,
            padding: "5px 18px",
            borderRadius: 20,
            boxShadow: "0 0 20px rgba(234, 179, 8, 0.9)",
            letterSpacing: "1px",
          }}
        >
          BÁN KÍNH 1–2KM
        </div>
      </div>

      {/* Amenity Card 1: BV ĐA KHOA VÙNG */}
      <div
        style={{
          position: "absolute",
          top: p1Y - 25,
          left: 45,
          opacity: card1Spring,
          transform: `scale(${card1Spring})`,
          background: "rgba(14, 18, 28, 0.94)",
          border: "2px solid #ec4899",
          borderRadius: 12,
          padding: "8px 16px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          boxShadow: "0 8px 25px rgba(0,0,0,0.8), 0 0 20px rgba(236, 72, 153, 0.5)",
          zIndex: 30,
        }}
      >
        <div style={{ fontSize: 24 }}>🏥</div>
        <div>
          <div style={{ color: "#ffffff", fontWeight: 950, fontSize: 16 }}>BV ĐA KHOA VÙNG</div>
          <div style={{ color: "#ec4899", fontWeight: 800, fontSize: 11, letterSpacing: "1px" }}>
            Y TẾ TÂY NGUYÊN
          </div>
        </div>
      </div>

      {/* Amenity Card 2: QUẢNG TRƯỜNG 10/3 */}
      <div
        style={{
          position: "absolute",
          top: p2Y - 25,
          left: p2X - 110,
          opacity: card2Spring,
          transform: `scale(${card2Spring})`,
          background: "rgba(14, 18, 28, 0.94)",
          border: "2px solid #eab308",
          borderRadius: 12,
          padding: "8px 16px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          boxShadow: "0 8px 25px rgba(0,0,0,0.8), 0 0 20px rgba(234, 179, 8, 0.5)",
          zIndex: 30,
        }}
      >
        <div style={{ fontSize: 24 }}>☀️</div>
        <div>
          <div style={{ color: "#ffffff", fontWeight: 950, fontSize: 16 }}>QUẢNG TRƯỜNG 10/3</div>
          <div style={{ color: "#eab308", fontWeight: 800, fontSize: 11, letterSpacing: "1px" }}>
            TRUNG TÂM VĂN HÓA
          </div>
        </div>
      </div>

      {/* Amenity Card 3: CHỢ BUÔN MA THUỘT */}
      <div
        style={{
          position: "absolute",
          top: p3Y - 25,
          left: p3X - 130,
          opacity: card3Spring,
          transform: `scale(${card3Spring})`,
          background: "rgba(14, 18, 28, 0.94)",
          border: "2px solid #06b6d4",
          borderRadius: 12,
          padding: "8px 16px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          boxShadow: "0 8px 25px rgba(0,0,0,0.8), 0 0 20px rgba(6, 182, 212, 0.5)",
          zIndex: 30,
        }}
      >
        <div style={{ fontSize: 24 }}>🏬</div>
        <div>
          <div style={{ color: "#ffffff", fontWeight: 950, fontSize: 16 }}>CHỢ BMT - TTTM</div>
          <div style={{ color: "#06b6d4", fontWeight: 800, fontSize: 11, letterSpacing: "1px" }}>
            GIAO THƯƠNG SẦM UẤT
          </div>
        </div>
      </div>
    </div>
  );
};
